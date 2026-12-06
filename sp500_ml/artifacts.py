"""Publish immutable training generations through one atomic manifest."""

from contextlib import contextmanager
from contextvars import copy_context
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
from pathlib import Path
from uuid import uuid4

import joblib
from io import BytesIO
from .cloud_data import RemotePath, exclusive_cloud_operation, write_csv


@contextmanager
def exclusive_file(path):
    if isinstance(path, RemotePath):
        with exclusive_cloud_operation(path.key):
            yield
        return
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    try:
        fd = os.open(path, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
    except FileExistsError as error:
        raise RuntimeError(
            f"Another operation holds {path.name}. Retry after it completes; inspect abandoned locks after a crash."
        ) from error
    try:
        with os.fdopen(fd, "w") as handle:
            handle.write(str(os.getpid()))
        yield
    finally:
        path.unlink(missing_ok=True)


def atomic_csv(frame, path):
    if isinstance(path, RemotePath):
        write_csv(frame, path, index=False)
        return
    path = Path(path)
    temporary = path.with_name(f".{path.name}.{uuid4().hex}.tmp")
    try:
        frame.to_csv(temporary, index=False)
        os.replace(temporary, path)
    finally:
        temporary.unlink(missing_ok=True)


def resolve_generation(model_dir, prefix):
    manifest_path = model_dir / f"{prefix}_manifest.json"
    if not manifest_path.exists():
        return None
    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        run_id = manifest["run_id"]
        if len(run_id) != 32 or any(c not in "0123456789abcdef" for c in run_id):
            raise ValueError("Invalid run identifier")
        folder = model_dir / ".runs" / prefix / run_id
        names = [
            f"{prefix}_next_close.joblib",
            f"{prefix}_metrics.json",
            f"{prefix}_holdout.json",
            f"{prefix}_final_holdout_trades.csv",
        ]
        paths = [folder / name for name in names]

        def verify(path):
            if (
                hashlib.sha256(path.read_bytes()).hexdigest()
                != manifest["sha256"][path.name]
            ):
                raise ValueError(f"Checksum mismatch: {path.name}")

        if isinstance(model_dir, RemotePath):
            with ThreadPoolExecutor(
                max_workers=4, thread_name_prefix="model-verify"
            ) as pool:
                futures = [
                    pool.submit(copy_context().run, verify, path) for path in paths
                ]
                for future in futures:
                    future.result()
        else:
            for path in paths:
                verify(path)
        return paths[0], paths[1], paths[3]
    except (OSError, ValueError, KeyError, TypeError) as error:
        raise RuntimeError(
            f"Model artifact integrity check failed for {prefix}: {error}"
        ) from error


def _write_manifest(path, manifest):
    content = json.dumps(manifest, indent=2, allow_nan=False)
    if isinstance(path, RemotePath):
        path.write_text(content)
        return
    temporary = path.with_name(f".{path.name}.{uuid4().hex}.tmp")
    try:
        temporary.write_text(content, encoding="utf-8")
        os.replace(temporary, path)
    finally:
        temporary.unlink(missing_ok=True)


def _check_expected_model(model_dir, prefix, expected):
    if expected is None:
        return
    current = resolve_generation(model_dir, prefix)
    path = current[0] if current else model_dir / f"{prefix}_next_close.joblib"
    if not path.exists() or hashlib.sha256(path.read_bytes()).hexdigest() != expected:
        raise RuntimeError("Active model changed during evaluation; promotion rejected")


def activate_generation(model_dir, prefix, run_id, *, expected_model_sha256):
    """Restore a verified immutable generation without retraining or deleting history."""
    if len(run_id) != 32 or any(c not in "0123456789abcdef" for c in run_id):
        raise ValueError("Invalid run identifier")
    with exclusive_file(model_dir / f".{prefix}.publish.lock"):
        _check_expected_model(model_dir, prefix, expected_model_sha256)
        folder = model_dir / ".runs" / prefix / run_id
        manifest = json.loads(
            (folder / "generation_manifest.json").read_text(encoding="utf-8")
        )
        names = [
            f"{prefix}_next_close.joblib",
            f"{prefix}_metrics.json",
            f"{prefix}_holdout.json",
            f"{prefix}_final_holdout_trades.csv",
        ]
        if manifest["run_id"] != run_id or set(manifest["sha256"]) != set(names):
            raise RuntimeError("Invalid archived generation manifest")
        for name in names:
            if (
                hashlib.sha256((folder / name).read_bytes()).hexdigest()
                != manifest["sha256"][name]
            ):
                raise RuntimeError("Archived generation integrity check failed")
        _write_manifest(model_dir / f"{prefix}_manifest.json", manifest)


def publish_generation(
    model_dir,
    prefix,
    bundle,
    metrics,
    holdout,
    trades,
    *,
    activate=True,
    expected_model_sha256=None,
):
    model_dir.mkdir(parents=True, exist_ok=True)
    with exclusive_file(model_dir / f".{prefix}.publish.lock"):
        _check_expected_model(model_dir, prefix, expected_model_sha256)
        run_id = uuid4().hex
        folder = model_dir / ".runs" / prefix / run_id
        folder.mkdir(parents=True)
        bundle = {**bundle, "run_id": run_id}
        metrics = {**metrics, "run_id": run_id}
        holdout = {**holdout, "run_id": run_id}
        model_path = folder / f"{prefix}_next_close.joblib"
        metrics_path = folder / f"{prefix}_metrics.json"
        holdout_path = folder / f"{prefix}_holdout.json"
        trades_path = folder / f"{prefix}_final_holdout_trades.csv"
        if isinstance(model_dir, RemotePath):
            buffer = BytesIO()
            joblib.dump(bundle, buffer)
            uploads = [
                (model_path, buffer.getvalue()),
                (
                    metrics_path,
                    json.dumps(metrics, indent=2, allow_nan=False).encode("utf-8"),
                ),
                (
                    holdout_path,
                    json.dumps(holdout, indent=2, allow_nan=False).encode("utf-8"),
                ),
                (
                    trades_path,
                    trades.to_csv(index=False, date_format="%Y-%m-%d").encode("utf-8"),
                ),
            ]

            def upload_and_verify(path, content):
                path.write_bytes(content)
                uploaded = path.read_bytes()
                digest = hashlib.sha256(uploaded).hexdigest()
                if digest != hashlib.sha256(content).hexdigest():
                    raise RuntimeError(
                        f"Uploaded model artifact integrity failed: {path.name}"
                    )
                return path.name, digest

            # Generation members are independent; the active manifest still waits
            # for every upload and read-back check. Preserve the cloud lock lease.
            with ThreadPoolExecutor(
                max_workers=4, thread_name_prefix="model-upload"
            ) as pool:
                futures = [
                    pool.submit(copy_context().run, upload_and_verify, path, content)
                    for path, content in uploads
                ]
                checksums = dict(future.result() for future in futures)
            manifest = {"run_id": run_id, "sha256": checksums}
            (folder / "generation_manifest.json").write_text(
                json.dumps(manifest, indent=2)
            )
            # Only expose a generation after every uploaded member has been verified.
            if activate:
                _write_manifest(model_dir / f"{prefix}_manifest.json", manifest)
            return model_path, metrics_path, holdout_path, trades_path
        joblib.dump(bundle, model_path)
        metrics_path.write_text(
            json.dumps(metrics, indent=2, allow_nan=False), encoding="utf-8"
        )
        holdout_path.write_text(
            json.dumps(holdout, indent=2, allow_nan=False), encoding="utf-8"
        )
        trades.to_csv(trades_path, index=False, date_format="%Y-%m-%d")
        paths = [model_path, metrics_path, holdout_path, trades_path]
        manifest = {
            "run_id": run_id,
            "sha256": {
                p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in paths
            },
        }
        _write_manifest(folder / "generation_manifest.json", manifest)
        if activate:
            _write_manifest(model_dir / f"{prefix}_manifest.json", manifest)
        return model_path, metrics_path, holdout_path, trades_path
