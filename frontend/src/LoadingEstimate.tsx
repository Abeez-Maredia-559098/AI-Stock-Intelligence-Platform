import { useEffect, useState } from "react";

function savedEstimate(stage: string, fallback: number) {
  try {
    const value = Number(localStorage.getItem(`search-duration:${stage}`));
    return Number.isFinite(value) && value > 0
      ? Math.max(3, Math.round(value * 1.2))
      : fallback;
  } catch {
    return fallback;
  }
}

const duration = (seconds: number) =>
  seconds < 60
    ? `${seconds}s`
    : `${Math.floor(seconds / 60)}m ${seconds % 60}s`;

export default function LoadingEstimate({
  stage,
  fallback,
}: {
  stage: string;
  fallback: number;
}) {
  const [started] = useState(() => Date.now());
  const [estimate] = useState(() => savedEstimate(stage, fallback));
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setElapsed(Math.floor((Date.now() - started) / 1000)),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [started]);
  return (
    <span className="loading-estimate" aria-live="off">
      {elapsed < estimate
        ? `Estimated time for this step: about ${duration(estimate - elapsed)} remaining`
        : "Taking longer than estimated — still working"}
      <small>
        Elapsed: {duration(elapsed)} · Estimate adjusts from completed searches
        on this browser
      </small>
    </span>
  );
}
