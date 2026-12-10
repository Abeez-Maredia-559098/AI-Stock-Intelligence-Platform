import ForecastHistory from "./ForecastHistory";
import {
  IncidentBrowser, HistoricalEventBands, HistoricalEventBulkToggle,
  HistoricalEventLineLabels,
  layoutEventLineLabels,
} from "./HistoricalEvents";
import { StockIdentity } from "./StockIdentity";
import { useEffect, useId, useState } from "react";
import { Info } from "lucide-react";

import { useAuthenticatedFetch } from "./useAuthenticatedFetch";

import { stockResponse } from "./stockResponse";

import "./RiskPanel.css";
import MoveReasoning from "./MoveReasoning";

type Decline = {
  peakDate: string;
  peakPrice: number;
  startDate: string;
  startPrice: number;

  troughDate: string;
  troughPrice: number;
  decline: number;
  thresholdDate: string;

  recoveryDate: string | null;
  daysUnderwater: number;
  riseFromWindowStart: number;

  reboundNeededAtTrough: number;
};

type Risk = {
  ticker: string;
  from: string;
  asOf: string;
  availableFrom: string;
  sessions: number;

  startPrice: number;
  latestPrice: number;
  totalReturn: number;
  maxDrawdown: number;

  currentDrawdown: number;
  annualizedVolatility: number | null;
  worstDailyReturn: number;

  events: Decline[];
  qualifyingDeclines: number;

  history: { date: string; close: number; drawdown: number }[];

  benchmark?: {
    ticker: string;
    from: string;
    asOf: string;
    sessions: number;

    totalReturn: number;
    maxDrawdown: number;
    currentDrawdown: number;

    annualizedVolatility: number | null;

    history: { date: string; close: number; drawdown: number }[];
  } | null;

  benchmarkError?: string;
};

const pct = (value: number | null) =>
  value === null ? "Unavailable" : `${(value * 100).toFixed(1)}%`;

const usd = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

const day = (value: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));

function monthsAndDays(startDate: string, endDate: string): string {
  const start = new Date(startDate);
  const end = new Date(endDate);
  let months = (end.getUTCFullYear() - start.getUTCFullYear()) * 12
    + end.getUTCMonth() - start.getUTCMonth();
  const monthEnd = (offset: number) => {
    const first = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + offset, 1));
    const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0));
    first.setUTCDate(Math.min(start.getUTCDate(), last.getUTCDate()));
    return first;
  };
  if (monthEnd(months) > end) months--;
  const days = (end.getTime() - monthEnd(months).getTime()) / 86_400_000;
  const dayLabel = `${days} ${days === 1 ? "day" : "days"}`;
  return months ? `${months} ${months === 1 ? "month" : "months"}, ${dayLabel}` : dayLabel;
}

export default function RiskPanel({
  ticker,
  sector,
  priceHistory,
}: {
  ticker: string;
  sector?: string | null;
  priceHistory?: { date: string; close: number }[];
}) {
  const apiFetch = useAuthenticatedFetch();
  const declineFiguresId = useId();
  const [showHistoricalEvents, setShowHistoricalEvents] = useState(true);
  const filter = { ticker, sector };
  const [selectedHistoricalEvents, setSelectedHistoricalEvents] = useState<string[]>([]);
  function toggleIncident(id: string) {
    setSelectedHistoricalEvents((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  const [years, setYears] = useState(0);

  const [declineSize, setDeclineSize] = useState(0);
  const threshold = declineSize || 0.05;

  const [selected, setSelected] = useState<string | null>(null);

  const [expanded, setExpanded] = useState(false);

  const [inspection, setInspection] = useState<{
    key: string;
    index: number;
  } | null>(null);

  const [retry, setRetry] = useState(0);

  const [riskResult, setRiskResult] = useState<{
    key: string;
    data?: Risk;
    error?: string;
  } | null>(null);

  const key = `${ticker}:${years}:${declineSize}:${retry}`;

  const risk = riskResult?.key === key ? riskResult.data : undefined;

  const error = riskResult?.key === key ? riskResult.error : undefined;

  useEffect(() => {
    const controller = new AbortController();

    apiFetch(
      `/api/risk?ticker=${encodeURIComponent(ticker)}&years=${years}&threshold=${threshold}${declineSize !== 0 && threshold < 0.2 ? "&upper=" + (threshold === 0.05 ? 0.1 : 0.2) : ""}`,
      { signal: controller.signal },
    )
      .then(stockResponse)
      .then((data: Risk) => {
        if (data.ticker !== ticker)
          throw new Error("The risk results did not match your stock.");

        if (!controller.signal.aborted) setRiskResult({ key, data });
      })
      .catch((reason) => {
        if (!controller.signal.aborted)
          setRiskResult({
            key,
            error:
              reason instanceof Error
                ? reason.message
                : "Risk analysis is unavailable.",
          });
      });

    return () => controller.abort();
  }, [apiFetch, ticker, years, threshold, declineSize, key]);

  const event =
    risk?.events.find((item) => item.startDate === selected) ?? risk?.events[0];

  const history = risk?.history ?? [];

  const firstTime = history.length ? Date.parse(history[0].date) : 0;

  const lastTime = history.length
    ? Date.parse(history[history.length - 1].date)
    : 1;

  const x = (date: string) =>
    20 + ((Date.parse(date) - firstTime) / (lastTime - firstTime || 1)) * 600;

  const benchmark = risk?.benchmark;

  const deepestDrawdown = Math.min(
    -0.01,
    ...history.map((row) => row.drawdown),
    ...(benchmark?.history.map((row) => row.drawdown) ?? []),
  );

  const drawdownY = (value: number) => 25 + (value / deepestDrawdown) * 120;

  const drawdownPoints = history
    .map((row) => `${x(row.date)},${drawdownY(row.drawdown)}`)
    .join(" ");

  const marketDrawdownPoints = benchmark?.history
    .map((row) => `${x(row.date)},${drawdownY(row.drawdown)}`)
    .join(" ");

  const eventEnd = event?.recoveryDate ?? risk?.asOf;

  const zoomed = expanded && selected !== null && selected === event?.startDate;

  const firstSelected = event
    ? history.findIndex((row) => row.date >= event.peakDate)
    : -1;

  const lastSelected = eventEnd
    ? history.findIndex((row) => row.date >= eventEnd)
    : -1;

  const chartHistory =
    zoomed && firstSelected >= 0
      ? history.slice(
          Math.max(0, firstSelected - 10),
          lastSelected < 0 ? history.length : lastSelected + 11,
        )
      : history;

  const chartMin = Math.min(...chartHistory.map((row) => row.close));

  const chartMax = Math.max(...chartHistory.map((row) => row.close));

  const chartFirst = chartHistory.length ? Date.parse(chartHistory[0].date) : 0;

  const chartLast = chartHistory.length
    ? Date.parse(chartHistory[chartHistory.length - 1].date)
    : 1;

  const plotBottom = zoomed ? 345 : 285;

  const plotHeight = plotBottom - 25;

  const chartX = (date: string) =>
    20 +
    ((Date.parse(date) - chartFirst) / (chartLast - chartFirst || 1)) * 600;

  const chartY = (price: number) =>
    plotBottom - ((price - chartMin) / (chartMax - chartMin || 1)) * plotHeight;
  const markerLabels =
    zoomed && showHistoricalEvents && chartHistory.length
      ? layoutEventLineLabels(
          chartHistory[0].date,
          chartHistory[chartHistory.length - 1].date,
          chartX,
          filter,
        )
      : null;
  const markerLabelHeight = markerLabels?.height ?? 0;

  const selectedHistory =
    event && eventEnd
      ? history.filter(
          (row) => row.date >= event.peakDate && row.date <= eventEnd,
        )
      : [];

  const selectedDrawdownPoints = selectedHistory
    .map((row) => `${x(row.date)},${drawdownY(row.drawdown)}`)
    .join(" ");

  const recovery = event?.recoveryDate
    ? history.find((row) => row.date === event.recoveryDate)
    : undefined;

  const inspectionKey = `${key}:${event?.startDate}`;

  const inspectedIndex =
    inspection?.key === inspectionKey
      ? Math.min(inspection.index, selectedHistory.length - 1)
      : 0;

  const inspected = selectedHistory[inspectedIndex];

  const inspectPointer = (e: React.PointerEvent<SVGRectElement>) => {
    const svg = e.currentTarget.ownerSVGElement;

    const matrix = svg?.getScreenCTM();

    if (!svg || !matrix || !selectedHistory.length) return;

    const position = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      matrix.inverse(),
    );

    const index = selectedHistory.reduce(
      (nearest, row, i) =>
        Math.abs(chartX(row.date) - position.x) <
        Math.abs(chartX(selectedHistory[nearest].date) - position.x)
          ? i
          : nearest,
      0,
    );

    setInspection({ key: inspectionKey, index });
  };

  const selectEvent = (date: string) => {
    setSelected(date);
    setExpanded(true);
  };

  return (
    <section className="risk-panel" aria-labelledby="risk-heading">
      <h3 id="risk-heading" className="sr-only">
        Declines
      </h3>

      <div className="risk-controls">
        <label>
          History{" "}
          <select
            value={years}
            onChange={(e) => {
              setYears(Number(e.target.value));
              setSelected(null);
            }}
          >
            <option value={1}>1 year</option>
            <option value={3}>3 years</option>
            <option value={5}>5 years</option>
            <option value={10}>10 years</option>
            <option value={0}>All</option>
          </select>
        </label>

        <label>
          Decline size{" "}
          <select
            value={declineSize}
            onChange={(e) => {
              setDeclineSize(Number(e.target.value));
              setSelected(null);
            }}
          >
            <option value={0}>All</option>
            <option value={0.05}>5% to 10%</option>
            <option value={0.1}>10% to 20%</option>
            <option value={0.2}>20% or more</option>
            <option value={0.3}>30% or more</option>
          </select>
        </label>
      </div>

      {error ? (
        <p role="alert">
          {error}{" "}
          <button type="button" onClick={() => setRetry(retry + 1)}>
            Retry risk analysis
          </button>
        </p>
      ) : !risk ? (
        <p role="status">Comparing historical prices…</p>
      ) : (
        <>
          <p className="risk-caption">
            {day(risk.from)} – {day(risk.asOf)} · Adjusted closing prices
          </p>

          <div className="risk-stats">
            <div>
              <span>Largest decline</span>
              <strong>{pct(risk.maxDrawdown)}</strong>
            </div>

            <div>
              <span>Below peak now</span>
              <strong>{pct(risk.currentDrawdown)}</strong>
            </div>

            <div>
              <span>Annualized volatility</span>
              <strong>{pct(risk.annualizedVolatility)}</strong>
            </div>

            <div>
              <span>Worst day</span>
              <strong>{pct(risk.worstDailyReturn)}</strong>
            </div>
          </div>

          <div hidden={zoomed}>
            <ForecastHistory
              key={ticker}
              ticker={ticker}
              sector={sector}
              history={priceHistory?.length ? priceHistory : history}
            />
          </div>
          {zoomed && (
            <div className="risk-chart risk-event-price-detail">
              <div className="incline-chart-heading">
                <h4>
                  {zoomed && event && eventEnd
                    ? `Decline period · ${day(event.peakDate)} – ${day(eventEnd)}`
                    : "Price history"}
                </h4>
                {zoomed && (
                  <button type="button" onClick={() => setExpanded(false)}>
                    Show full history
                  </button>
                )}
              </div>

              <div className="historical-event-controls">
<label className="historical-event-toggle">
                <input
                  type="checkbox"
                  checked={showHistoricalEvents}
                  onChange={(e) => setShowHistoricalEvents(e.target.checked)}
                />
                Show historical incidents
              </label>
                {showHistoricalEvents && markerLabels && (
                  <HistoricalEventBulkToggle
                    eventIds={markerLabels.labels.map(({ event }) => event.id)}
                    selected={selectedHistoricalEvents}
                    onChange={setSelectedHistoricalEvents}
                  />
                )}
              </div>
        {showHistoricalEvents && chartHistory.length > 0 && (
          <IncidentBrowser from={chartHistory[0].date} to={chartHistory[chartHistory.length - 1].date} prices={priceHistory?.length ? priceHistory : history} />
        )}
              <svg
                viewBox={`0 ${-markerLabelHeight} 640 ${380 + markerLabelHeight}`}
                role="group"
                aria-label={`${ticker} historical adjusted closing prices. Inspect prices within the highlighted decline.`}
              >
                <title>Adjusted closing price with decline-onset pins</title>

                <text x="20" y="16">
                  {usd(chartMax)}
                </text>
                <text x="20" y={plotBottom + 27}>
                  {usd(chartMin)}
                </text>

                {showHistoricalEvents && (
                  <HistoricalEventBands
                    filter={filter}
                    selected={selectedHistoricalEvents}
                    from={chartHistory[0].date}
                    to={chartHistory[chartHistory.length - 1].date}
                    x={chartX}
                    height={plotHeight}
                  />
                )}
                {event && eventEnd && (
                  <rect
                    className="selected-decline-range"
                    x={chartX(event.peakDate)}
                    y="25"
                    width={chartX(eventEnd) - chartX(event.peakDate)}
                    height={plotHeight}
                  />
                )}

                <polyline
                  points={chartHistory
                    .map((row) => `${chartX(row.date)},${chartY(row.close)}`)
                    .join(" ")}
                  fill="none"
                  stroke="var(--chart)"
                  strokeWidth="2"
                />

                {event && (
                  <polyline
                    className="selected-decline-line"
                    points={selectedHistory
                      .map((row) => `${chartX(row.date)},${chartY(row.close)}`)
                      .join(" ")}
                  />
                )}

                {event && (
                  <line
                    x1={chartX(event.startDate)}
                    x2={chartX(event.startDate)}
                    y1="22"
                    y2={plotBottom + 5}
                    stroke="var(--risk-event)"
                    strokeDasharray="4 4"
                  />
                )}

                {event && eventEnd && inspected && (
                  <>
                    <g className="risk-price-cursor" aria-hidden="true">
                      <line
                        x1={chartX(inspected.date)}
                        x2={chartX(inspected.date)}
                        y1="25"
                        y2={plotBottom}
                      />

                      <circle
                        cx={chartX(inspected.date)}
                        cy={chartY(inspected.close)}
                        r="5"
                      />
                    </g>

                    <rect
                      className="risk-price-inspector"
                      x={chartX(event.peakDate)}
                      y="25"
                      width={chartX(eventEnd) - chartX(event.peakDate)}
                      height={plotHeight}
                      tabIndex={0}
                      role="slider"
                      aria-label="Inspect highlighted closing prices"
                      aria-valuemin={0}
                      aria-valuemax={selectedHistory.length - 1}
                      aria-valuenow={inspectedIndex}
                      aria-valuetext={`${day(inspected.date)}: ${usd(inspected.close)}`}
                      onPointerMove={inspectPointer}
                      onPointerDown={inspectPointer}
                      onKeyDown={(e) => {
                        const index =
                          e.key === "Home"
                            ? 0
                            : e.key === "End"
                              ? selectedHistory.length - 1
                              : e.key === "ArrowRight" || e.key === "ArrowUp"
                                ? inspectedIndex + 1
                                : e.key === "ArrowLeft" || e.key === "ArrowDown"
                                  ? inspectedIndex - 1
                                  : null;

                        if (index !== null) {
                          e.preventDefault();
                          setInspection({
                            key: inspectionKey,
                            index: Math.max(
                              0,
                              Math.min(index, selectedHistory.length - 1),
                            ),
                          });
                        }
                      }}
                    />
                  </>
                )}

                {risk.events
                  .filter(
                    (item) =>
                      item.startDate >= chartHistory[0].date &&
                      item.startDate <=
                        chartHistory[chartHistory.length - 1].date,
                  )
                  .map((item) => (
                    <circle
                      key={item.startDate}
                      cx={chartX(item.startDate)}
                      cy={chartY(item.startPrice)}
                      r={item.startDate === event?.startDate ? 6 : 4}
                      fill="var(--risk-event)"
                      opacity={item.startDate === event?.startDate ? 1 : 0.4}
                      tabIndex={0}
                      role="button"
                      aria-pressed={item.startDate === selected}
                      aria-label={`Select decline starting ${day(item.startDate)}`}
                      onClick={() => selectEvent(item.startDate)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          selectEvent(item.startDate);
                        }
                      }}
                    >
                      <title>
                        {day(item.startDate)}: {usd(item.startPrice)}.
                        Subsequent decline {pct(item.decline)}.
                      </title>
                    </circle>
                  ))}

                {recovery && (
                  <circle
                    className="risk-recovery-point"
                    cx={chartX(recovery.date)}
                    cy={chartY(recovery.close)}
                    r="6"
                    role="img"
                    aria-label={`Recovered on ${day(recovery.date)} at ${usd(recovery.close)}`}
                  >
                    <title>
                      Recovered {day(recovery.date)} at {usd(recovery.close)}
                    </title>
                  </circle>
                )}
                {markerLabels && (
                  <HistoricalEventLineLabels
                    filter={filter}
                    prices={priceHistory?.length ? priceHistory : history}
                    layout={markerLabels}
                    selected={selectedHistoricalEvents}
                    onToggle={toggleIncident}
                  />
                )}
              </svg>

              <div className="history-dates">
                <span>{day(chartHistory[0].date)}</span>
                <span>{day(chartHistory[chartHistory.length - 1].date)}</span>
              </div>

              {inspected && (
                <>
                  <output className="risk-price-readout">
                    {day(inspected.date)} ·{" "}
                    <strong>{usd(inspected.close)}</strong> adjusted close
                  </output>

                  <p className="risk-caption">
                    Hover or tap to inspect. Sampled closes.
                  </p>
                </>
              )}

              {event && (
                <div className="risk-event-legend">
                  <span>
                    <i className="decline-legend" />
                    Selected decline
                  </span>
                  <span>
                    {recovery ? (
                      <>
                        <i className="recovery-legend" />
                        Recovered {day(recovery.date)}
                      </>
                    ) : (
                      "Not recovered"
                    )}
                  </span>
                </div>
              )}
            </div>
          )}

          {risk.events.length === 0 ? (
            <p>
              No declines in this range for the selected history window.
            </p>
          ) : (
            <>
              <div
                className="risk-event-list"
                aria-label="Select a historical decline"
              >
                {risk.events.map((item) => (
                  <button
                    type="button"
                    key={item.startDate}
                    aria-pressed={item.startDate === selected}
                    onClick={() => selectEvent(item.startDate)}
                  >
                    <span>{day(item.startDate)}</span>
                    <strong>{pct(item.decline)}</strong>
                    <small>
                      {item.recoveryDate
                        ? `Recovered ${day(item.recoveryDate)} · ${monthsAndDays(item.peakDate, item.recoveryDate ?? risk.asOf)} from peak`
                        : `Not recovered · ${monthsAndDays(item.peakDate, item.recoveryDate ?? risk.asOf)} since peak`}
                    </small>
                  </button>
                ))}
              </div>

              {risk.qualifyingDeclines > risk.events.length && (
                <p className="risk-caption">
                  Showing the {risk.events.length} deepest of{" "}
                  {risk.qualifyingDeclines} declines.
                </p>
              )}
            </>
          )}

          {event && (
            <div className="risk-event-detail">
              <h4>Selected decline: {day(event.startDate)}</h4>

              <dl className="risk-event-facts decline-fact-boxes">
                <div>
                  <dt>Peak</dt>
                  <dd>
                    {usd(event.peakPrice)} · {day(event.peakDate)}
                  </dd>
                </div>

                <div>
                  <dt>Lowest close</dt>
                  <dd>
                    {usd(event.troughPrice)} · {day(event.troughDate)}
                  </dd>
                </div>

                <div>
                  <dt>{pct(threshold)} decline confirmed</dt>
                  <dd>{day(event.thresholdDate)}</dd>
                </div>

                <div>
                  <dt>Recovery to peak</dt>
                  <dd>
                    {event.recoveryDate
                      ? day(event.recoveryDate)
                      : "Not yet within this dataset"}
                  </dd>
                </div>

                <div>
                  <dt>Rise from period start to peak</dt>
                  <dd>{pct(event.riseFromWindowStart)}</dd>
                </div>

                <div>
                  <dt>Time below peak</dt>
                  <dd>
                    {monthsAndDays(event.peakDate, event.recoveryDate ?? risk.asOf)}
                    {event.recoveryDate ? "" : " so far"}
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {event && (
            <MoveReasoning
              ticker={ticker}
              kind="decline"
              date={event.startDate}
              years={years}
              threshold={threshold}
            />
          )}
          <details className="risk-market-details">
            <summary>Market comparison (SPY)</summary>

            <div className="risk-comparison">
              <h4>Compared with the market</h4>

              {benchmark ? (
                <>
                  <table>
                    <caption>
                      Same dates: {day(benchmark.from)} – {day(benchmark.asOf)}
                    </caption>

                    <thead>
                      <tr>
                        <th scope="col">Measure</th>
                        <th scope="col">
                          <StockIdentity ticker={ticker} />
                        </th>
                        <th scope="col">SPY</th>
                      </tr>
                    </thead>

                    <tbody>
                      <tr>
                        <th scope="row">Largest decline</th>
                        <td>{pct(risk.maxDrawdown)}</td>
                        <td>{pct(benchmark.maxDrawdown)}</td>
                      </tr>

                      <tr>
                        <th scope="row">Volatility</th>
                        <td>{pct(risk.annualizedVolatility)}</td>
                        <td>{pct(benchmark.annualizedVolatility)}</td>
                      </tr>

                      <tr>
                        <th scope="row">Period return</th>
                        <td>{pct(risk.totalReturn)}</td>
                        <td>{pct(benchmark.totalReturn)}</td>
                      </tr>
                    </tbody>
                  </table>
                </>
              ) : (
                <p className="risk-caption" role="status">
                  {risk.benchmarkError ??
                    "SPY comparison is unavailable for this period."}
                </p>
              )}
            </div>

            <div className="risk-drawdown-chart">
              <h4>How far prices fell from their highs</h4>
              <p className="risk-caption">
                Each line compares its closing price with its own highest close so far in the selected period.
                For example, a drop from $100 to $80 shows as −20%. Deeper dips mean bigger drops.
              </p>

              <div className="risk-chart-legend">
                <span data-legend-series="stock" tabIndex={0}>
                  <i className="stock-legend" />
                  <StockIdentity ticker={ticker} />
                </span>
                {benchmark && (
                  <span data-legend-series="market" tabIndex={0}>
                    <i className="market-legend" />
                    SPY (S&P 500 benchmark)
                  </span>
                )}
              </div>

              <div className="risk-drawdown-scale">
                <span>0% · Back at a high</span>
                <span>Largest drop shown · {pct(deepestDrawdown)}</span>
              </div>

              <svg
                viewBox="0 0 640 165"
                role="img"
                aria-label={`${ticker} drawdown from previous peaks${benchmark ? " compared with SPY" : ""} from ${day(risk.from)} to ${day(risk.asOf)}`}
              >
                <title>
                  Drawdown: the percentage below the running highest adjusted
                  close
                </title>

                {event && eventEnd && (
                  <rect
                    className="selected-decline-range"
                    x={x(event.peakDate)}
                    y="25"
                    width={x(eventEnd) - x(event.peakDate)}
                    height="120"
                  />
                )}

                <line x1="20" x2="620" y1="25" y2="25" stroke="var(--line)" />

                <polygon
                  data-drawdown-area=""
                  points={`20,25 ${drawdownPoints} 620,25`}
                  fill="var(--risk-event)"
                  opacity=".10"
                />

                {benchmark && (
                  <polyline
                    data-drawdown-series="market"
                    points={marketDrawdownPoints}
                    fill="none"
                    stroke="var(--drawdown-market-line)"
                    strokeWidth="2"
                  />
                )}

                <polyline
                  data-drawdown-series="stock"
                  points={drawdownPoints}
                  fill="none"
                  stroke="var(--risk-event)"
                  strokeWidth="2"
                />

                {event && (
                  <polyline
                    className="selected-decline-line" data-drawdown-series="stock"
                    points={selectedDrawdownPoints}
                  />
                )}

                {recovery && (
                  <circle
                    className="risk-recovery-point"
                    cx={x(recovery.date)}
                    cy={drawdownY(recovery.drawdown)}
                    r="6"
                    role="img"
                    aria-label={`Recovered on ${day(recovery.date)}`}
                  >
                    <title>
                      Recovered {day(recovery.date)}: back at the previous peak
                    </title>
                  </circle>
                )}
              </svg>
              {event && eventEnd && (
                <p className="risk-caption">
                  The shaded area marks the decline being reviewed.
                  {recovery && " The green dot shows when the stock closed back at its earlier high."}
                </p>
              )}

              <div className="history-dates">
                <span>{day(risk.from)}</span>
                <span>{day(risk.asOf)}</span>
              </div>
            </div>
          </details>

          <div className="risk-methods backtest-status-heading">
            <strong>About these figures</strong>
            <button type="button" className="backtest-info-button"
              popoverTarget={declineFiguresId} aria-haspopup="dialog"
              aria-label="About these figures">
              <Info size={16} aria-hidden="true" />
            </button>
          </div>
          <div id={declineFiguresId} className="chart-info-popup" popover="auto"
            role="dialog" aria-label="How decline figures are measured">
            <div className="chart-info-popup-heading">
              <strong>How a decline is measured</strong>
              <button type="button" popoverTarget={declineFiguresId}
                popoverTargetAction="hide" aria-label="Close decline guide">×</button>
            </div>
            <div className="forecast-help-diagram">
              <svg className="metric-picture" viewBox="0 0 328 188" role="img"
                aria-label="Example at a 5 percent threshold. The closing price peaks at 100 dollars, starts declining at 98 dollars, and reaches the threshold at 95 dollars. It later closes back at 100 dollars.">
                <rect width="328" height="188" rx="12" className="metric-picture-background" />
                <g fill="currentColor" className="metric-picture-caption" textAnchor="middle">
                  <text x="164" y="22">Example with a 5% minimum decline</text>
                  <text x="43" y="54">$100 peak</text>
                  <text x="256" y="54">$100 recovery</text>
                  <text x="91" y="113">$98</text>
                  <text x="91" y="131">First lower close</text>
                  <text x="171" y="147">$95</text>
                  <text x="171" y="165">5% decline reached</text>
                </g>
                <path d="M43 68H256" stroke="currentColor" strokeDasharray="3 4" opacity=".35" />
                <path d="M43 68 91 87 171 120 256 68" fill="none" stroke="currentColor" strokeWidth="2" />
                <g fill="currentColor">
                  <circle cx="43" cy="68" r="3" /><circle cx="91" cy="87" r="3" />
                  <circle cx="171" cy="120" r="3" /><circle cx="256" cy="68" r="3" />
                </g>
              </svg>
              <p><strong>Your current minimum is {pct(threshold)}.</strong> The app looks back at closing prices within your selected period. It dates the decline from the first lower close and confirms it once the drop reaches the minimum.</p>
              <p><strong>Reading the chart.</strong> Prices are adjusted for splits and dividends. The chart shows a sample of closes. Focus the highlighted area and use the arrow keys to inspect them.</p>
              <p><strong>Volatility.</strong> This measures how much daily returns vary. For example, daily returns with a standard deviation of 1% give about 15.9% annualized volatility (1% × √252).</p>
              <p>These figures describe past prices. Future losses remain uncertain.</p>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
