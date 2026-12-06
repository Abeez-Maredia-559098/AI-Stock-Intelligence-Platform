"""Shared boundary for analytical history; archived records remain untouched."""

import pandas as pd

START_DATE = "2015-01-01"


def since_start(frame):
    if isinstance(frame.index, pd.DatetimeIndex):
        cutoff = pd.Timestamp(START_DATE, tz=frame.index.tz)
        if frame.empty or frame.index.min() >= cutoff:
            return frame
        return frame.loc[frame.index >= cutoff]
    return frame
