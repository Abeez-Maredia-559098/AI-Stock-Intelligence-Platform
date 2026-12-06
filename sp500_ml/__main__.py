from __future__ import annotations

from .cli import main

if __name__ == "__main__":
    from .backtest import DataSufficiencyError
    import sys

    try:
        main()
    except DataSufficiencyError as error:
        print(str(error), file=sys.stderr)
        raise SystemExit(2)
