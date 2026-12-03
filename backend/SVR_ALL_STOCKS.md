# All-stock SVR forward trial

Restart the backend and refresh the frontend. Open Backtesting Results, then Start trial — all S&P 500 stocks. The dropdown displays all imported tickers with company names; selecting a stock changes only the displayed results. A started trial checks all stocks sequentially on backend startup and hourly while running. Keep one backend instance running.

Comparison: fixed-setting SVR, saved market-only model, and zero return. Model B is not required. Existing journal/export history including earlier Model B forecasts is preserved. Each new date requires SVR and the market-only forecast to succeed on matching prices. Per-stock errors do not stop the other stocks; the panel shows checked count, current stock, and selected-stock status. The first stock/date forecast is never overwritten.

SVR uses RBF, C=0.5, epsilon=0.1, gamma=scale, seven market features, training-only scaling, up to 1,260 eligible training rows, and quarterly refitting. Each stock needs at least 1,000 earlier training samples and an existing market-only model. The existing all-stock workflow supplies prices and market-only models; the trial does not train missing market models. Fixed SVR settings do not freeze market-only weights; model identity and training cutoff remain recorded.

The recording window stays after 18:00 New York for that date's completed close, or the following calendar morning before noon. No historical backfills are generated. Initial fitting across the universe may be slow; stocks that miss the window are skipped. Pause works during a batch, stopping new recording and remaining stocks once current work returns. No forecasts run while the backend is stopped.

Setup if necessary: from backend, run .\scripts\setupSvr.cmd.
History/status: backend/svr-forward-trial/trial.json.
Fitted SVR models: backend/svr-forward-trial/models/SYMBOL.json.
Download trial exports full history; polling sends detailed history only for the selected stock. No live model is replaced.

Validation from backend: node --test tests/svrAllStocks.test.js.
Tests cover multiple imported non-AAPL/MSFT stocks, missing-model failure isolation, immutable forecasts, matched evaluation, selected-stock history, and pause during fitting.

## Sync prices for the whole universe
Use Sync all stocks in the SVR panel after completed daily prices are available. This starts a paced background Yahoo price sync for every current imported constituent. Progress is saved in backend/storage/svr-market-sync.json. If interrupted, click the same button after restarting to resume unfinished stocks. A finished batch can be run again to refresh all stocks. Failed downloads preserve stored prices and are reported in the progress count.

When the batch finishes, the service automatically checks the SVR trial if it is active. Manual and hourly trial checks wait during this batch, preventing evaluation partway through the price refresh. The dropdown remains a results viewer. Starting a sync does not enable a paused trial.
