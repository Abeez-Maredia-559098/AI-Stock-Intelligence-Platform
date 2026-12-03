# Faster all-stock workflow

The automatic workflow uses two reusable child processes per pass. Each process
loads TensorFlow once and handles one stock at a time. It closes when the pass
finishes. Native TensorFlow is selected by the existing TFJS_BACKEND setting.

Yahoo price syncs run in the backend, one at a time, with at least 1.2 seconds
between one completed sync and the next. Training and evaluation can overlap
with the other worker. This pacing applies to this workflow; other manual sync
and research jobs have their own scheduling.

The backend prefetches upcoming stocks' prices with a small bounded look-ahead
(three inputs per lane request, at most four outstanding inputs with two lanes).
This lets network syncs continue while workers train. It does not download the
entire universe into memory. Stocks already processed recently are filtered in
one database query before any downloads are queued. TensorFlow is loaded lazily
inside a worker only when training or a new prediction is actually required.

The previous unconditional three-second pause after every stock is removed.
Thirty epochs, training seeds, weekly training eligibility, recording windows,
and existing forecast preservation are unchanged. Failed stocks are recorded
individually; a crashed or timed-out worker is replaced for subsequent stocks.
Per-stock output remains in storage/all-stock-workflow/SYMBOL.log.

Restart the backend to apply the change. No extra command is required. The
startup log reports the number of reusable workers. Status also includes
activeStocks and workers; current retains its existing string format.

If memory usage is too high or the computer becomes sluggish, set this in .env
and restart:

```ini
ALL_STOCK_WORKERS=1
```

The default is 2, and values are capped at 2. TensorFlow worker defaults limit
intra-operation threads to 2 and inter-operation threads to 1 to reduce CPU
contention; explicitly configured TF_NUM_INTRAOP_THREADS and
TF_NUM_INTEROP_THREADS take precedence. Fixed seeds do not guarantee identical
floating-point results across different thread settings or TensorFlow backends.
Existing saved forecasts are retained. Actual speedup depends on CPU, memory,
network latency, and how many models need training; no speedup factor is promised.

Validation: node --test tests/stockWorkerPool.test.js

The workflow now also trains separate five-session Model A/B models. These use
`-5d` model folders and `five_trading_days` prediction horizons. The first pass
requires additional training. The workflow panel in History & System shows stages and timings;
retrying failed/partial stocks ignores the usual recent-check cooldown for
those stocks only. Five-session targets use the fifth later stored completed
price session, with a purged training/test boundary. Complete stored prices are
required for training targets. Five-session evaluation checks expected NYSE
session dates (calendar coverage 2025-2028) and waits for missing required prices.
Stocks blocked only by insufficient Model B news history have their own status;
real training or prediction errors remain failures.
