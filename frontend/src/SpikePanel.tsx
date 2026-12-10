import ForecastHistory from "./ForecastHistory";
import {
  IncidentBrowser, HistoricalEventBands, HistoricalEventBulkToggle,
  HistoricalEventLineLabels,
  layoutEventLineLabels,
} from "./HistoricalEvents";
import { useEffect, useState } from "react";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";
import { stockResponse } from "./stockResponse";
import SpikeExplanation from "./SpikeExplanation";
import MoveReasoning from "./MoveReasoning";
import {
  validAnalysis,
  type AnomalyAnalysis,
  type OutcomeEvaluation,
} from "./spikeAnalysis";
import "./RiskPanel.css";

type Price = { date: string; close: number; volume?: number | null };
type Activity = {
  sessions: number;
  priceReturn: number | null;
  meanAbsoluteReturn: number | null;
  volumeRatio: number | null;
};
type Spike = Price & {
  previousDate: string;
  previousClose: number;
  return: number;
  threshold: number;
  analysis?: AnomalyAnalysis;
  priorActivity?: { asOf: string; windows: Activity[] };
};
type Results = {
  ticker: string;
  from: string;
  asOf: string;
  assessedSessions: number;
  events: Spike[];
  history: Price[];
  evaluation: OutcomeEvaluation;
};
const money = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    value,
  );
const percent = (value: number) => `${(value * 100).toFixed(1)}%`;
const volumeLabel = (value: number | null | undefined) =>
  value == null
    ? "Unavailable"
    : new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(
        value,
      );
const date = (value: string) =>
  new Date(`${value}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export default function SpikePanel({
  ticker,
  sector,
  priceHistory,
}: {
  ticker: string;
  sector?: string | null;
  priceHistory?: { date: string; close: number }[];
}) {
  const apiFetch = useAuthenticatedFetch();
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
  const [minimum, setMinimum] = useState(0);
  const [overviewIndex, setOverviewIndex] = useState<{
    key: string;
    index: number;
  } | null>(null);
  const [retry, setRetry] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  function selectIncline(day: string) {
    setSelected(day);
    setExpanded(true);
  }
  const [inspection, setInspection] = useState<{
    key: string;
    index: number;
  } | null>(null);
  const [result, setResult] = useState<{
    key: string;
    data?: Results;
    error?: string;
  } | null>(null);
  const key = `${ticker}:${years}:${retry}`;
  const data = result?.key === key ? result.data : undefined;
  const error = result?.key === key ? result.error : undefined;
  useEffect(() => {
    const controller = new AbortController();
    apiFetch(
      `/api/spikes?ticker=${encodeURIComponent(ticker)}&years=${years}`,
      { signal: controller.signal },
    )
      .then(stockResponse)
      .then((data: Results) => {
        if (data.ticker !== ticker)
          throw new Error("Spike results did not match your stock.");
        if (
          !Array.isArray(data.history) ||
          !data.history.length ||
          !Array.isArray(data.events) ||
          !data.history.every(
            (row, index) =>
              /^\d{4}-\d{2}-\d{2}$/.test(row.date) &&
              Number.isFinite(row.close) &&
              row.close > 0 &&
              (index === 0 || data.history[index - 1].date < row.date) &&
              (row.volume == null ||
                (Number.isFinite(row.volume) && row.volume >= 0)),
          )
        )
          throw new Error("The saved price history could not be verified.");
        const closes = new Map(
          data.history.map((row) => [row.date, row.close]),
        );
        if (
          !data.events.every(
            (row) =>
              closes.get(row.date) === row.close &&
              Number.isFinite(row.previousClose) &&
              row.previousClose > 0 &&
              Number.isFinite(row.return) &&
              row.return > 0 &&
              Math.abs(row.close / row.previousClose - 1 - row.return) < 1e-8,
          )
        )
          throw new Error("Spike results did not match the saved prices.");
        const check = data.evaluation;
        if (
          !check ||
          ![
            check.eligible,
            check.flagged,
            check.flaggedReversals,
            check.baselineReversals,
            check.excluded,
          ].every((v) => Number.isInteger(v) && v >= 0) ||
          check.flagged > check.eligible ||
          check.flaggedReversals > check.flagged ||
          check.baselineReversals > check.eligible
        )
          throw new Error("Historical check could not be verified.");
        if (!data.events.every((row) => validAnalysis(row.analysis, row.date)))
          throw new Error(
            "Price/volume analysis could not be verified. Restart the backend and retry.",
          );
        if (!controller.signal.aborted) setResult({ key, data });
      })
      .catch((reason) => {
        if (!controller.signal.aborted)
          setResult({
            key,
            error:
              reason instanceof Error
                ? reason.message
                : "Price spikes are unavailable.",
          });
      });
    return () => controller.abort();
  }, [apiFetch, ticker, years, key]);
  const upper = minimum === 0.05 ? 0.1 : minimum === 0.1 ? 0.2 : undefined;
  const events = data?.events.filter((row) =>
    row.return >= minimum - 1e-12 && (upper === undefined || row.return < upper - 1e-12),
  ) ?? [];
  const event = events.find((row) => row.date === selected) ?? events[0];
  const fullHistory = data?.history ?? [];
  const selectedPosition = fullHistory.findIndex(
    (row) => row.date === event?.date,
  );
  const zoomed =
    expanded &&
    selected !== null &&
    selected === event?.date &&
    selectedPosition >= 0;
  const history = zoomed
    ? fullHistory.slice(
        Math.max(0, selectedPosition - 10),
        selectedPosition + 11,
      )
    : fullHistory;
  const chartKey = `${key}:${zoomed ? event?.date : "full"}`;
  const plotBottom = zoomed ? 345 : 285;
  const plotHeight = plotBottom - 25;
  const low = Math.min(...history.map((row) => row.close));
  const high = Math.max(...history.map((row) => row.close));
  const firstTime = history.length ? Date.parse(history[0].date) : 0;
  const lastTime = history.length
    ? Date.parse(history[history.length - 1].date)
    : 1;
  const overviewX = (day: string) =>
    20 + ((Date.parse(day) - firstTime) / (lastTime - firstTime || 1)) * 600;
  const overviewY = (close: number) =>
    plotBottom - ((close - low) / (high - low || 1)) * plotHeight;
  const markerLabels =
    zoomed && showHistoricalEvents && history.length
      ? layoutEventLineLabels(
          history[0].date,
          history[history.length - 1].date,
          overviewX,
          filter,
        )
      : null;
  const markerLabelHeight = markerLabels?.height ?? 0;

  const hovered =
    history[
      overviewIndex?.key === chartKey
        ? Math.min(overviewIndex.index, history.length - 1)
        : Math.max(
            0,
            history.findIndex((row) => row.date === event?.date),
          )
    ];
  const inspectOverview = (e: React.PointerEvent<SVGSVGElement>) => {
    const matrix = e.currentTarget.getScreenCTM();
    if (!matrix || !history.length) return;
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      matrix.inverse(),
    );
    const index = history.reduce(
      (nearest, row, i) =>
        Math.abs(overviewX(row.date) - point.x) <
        Math.abs(overviewX(history[nearest].date) - point.x)
          ? i
          : nearest,
      0,
    );
    setOverviewIndex({ key: chartKey, index });
  };
  const position =
    data?.history.findIndex((row) => row.date === event?.date) ?? -1;
  const context =
    data?.history.slice(Math.max(0, position - 10), position + 11) ?? [];
  const inspectionKey = `${key}:${event?.date}`;
  const inspectedIndex =
    inspection?.key === inspectionKey
      ? Math.min(inspection.index, context.length - 1)
      : Math.min(10, position);
  const inspected = context[inspectedIndex];
  const min = Math.min(...context.map((row) => row.close));
  const max = Math.max(...context.map((row) => row.close));
  const hasVolume = context.some((row) => row.volume != null);
  const maxVolume = Math.max(0, ...context.map((row) => row.volume ?? 0));
  const x = (index: number) =>
    20 + (index / Math.max(1, context.length - 1)) * 600;
  const y = (close: number) => 145 - ((close - min) / (max - min || 1)) * 120;
  const inspectPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const matrix = e.currentTarget.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      matrix.inverse(),
    );
    setInspection({
      key: inspectionKey,
      index: Math.max(
        0,
        Math.min(
          context.length - 1,
          Math.round(((point.x - 20) / 600) * (context.length - 1)),
        ),
      ),
    });
  };
  return (
    <section className="risk-panel spike-panel" aria-labelledby="spike-heading">
      <h3 id="spike-heading" className="sr-only">
        Inclines
      </h3>
      <div className="risk-controls">
        <label htmlFor="spike-history">
          History{" "}
          <select
            id="spike-history"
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
        <label htmlFor="spike-minimum">
          Daily incline size{" "}
          <select
            id="spike-minimum"
            value={minimum}
            onChange={(e) => {
              setMinimum(Number(e.target.value));
              setSelected(null);
            }}
          >
            <option value={0}>All</option>
            <option value={0.05}>5% to 10%</option>
            <option value={0.1}>10% to 20%</option>
            <option value={0.2}>20% or more</option>
          </select>
        </label>
      </div>
      {error ? (
        <p role="alert">
          {error} <button onClick={() => setRetry(retry + 1)}>Retry</button>
        </p>
      ) : !data ? (
        <p role="status">Checking historical prices…</p>
      ) : (
        <>
          <p className="risk-caption">
            {date(data.from)} – {date(data.asOf)} · Adjusted closing prices ·
            Single-session inclines
          </p>
          <div className="risk-stats">
            <div>
              <span>Largest detected incline</span>
              <strong>
                {data.events.length
                  ? `+${percent(Math.max(...data.events.map((row) => row.return)))}`
                  : "None detected"}
              </strong>
            </div>
            <div>
              <span>Qualifying inclines</span>
              <strong>{events.length}</strong>
            </div>
            <div>
              <span>Period return</span>
              <strong>
                {percent(
                  fullHistory[fullHistory.length - 1].close /
                    fullHistory[0].close -
                    1,
                )}
              </strong>
            </div>
            <div>
              <span>Selected daily incline</span>
              <strong>
                {event ? `+${percent(event.return)}` : "None selected"}
              </strong>
            </div>
          </div>
          <div hidden={zoomed}>
            <ForecastHistory
              key={ticker}
              ticker={ticker}
              sector={sector}
              history={priceHistory?.length ? priceHistory : fullHistory}
            />
          </div>
          {zoomed && (
            <div className="risk-chart risk-event-price-detail">
              <div className="incline-chart-heading">
                <h4>
                  {zoomed
                    ? `Incline period · ${date(event.previousDate)} – ${date(event.date)}`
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
        {showHistoricalEvents && history.length > 0 && (
          <IncidentBrowser from={history[0].date} to={history[history.length - 1].date} prices={priceHistory?.length ? priceHistory : fullHistory} />
        )}
              <svg
                viewBox={`0 ${-markerLabelHeight} 640 ${380 + markerLabelHeight}`}
                role="slider"
                tabIndex={0}
                aria-label={`${ticker} historical adjusted closing prices and inclines`}
                aria-valuemin={0}
                aria-valuemax={history.length - 1}
                aria-valuenow={hovered ? history.indexOf(hovered) : 0}
                aria-valuetext={
                  hovered
                    ? `${date(hovered.date)}: ${money(hovered.close)}`
                    : undefined
                }
                onPointerMove={inspectOverview}
                onPointerDown={inspectOverview}
                onKeyDown={(e) => {
                  const current = hovered ? history.indexOf(hovered) : 0;
                  const next =
                    e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? history.length - 1
                        : e.key === "ArrowRight" || e.key === "ArrowUp"
                          ? current + 1
                          : e.key === "ArrowLeft" || e.key === "ArrowDown"
                            ? current - 1
                            : null;
                  if (next != null) {
                    e.preventDefault();
                    setOverviewIndex({
                      key: chartKey,
                      index: Math.max(0, Math.min(history.length - 1, next)),
                    });
                  }
                }}
              >
                <text x="20" y="16">
                  {money(high)}
                </text>
                <text x="20" y={plotBottom + 27}>
                  {money(low)}
                </text>
                {showHistoricalEvents && (
                  <HistoricalEventBands
                    filter={filter}
                    selected={selectedHistoricalEvents}
                    from={history[0].date}
                    to={history[history.length - 1].date}
                    x={overviewX}
                    height={plotHeight}
                  />
                )}
                {event && (
                  <rect
                    className="selected-incline-range"
                    x={Math.max(20, overviewX(event.previousDate))}
                    y="25"
                    width={Math.max(
                      2,
                      overviewX(event.date) -
                        Math.max(20, overviewX(event.previousDate)),
                    )}
                    height={plotHeight}
                  />
                )}
                <polyline
                  points={history
                    .map(
                      (row) => `${overviewX(row.date)},${overviewY(row.close)}`,
                    )
                    .join(" ")}
                  fill="none"
                  stroke="var(--chart)"
                  strokeWidth="2"
                />
                {event && event.previousDate >= history[0].date && (
                  <polyline
                    points={`${overviewX(event.previousDate)},${overviewY(event.previousClose)} ${overviewX(event.date)},${overviewY(event.close)}`}
                    fill="none"
                    stroke="var(--risk-event)"
                    strokeWidth="2"
                  />
                )}
                {events
                  .filter(
                    (row) =>
                      row.date >= history[0].date &&
                      row.date <= history[history.length - 1].date,
                  )
                  .map((row) => (
                    <circle
                      key={row.date}
                      cx={overviewX(row.date)}
                      cy={overviewY(row.close)}
                      r={row.date === event?.date ? 6 : 4}
                      fill="var(--risk-event)"
                      tabIndex={0}
                      role="button"
                      aria-label={`Select incline ${date(row.date)}, +${percent(row.return)}`}
                      onClick={() => selectIncline(row.date)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          e.stopPropagation();
                          selectIncline(row.date);
                        }
                      }}
                    >
                      <title>
                        {date(row.date)} · +{percent(row.return)}
                      </title>
                    </circle>
                  ))}
                {hovered && (
                  <g className="risk-price-cursor" aria-hidden="true">
                    <line
                      x1={overviewX(hovered.date)}
                      x2={overviewX(hovered.date)}
                      y1="25"
                      y2={plotBottom}
                    />
                    <circle
                      cx={overviewX(hovered.date)}
                      cy={overviewY(hovered.close)}
                      r="5"
                    />
                  </g>
                )}
                {markerLabels && (
                  <HistoricalEventLineLabels
                    filter={filter}
                    prices={priceHistory?.length ? priceHistory : fullHistory}
                    layout={markerLabels}
                    selected={selectedHistoricalEvents}
                    onToggle={toggleIncident}
                  />
                )}
              </svg>
              <div className="history-dates">
                <span>{date(history[0].date)}</span>
                <span>{date(history[history.length - 1].date)}</span>
              </div>
              {hovered && (
                <output className="risk-price-readout">
                  {date(hovered.date)} · <strong>{money(hovered.close)}</strong>{" "}
                  adjusted close
                </output>
              )}
              <p className="risk-caption">
                {zoomed
                  ? "Green shading marks the selected single-session incline, with surrounding sessions shown for context."
                  : "Hover or tap to inspect. Select a highlighted incline to expand its period."}
              </p>
            </div>
          )}
          {!event ? (
            <p role="status">
              {data.assessedSessions
                ? "No detected inclines fall in this range for the selected period."
                : "Not enough history: at least 20 prior daily returns are needed."}
            </p>
          ) : (
            <>
              <div
                className="risk-event-list"
                aria-label="Select a historical incline"
              >
                {events.map((row) => (
                  <button
                    type="button"
                    key={row.date}
                    aria-pressed={row.date === selected}
                    onClick={() => selectIncline(row.date)}
                  >
                    <span>{date(row.date)}</span>
                    <strong>+{percent(row.return)}</strong>
                    <small>
                      {money(row.previousClose)} → {money(row.close)}
                    </small>
                  </button>
                ))}
              </div>
              <div className="risk-event-detail">
                <h4>Selected incline: {date(event.date)}</h4>
                <dl className="risk-event-facts">
                  <div>
                    <dt>Previous close</dt>
                    <dd>
                      {money(event.previousClose)} · {date(event.previousDate)}
                    </dd>
                  </div>
                  <div>
                    <dt>Incline close</dt>
                    <dd>
                      {money(event.close)} · {date(event.date)}
                    </dd>
                  </div>
                  <div>
                    <dt>Daily gain</dt>
                    <dd>+{percent(event.return)}</dd>
                  </div>
                  <div>
                    <dt>Trading volume</dt>
                    <dd>
                      {volumeLabel(event.volume)}
                      {event.volume != null ? " shares" : ""}
                    </dd>
                  </div>
                </dl>
              </div>
              <details className="risk-market-details">
                <summary>Price and volume around the selected incline</summary>
                <div className="risk-chart spike-chart">
                  <h4>
                    {date(event.date)} · +{percent(event.return)}
                  </h4>
                  <p className="risk-caption">
                    {money(event.previousClose)} → {money(event.close)}
                  </p>
                  <svg
                    viewBox={`0 0 640 ${hasVolume ? 275 : 180}`}
                    role="slider"
                    tabIndex={0}
                    aria-label={`${ticker} closing prices and volume around the ${date(event.date)} spike`}
                    aria-valuemin={0}
                    aria-valuemax={context.length - 1}
                    aria-valuenow={inspectedIndex}
                    aria-valuetext={
                      inspected
                        ? `${date(inspected.date)}: ${money(inspected.close)}, volume ${volumeLabel(inspected.volume)}`
                        : undefined
                    }
                    onKeyDown={(e) => {
                      const index =
                        e.key === "Home"
                          ? 0
                          : e.key === "End"
                            ? context.length - 1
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
                            Math.min(index, context.length - 1),
                          ),
                        });
                      }
                    }}
                    onPointerMove={inspectPointer}
                    onPointerDown={inspectPointer}
                  >
                    <text x="20" y="16">
                      {money(max)}
                    </text>
                    <text x="20" y="172">
                      {money(min)}
                    </text>
                    <polyline
                      points={context
                        .map((row, i) => `${x(i)},${y(row.close)}`)
                        .join(" ")}
                      fill="none"
                      stroke="var(--chart)"
                      strokeWidth="2"
                    />
                    <line
                      x1={x(Math.min(10, position))}
                      x2={x(Math.min(10, position))}
                      y1="25"
                      y2="145"
                      stroke="var(--risk-recovery)"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx={x(Math.min(10, position))}
                      cy={y(event.close)}
                      r="6"
                      fill="var(--risk-recovery)"
                    >
                      <title>
                        Spike: {date(event.date)}, {money(event.close)}
                      </title>
                    </circle>
                    {hasVolume && (
                      <g className="spike-volume-bars">
                        <text x="20" y="198">
                          Volume
                        </text>
                        <text x="620" y="198" textAnchor="end">
                          {new Intl.NumberFormat("en-US", {
                            notation: "compact",
                          }).format(maxVolume)}{" "}
                          max
                        </text>
                        <line
                          x1="20"
                          x2="620"
                          y1="265"
                          y2="265"
                          stroke="var(--line)"
                        />
                        {context.map((row, i) =>
                          row.volume == null ? null : (
                            <rect
                              key={row.date}
                              x={x(i) - Math.min(9, 220 / context.length)}
                              y={265 - (row.volume / (maxVolume || 1)) * 55}
                              width={Math.min(18, 440 / context.length)}
                              height={(row.volume / (maxVolume || 1)) * 55}
                              fill={
                                row.date === event.date
                                  ? "var(--risk-recovery)"
                                  : "var(--chart)"
                              }
                              opacity={i === inspectedIndex ? 1 : 0.55}
                            >
                              <title>
                                {date(row.date)}: {volumeLabel(row.volume)}{" "}
                                shares
                              </title>
                            </rect>
                          ),
                        )}
                      </g>
                    )}
                    {inspected && (
                      <g className="risk-price-cursor">
                        <line
                          x1={x(inspectedIndex)}
                          x2={x(inspectedIndex)}
                          y1="25"
                          y2={hasVolume ? 265 : 145}
                        />
                        <circle
                          cx={x(inspectedIndex)}
                          cy={y(inspected.close)}
                          r="5"
                        />
                      </g>
                    )}
                  </svg>
                  <div className="history-dates">
                    <span>{date(context[0].date)}</span>
                    <span>{date(context[context.length - 1].date)}</span>
                  </div>
                  {inspected && (
                    <output className="risk-price-readout">
                      {date(inspected.date)} ·{" "}
                      <strong>{money(inspected.close)}</strong> adjusted close ·
                      Volume: {volumeLabel(inspected.volume)}
                      {inspected.volume != null ? " shares" : ""}
                    </output>
                  )}
                </div>
              </details>
              <MoveReasoning
                ticker={ticker}
                kind="incline"
                date={event.date}
                years={years}
              />
              <SpikeExplanation
                key={`${ticker}:${event.date}`}
                analysis={event.analysis!}
                evaluation={data.evaluation}
              />
            </>
          )}
        </>
      )}
    </section>
  );
}
