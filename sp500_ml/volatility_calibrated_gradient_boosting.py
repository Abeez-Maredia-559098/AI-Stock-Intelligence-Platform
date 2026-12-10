"""Stock-specific Gradient Boosting with SPY volatility calibration."""

import numpy as np
from sklearn.ensemble import HistGradientBoostingClassifier


class VolatilityCalibratedGradientBoosting:
    def fit(self, X, y):
        from .models import _new_model

        values = np.asarray(y)
        self.regressor = _new_model().fit(X, values)
        self.direction = HistGradientBoostingClassifier(
            max_iter=100, max_leaf_nodes=7, l2_regularization=5, random_state=42
        ).fit(X, values > 0)
        volatility = X["market_volatility_20d"].dropna().to_numpy()
        if not len(volatility):
            raise ValueError("SPY volatility history is required for calibration.")
        self.volatility = np.sort(volatility)

        order = np.argsort(values)
        age = len(values) - 1 - np.arange(len(values))
        self.medians = {}
        for half_life in (112, 126, 504):
            weights = 0.5 ** (age / half_life)
            middle = np.searchsorted(np.cumsum(weights[order]), weights.sum() / 2)
            self.medians[half_life] = values[order[middle]]
        return self

    def predict(self, X):
        volatility = X["market_volatility_20d"].to_numpy()
        if not np.isfinite(volatility).all():
            raise ValueError("A completed SPY volatility reading is required.")
        rank = np.searchsorted(self.volatility, volatility) / len(self.volatility)
        transition = np.clip((rank - 0.45) / 0.10, 0, 1)
        weight = 0.05 + 0.15 * transition

        anchor = np.where(rank < 0.40, self.medians[126], self.medians[504])
        anchor = np.where(
            (rank >= 0.15) & (rank < 0.325),
            0.60 * anchor + 0.40 * self.medians[112],
            anchor,
        )
        tree_estimate = self.regressor.predict(X)
        base = weight * tree_estimate + (1 - weight) * anchor
        calibrated = np.where(
            (rank >= 0.1375) & (rank < 0.30), 0.80 * base - 0.00035, base
        )
        calibrated = np.where(
            (rank >= 0.40) & (rank < 0.65) & (base < 0),
            calibrated - 0.00055,
            calibrated,
        )

        probabilities = self.direction.predict_proba(X)
        classes = list(self.direction.classes_)
        up = (
            probabilities[:, classes.index(True)]
            if True in classes
            else np.zeros(len(X))
        )
        sign = np.sign(np.where(
            np.maximum(up, 1 - up) >= 0.55,
            np.abs(tree_estimate) * np.where(up >= 0.5, 1, -1),
            tree_estimate,
        ))
        reverse = (
            (transition < 0.5)
            & (np.abs(calibrated) <= 0.0002)
            & (sign != 0)
        )
        return np.where(reverse, sign * np.abs(calibrated), calibrated)
