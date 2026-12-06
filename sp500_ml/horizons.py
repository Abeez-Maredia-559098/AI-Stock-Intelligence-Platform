"""Forecast horizons measured in exchange trading sessions."""

TARGET_HORIZONS = {
    "open_to_close": 1,
    **{f"open_to_close_{days}d": days for days in (5, 15, 21, 63, 126, 252)},
}


def horizon(target):
    return TARGET_HORIZONS[target]


def target_date_column(target):
    days = horizon(target)
    return "next_date" if days == 1 else f"next_{days}d_date"


def target_close_column(target):
    days = horizon(target)
    return "next_close" if days == 1 else f"next_{days}d_close"


def purge_sessions(target):
    return max(5, horizon(target))
