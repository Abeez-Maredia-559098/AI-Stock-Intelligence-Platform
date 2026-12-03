# Saved portfolios, research diagnostics and paper trading

## Portfolio

Enter or upload holdings, then use Portfolio Library to create a named portfolio.
Starting cash is separate from the holdings' purchase costs. Selecting a saved
portfolio displays its stored history; Load holdings into editor explicitly
replaces the editor contents. Save editor holdings to portfolio records changes.
Changing saved holdings starts a new performance segment, retaining old history.
Use cash-flow controls for deposits and withdrawals, not the starting-cash field.

Performance starts at the first saved valuation, not the original purchase date.
The backend captures common-date stored closing values on saved actions and
hourly while running. Unchanged snapshots are deduplicated. Missed periods are
not backfilled. Returns chain each valuation after subtracting its external flow;
cash flows receive before/after valuations so deposits are not investment profit.
Holdings edits and a zero preceding value start a fresh return segment.

Paper Trading keeps separate named practice accounts. Create one with simulated
cash, then buy or sell using a stock symbol, shares and a dollar fee. Execution
uses the latest common stored closing date for the existing positions and the
stock being traded, not a live quote or guaranteed executable market price.
Trades with prices more than seven calendar days old are rejected. No short
selling or borrowing is allowed. Buy fees enter average cost; all fees reduce
account value. Deposits/withdrawals are separate from trading gains.

Trades, cash flows, positions and snapshots are committed atomically. Requests
have unique identifiers to prevent duplicate submissions. Revision checks reject
changes from an outdated account view; use Reload before resubmitting. Changing
paper holdings directly through the saved-portfolio editor is not allowed.

Dividends, splits, taxes, interest and intraday execution/slippage are not
automatically modelled. Manually reconcile corporate actions before interpreting
long-running results. Accounts follow this app's local single-user model.

## Market: compare stocks

Select two to six imported stocks and a lookback of 21, 63 or 252 matched
intervals. The chart starts each stock at 100 and uses identical stored dates.
The table shows price return, annualized sample volatility and maximum drawdown.
Missing dates are omitted for every stock; shorter coverage is reported. These
are price returns without dividends. Volatility assumes daily spacing and can be
affected by missing sessions. Sector names are current constituent metadata.

## Research Results: where predictions miss

Choose Model A, Model B or SVR, one or five sessions, and group by stock, sector
market conditions, or realized stock movement. Each group compares the model with zero return on
the same eligible outcomes. The largest 30 absolute errors can be expanded.
Market conditions use the stored S&P 500 on the forecast input date: a 21-session
price return above +2%, below -2%, or between, plus 21-session annualized volatility
at least 25% for high volatility. Missing exact index dates stay unavailable.
Historical revisions limit point-in-time claims.
Realized movement groups use outcome returns below -1%, above 1%, or between
those thresholds; they are descriptive outcome categories, not a forecast-time
market regime. Sector membership is current. Date counts and outcome counts are
separate; overlapping weekly observations are not independent.

## Models & OSINT: news-to-prediction timeline

Select a saved Model B forecast (latest 60). New forecasts archive their input
dates, source, feature names and raw feature values with the original model
metadata. They remain immutable on repeated prediction calls.

Older forecasts without those snapshots show a clearly labelled reconstruction
from the current live-news table. It is not proof of their original inputs.
Supporting Finnhub headlines are read from the local ledger with retrieval and
scoring dates, restricted to the matching availability date and recency policy.
Up to 50 are displayed. The ledger is supporting evidence, not causal attribution
or an explanation of which headline moved the model. Sentiment is not a price-rise
probability. Missing ledger data does not prevent viewing archived aggregate inputs.

## Storage and checks

SQLite tables: portfolio_books, portfolio_valuations, portfolio_events. These are
included in subsequent database backups. Existing forecasts and portfolios in
browser storage are not silently converted; save the editor to create a library
entry. Do not use paper accounts as records of actual brokerage transactions.

New APIs are under /api/workspace: portfolios, portfolios/:id,
portfolios/:id/snapshot, portfolios/:id/events, compare, errors and
news-timeline/:symbol. The SQLite schema is initialized on backend startup.

Validation: node --test tests/*.test.js from backend; npm.cmd run build from
frontend. New tests cover cash-flow return math, order replay, balance/share
limits, atomic rollback, revision conflicts, matched stock prices, frozen forecast
features and the distinction between verified and reconstructed news evidence.
