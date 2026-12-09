import { useIncidentCatalog } from "./useIncidentCatalog";
import {
  filterHistoryRange,
  historyRanges,
  type HistoryRange,
} from "./forecastHistoryRange";
import {
  incidentLabelBounds,
  incidentLabelsOverlap,
  adjustIncidentLabelLocally,
  layoutIncidentBraces,
  incidentBrace,
  layoutIncidentLabels,
} from "./historicalEventLabelLayout";
import { useEffect, useId, useRef, useState } from "react";
import { Info } from "lucide-react";
import {
  historicalEvents,
  eventsInRange,
  eventBounds,
  incidentDetails,
} from "./historicalEventCatalog";
import { IncidentBrowser, HistoricalEventBands } from "./HistoricalEvents";
import "./RiskPanel.css";
type Price = { date: string; close: number };
const day = (value: string) =>
  new Date(`${value}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
const money = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    value,
  );
export default function ForecastHistory({
  history: allHistory,
  ticker,
  sector,
}: {
  sector?: string | null;
  history: Price[];
  ticker: string;
}) {
  const catalogRevision = useIncidentCatalog();
  const knownIncidentIds = useRef(
    new Set(historicalEvents.map((event) => event.id)),
  );
  const infoId = useId();
  const [range, setRange] = useState<HistoryRange | "Custom">("Max");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const startDate = customStart || allHistory[0].date;
  const endDate = customEnd || allHistory[allHistory.length - 1].date;
  const customRows = allHistory.filter(
    (row) => row.date >= startDate && row.date <= endDate,
  );
  const rangeError =
    range !== "Custom"
      ? null
      : startDate > endDate
        ? "Start date must be on or before end date."
        : !customRows.length
          ? "No saved closing prices in this range. Choose different dates."
          : null;
  const history =
    range === "Custom"
      ? rangeError
        ? allHistory
        : customRows
      : filterHistoryRange(allHistory, range);
  const [show, setShow] = useState(true);
  const filter = { ticker, sector };
  const [hoveredIncident, setHoveredIncident] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>(() =>
    historicalEvents.map((event) => event.id),
  );
  useEffect(() => {
    const added = historicalEvents
      .filter((event) => !knownIncidentIds.current.has(event.id))
      .map((event) => event.id);
    historicalEvents.forEach((event) => knownIncidentIds.current.add(event.id));
    if (added.length) setSelected((current) => [...current, ...added]);
  }, [catalogRevision]);

  const [inspection, setInspection] = useState<{
    date: string;
    index: number;
  } | null>(null);
  const from = history[0].date,
    to = history[history.length - 1].date;
  const firstClose = history[0].close;
  const lastClose = history[history.length - 1].close;
  let rangeChange: number | null = null;

  // A percentage change needs two prices and a positive starting price.
  if (history.length > 1 && firstClose > 0) {
    const returnAsDecimal = lastClose / firstClose - 1;
    rangeChange = returnAsDecimal * 100;
  }

  const first = Date.parse(from),
    span = Date.parse(to) - first || 1;
  const low = Math.min(...history.map((row) => row.close)),
    high = Math.max(...history.map((row) => row.close));
  const x = (date: string) => 80 + ((Date.parse(date) - first) / span) * 540;
  const y = (price: number) => 285 - ((price - low) / (high - low || 1)) * 260;
  const shortIncidentNames: Record<string, string> = {
    yuan: "China yuan",
    brexit: "EU referendum",
    shutdown: "US shutdown",
    covid: "COVID-19",
    rates: "Fed rate hikes",
    svb: "SVB resolution",
    tariffs: "US tariffs",
  };
  const incidentRanges = (show ? eventsInRange(from, to, filter) : [])
    .sort((a, b) => a.start.localeCompare(b.start))
    .map((event) => {
      const visible = eventBounds(event, from, to),
        left = x(visible.start),
        right = x(visible.end);
      const name = shortIncidentNames[event.id] ?? event.name;
      const lines =
        event.start === event.end
          ? [name, day(visible.start)]
          : [
              name,
              `${visible.start !== event.start ? "Visible start" : "Start"}: ${day(visible.start)}`,
              `${visible.end !== event.end ? "Visible end" : "End"}: ${day(visible.end)}`,
            ];
      return { event, left, right, position: (left + right) / 2, lines };
    });
  const braces = layoutIncidentBraces(incidentRanges, 14);
  const toLabel = (marker: (typeof braces)[number]) => ({
    ...marker,
    anchor: "middle" as const,
    angle: 0,
    boundaryY: marker.left === marker.right ? 25 : 10 - marker.braceLift,
  });
  const baselineLabels = layoutIncidentLabels(
    braces.filter((marker) => !marker.event.autoDiscovered).map(toLabel),
  );
  const discoveredLabels = layoutIncidentLabels(
    braces.filter((marker) => marker.event.autoDiscovered).map(toLabel),
  );
  const shutdownLabels = adjustIncidentLabelLocally(
    baselineLabels,
    baselineLabels.findIndex((marker) => marker.event.id === "shutdown"),
  );
  const eventDates = adjustIncidentLabelLocally(
    shutdownLabels,
    shutdownLabels.findIndex((marker) => marker.event.id === "brexit"),
  );
  // Stack these overlapping periods in reading order, leaving other labels fixed.
  let lowerBounds: ReturnType<typeof incidentLabelBounds> | null = null;
  for (const id of ["covid", "rates", "svb"]) {
    const marker = eventDates.find((item) => item.event.id === id);
    if (!marker) continue;
    const zeroBounds = incidentLabelBounds({ ...marker, labelY: 0 });
    marker.labelY =
      (marker.boundaryY ?? 25) -
      4 -
      Math.max(...zeroBounds.map((point) => point.y));
    marker.bounds = incidentLabelBounds(marker);
    if (lowerBounds) {
      const bottom = Math.max(...marker.bounds.map((point) => point.y));
      const ceiling = Math.min(...lowerBounds.map((point) => point.y)) - 6;
      if (bottom > ceiling) {
        marker.labelY -= bottom - ceiling;
        marker.bounds = incidentLabelBounds(marker);
      }
    }
    while (
      eventDates.some(
        (other) =>
          other !== marker &&
          !["svb", "rates", "covid"].includes(other.event.id) &&
          incidentLabelsOverlap(marker.bounds, other.bounds),
      )
    ) {
      marker.labelY -= 4;
      marker.bounds = incidentLabelBounds(marker);
    }
    lowerBounds = marker.bounds;
  }
  const yuan = eventDates.find((marker) => marker.event.id === "yuan");
  const brexit = eventDates.find((marker) => marker.event.id === "brexit");
  if (yuan && brexit) {
    const zero = incidentLabelBounds({ ...yuan, labelY: 0 });
    yuan.labelY = 25 - 4 - Math.max(...zero.map((point) => point.y));
    yuan.bounds = incidentLabelBounds(yuan);
    const brexitZero = incidentLabelBounds({ ...brexit, labelY: 0 });
    brexit.labelY =
      Math.min(...yuan.bounds.map((point) => point.y)) -
      3 -
      Math.max(...brexitZero.map((point) => point.y));
    brexit.bounds = incidentLabelBounds(brexit);
    while (
      eventDates.some(
        (other) =>
          other !== yuan &&
          other !== brexit &&
          (incidentLabelsOverlap(yuan.bounds, other.bounds) ||
            incidentLabelsOverlap(brexit.bounds, other.bounds)),
      )
    ) {
      yuan.labelY -= 4;
      brexit.labelY -= 4;
      yuan.bounds = incidentLabelBounds(yuan);
      brexit.bounds = incidentLabelBounds(brexit);
    }
  }
  // Keep the two early incident labels together and as close to the plot as possible.
  const earlyStack = eventDates.filter((marker) =>
    ["yuan", "brexit"].includes(marker.event.id),
  );
  if (earlyStack.length) {
    const available = Math.floor(
      Math.min(
        ...earlyStack.map(
          (marker) =>
            25 - 4 - Math.max(...marker.bounds.map((point) => point.y)),
        ),
      ),
    );
    const others = eventDates.filter((marker) => !earlyStack.includes(marker));
    for (let shift = available; shift > 0; shift--) {
      const candidates = earlyStack.map((marker) => ({
        ...marker,
        labelY: marker.labelY + shift,
        bounds: incidentLabelBounds({
          ...marker,
          labelY: marker.labelY + shift,
        }),
      }));
      if (
        candidates.every((marker) =>
          others.every(
            (other) => !incidentLabelsOverlap(marker.bounds, other.bounds),
          ),
        )
      ) {
        earlyStack.forEach((marker, index) => {
          marker.labelY = candidates[index].labelY;
          marker.bounds = candidates[index].bounds;
        });
        break;
      }
    }
  }
  // Move the completed stack as one block so its accepted spacing stays intact.
  const periodStack = eventDates.filter((marker) =>
    ["covid", "rates", "svb"].includes(marker.event.id),
  );
  if (periodStack.length) {
    const available = Math.floor(
      Math.min(
        ...periodStack.map(
          (marker) =>
            (marker.boundaryY ?? 25) -
            4 -
            Math.max(...marker.bounds.map((point) => point.y)),
        ),
      ),
    );
    const others = eventDates.filter((marker) => !periodStack.includes(marker));
    for (let shift = available; shift > 0; shift--) {
      const candidates = periodStack.map((marker) => ({
        ...marker,
        labelY: marker.labelY + shift,
        bounds: incidentLabelBounds({
          ...marker,
          labelY: marker.labelY + shift,
        }),
      }));
      if (
        candidates.every((marker) =>
          others.every(
            (other) => !incidentLabelsOverlap(marker.bounds, other.bounds),
          ),
        )
      ) {
        periodStack.forEach((marker, index) => {
          marker.labelY = candidates[index].labelY;
          marker.bounds = candidates[index].bounds;
        });
        break;
      }
    }
  }
  const covidLabel = eventDates.find((marker) => marker.event.id === "covid");
  const shutdownLabel = eventDates.find(
    (marker) => marker.event.id === "shutdown",
  );
  if (covidLabel && shutdownLabel) {
    const shift = shutdownLabel.labelY - covidLabel.labelY;
    const stack = eventDates.filter((marker) =>
      ["covid", "rates", "svb"].includes(marker.event.id),
    );
    const candidates = stack.map((marker) => ({
      ...marker,
      labelY: marker.labelY + shift,
      bounds: incidentLabelBounds({ ...marker, labelY: marker.labelY + shift }),
    }));
    const others = eventDates.filter((marker) => !stack.includes(marker));
    if (
      candidates.every(
        (marker) =>
          Math.max(...marker.bounds.map((point) => point.y)) <=
            (marker.boundaryY ?? 25) - 4 &&
          others.every(
            (other) => !incidentLabelsOverlap(marker.bounds, other.bounds),
          ),
      )
    ) {
      stack.forEach((marker, index) => {
        marker.labelY = candidates[index].labelY;
        marker.bounds = candidates[index].bounds;
      });
    }
  }
  // Anchor the early pair at the plot edge rather than letting a neighbour lift it.
  if (yuan && brexit) {
    const shift = 21 - Math.max(...yuan.bounds.map((point) => point.y));
    for (const marker of [yuan, brexit]) {
      marker.labelY += shift;
      marker.bounds = incidentLabelBounds(marker);
    }
    const remaining = eventDates.filter(
      (marker) => marker !== yuan && marker !== brexit,
    );
    const fixed = [yuan, brexit];
    for (const marker of remaining) {
      while (
        fixed.some((other) =>
          incidentLabelsOverlap(marker.bounds, other.bounds),
        )
      ) {
        marker.labelY -= 4;
        marker.bounds = incidentLabelBounds(marker);
      }
      fixed.push(marker);
    }
  }
  // Resolve the aligned pair together so later collision handling cannot separate it.
  if (covidLabel && shutdownLabel) {
    const stack = eventDates.filter((marker) =>
      ["covid", "rates", "svb"].includes(marker.event.id),
    );
    const offsets = stack.map((marker) => marker.labelY - covidLabel.labelY);
    let sharedY =
      Math.min(shutdownLabel.boundaryY ?? 25, covidLabel.boundaryY ?? 25) - 8;
    for (; ; sharedY -= 4) {
      const candidates = stack.map((marker, index) => ({
        ...marker,
        labelY: sharedY + offsets[index],
        bounds: incidentLabelBounds({
          ...marker,
          labelY: sharedY + offsets[index],
        }),
      }));
      const shutdown = {
        ...shutdownLabel,
        labelY: sharedY,
        bounds: incidentLabelBounds({ ...shutdownLabel, labelY: sharedY }),
      };
      stack.forEach((marker, index) => {
        marker.labelY = candidates[index].labelY;
        marker.bounds = candidates[index].bounds;
      });
      shutdownLabel.labelY = sharedY;
      shutdownLabel.bounds = shutdown.bounds;
      break;
    }
  }
  // Leave a little clearance between the COVID label and the neighbouring brace.
  if (covidLabel) {
    covidLabel.labelY -= 6;
    covidLabel.bounds = incidentLabelBounds(covidLabel);
  }
  // Keep discovered announcements close to the orange tariffs label as requested.
  // Preserve their internal spacing without moving them to avoid other labels.
  if (discoveredLabels.length) {
    const tariffs = eventDates.find((marker) => marker.event.id === "tariffs");
    const lowest = Math.max(...discoveredLabels.map((marker) => marker.labelY));
    const target = tariffs
      ? tariffs.labelY - 14 * (tariffs.lines.length - 1) - 18
      : -15;
    const shift = target - lowest;
    for (const marker of discoveredLabels) {
      marker.labelY += shift;
      marker.bounds = incidentLabelBounds(marker);
    }
  }
  eventDates.push(...discoveredLabels);
  const activeIncident =
    selected.includes(hoveredIncident ?? "") &&
    eventDates.some((marker) => marker.event.id === hoveredIncident)
      ? hoveredIncident
      : null;
  const dateSpace = eventDates.length
    ? Math.max(
        0,
        -Math.min(
          ...eventDates.flatMap((marker) =>
            marker.bounds.map((point) => point.y),
          ),
        ) + 8,
      )
    : 0;
  const leftSpace = eventDates.length
    ? Math.max(
        0,
        -Math.min(
          ...eventDates.flatMap((marker) =>
            marker.bounds.map((point) => point.x),
          ),
        ) + 18,
      )
    : 0;
  const rightSpace = eventDates.length
    ? Math.max(
        0,
        Math.max(
          ...eventDates.flatMap((marker) =>
            marker.bounds.map((point) => point.x),
          ),
        ) -
          640 +
          4,
      )
    : 0;
  const index =
    inspection?.date === `${ticker}:${from}:${to}`
      ? Math.min(inspection.index, history.length - 1)
      : history.length - 1;
  const point = history[index];
  const inspect = (event: React.PointerEvent<SVGSVGElement>) => {
    const matrix = event.currentTarget.getScreenCTM();
    if (!matrix) return;
    const position = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      matrix.inverse(),
    );
    const nearest = history.reduce(
      (best, row, i) =>
        Math.abs(x(row.date) - position.x) <
        Math.abs(x(history[best].date) - position.x)
          ? i
          : best,
      0,
    );
    setInspection({ date: `${ticker}:${from}:${to}`, index: nearest });
  };
  return (
    <div className="price-history forecast-history risk-chart">
      <div className="forecast-chart-heading">
        <h4>Price history</h4>
        <button
          type="button"
          className="chart-info-button"
          aria-label="Chart information"
          popoverTarget={infoId}
          aria-haspopup="dialog"
        >
          <Info size={17} />
        </button>
      </div>
      <div className="history-controls">
        <label className="historical-event-toggle">
          <input
            type="checkbox"
            checked={show}
            onChange={(event) => setShow(event.target.checked)}
          />
          Show historical incidents
        </label>
        <div
          className="history-range-options"
          role="group"
          aria-label="Price history date range"
        >
          {[...historyRanges, "Custom" as const].map((option) => (
            <button
              type="button"
              key={option}
              aria-pressed={range === option}
              onClick={() => setRange(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      {show && (
        <IncidentBrowser from={from} to={to} prices={allHistory} />
      )}
      {range === "Custom" && (
        <div className="history-custom-dates">
          <label>
            Start date
            <input
              type="date"
              value={startDate}
              min={allHistory[0].date}
              max={allHistory[allHistory.length - 1].date}
              aria-invalid={!!rangeError}
              onChange={(event) => setCustomStart(event.target.value)}
            />
          </label>
          <label>
            End date
            <input
              type="date"
              value={endDate}
              min={allHistory[0].date}
              max={allHistory[allHistory.length - 1].date}
              aria-invalid={!!rangeError}
              onChange={(event) => setCustomEnd(event.target.value)}
            />
          </label>
        </div>
      )}
      {rangeError && (
        <p role="alert" className="history-range-error">
          {rangeError}
        </p>
      )}
      {!rangeError && (
        <div className="history-range-return" aria-live="polite">
          <strong
            style={{
              color:
                rangeChange === null || rangeChange === 0
                  ? "inherit"
                  : rangeChange > 0
                    ? "#6ee7a0"
                    : "#fb8793",
            }}
          >
            {rangeChange === null
              ? "Not enough prices"
              : `${rangeChange > 0 ? "▲ +" : rangeChange < 0 ? "▼ " : ""}${rangeChange.toFixed(2)}%`}
          </strong>
          <span>
            {money(firstClose)} → {money(lastClose)}
          </span>
        </div>
      )}

      {!rangeError && (
        <>
          <svg
            viewBox={`${-leftSpace} ${-dateSpace} ${640 + leftSpace + rightSpace} ${320 + dateSpace}`}
            role="slider"
            tabIndex={0}
            aria-label={`${ticker} saved closing prices`}
            aria-valuemin={0}
            aria-valuemax={history.length - 1}
            aria-valuenow={index}
            aria-valuetext={`${day(point.date)}: ${money(point.close)}`}
            onPointerLeave={() => setHoveredIncident(null)}
            onPointerMove={inspect}
            onPointerDown={inspect}
            onKeyDown={(event) => {
              const next =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? history.length - 1
                    : event.key === "ArrowRight"
                      ? index + 1
                      : event.key === "ArrowLeft"
                        ? index - 1
                        : null;
              if (next !== null) {
                event.preventDefault();
                setInspection({
                  date: `${ticker}:${from}:${to}`,
                  index: Math.max(0, Math.min(history.length - 1, next)),
                });
              }
            }}
          >
            <text
              className="price-scale-label"
              x="68"
              y="25"
              textAnchor="end"
              dominantBaseline="hanging"
            >
              Highest price
            </text>
            <text x="68" y="41" textAnchor="end" dominantBaseline="hanging">
              {money(high)}
            </text>
            <text className="price-scale-label" x="68" y="269" textAnchor="end">
              Lowest price
            </text>
            <text x="68" y="285" textAnchor="end" dominantBaseline="middle">
              {money(low)}
            </text>
            {show && (
              <HistoricalEventBands
                from={from}
                to={to}
                selected={selected}
                filter={filter}
                x={x}
                height={260}
                identify
                activeId={activeIncident}
                onActiveChange={setHoveredIncident}
              />
            )}
            <g>
              {eventDates.map(
                ({
                  event,
                  left,
                  right,
                  lines,
                  position,
                  labelY,
                  bounds,
                  braceLift,
                }) => (
                  <g
                    key={event.id}
                    className="historical-incident-target"
                    opacity={
                      activeIncident && activeIncident !== event.id ? 0.25 : 1
                    }
                    onPointerEnter={() => setHoveredIncident(event.id)}
                    onPointerLeave={() => setHoveredIncident(null)}
                    onFocus={() => setHoveredIncident(event.id)}
                    onBlur={() => setHoveredIncident(null)}
                    tabIndex={0}
                    role="group"
                    aria-label={`${event.name}: ${lines.slice(1).join(", ")}`}
                  >
                    <polygon
                      points={bounds
                        .map((point) => `${point.x},${point.y}`)
                        .join(" ")}
                      fill="transparent"
                      pointerEvents="all"
                    />
                    {selected.includes(event.id) && (
                      <g
                        className="historical-incident-connector-hit"
                        style={{ color: "var(--ink, #ddd)" }}
                      >
                        {left !== right && (
                          <path
                            d={`${incidentBrace(left, right, braceLift)} Z`}
                            fill="transparent"
                            stroke="none"
                            pointerEvents="fill"
                          />
                        )}
                        {left !== right && (
                          <path
                            d={incidentBrace(left, right, braceLift)}
                            fill="none"
                            stroke="transparent"
                            strokeWidth="10"
                            pointerEvents="stroke"
                          />
                        )}
                        {left === right ? (
                          <line
                            x1={position}
                            x2={position}
                            y1="25"
                            y2={labelY + 3}
                            stroke={event.color}
                            strokeWidth="1"
                            strokeDasharray="3 4"
                            opacity="0.8"
                          />
                        ) : (
                          <g>
                            <path
                              d={incidentBrace(left, right, braceLift)}
                              fill="none"
                              stroke={"var(--ink, #ddd)"}
                              strokeWidth="1.5"
                              strokeLinecap="round"
                            />
                            <line
                              x1={position}
                              x2={position}
                              y1={10 - braceLift}
                              y2={labelY + 3}
                              stroke={event.color}
                              strokeWidth="1"
                              strokeDasharray="3 4"
                              opacity="0.8"
                            />
                          </g>
                        )}
                      </g>
                    )}
                    <foreignObject
                      x={position - (lines[0].length * 5.7) / 2 - 15}
                      y={labelY - 14 * (lines.length - 1) - 10}
                      width="12"
                      height="12"
                      onPointerDown={(event) => event.stopPropagation()}
                      onKeyDown={(event) => event.stopPropagation()}
                    >
                      <input
                        className="incident-label-checkbox"
                        type="checkbox"
                        aria-label={`Show ${event.name}`}
                        checked={selected.includes(event.id)}
                        style={{ accentColor: event.color }}
                        onChange={(change) =>
                          setSelected((current) =>
                            change.target.checked
                              ? [...new Set([...current, event.id])]
                              : current.filter((id) => id !== event.id),
                          )
                        }
                      />
                    </foreignObject>
                    <text
                      className="historical-date-label"
                      x={position}
                      y={labelY}
                      textAnchor="middle"
                      style={{
                        fill: selected.includes(event.id)
                          ? event.color
                          : "var(--muted, #888)",
                        fontWeight: activeIncident === event.id ? 700 : 400,
                      }}
                    >
                      {lines.map((line, index) => (
                        <tspan
                          key={index}
                          textLength={
                            index === 0 ? line.length * 5.7 : undefined
                          }
                          lengthAdjust="spacingAndGlyphs"
                          x={position}
                          dy={index === 0 ? -14 * (lines.length - 1) : 14}
                        >
                          {line}
                        </tspan>
                      ))}
                    </text>
                    <a
                      className="incident-source-link"
                      href={event.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={
                        event.name +
                        " — open " +
                        event.authority +
                        " source (new tab)"
                      }
                      onPointerDown={(event) => event.stopPropagation()}
                      onKeyDown={(event) => event.stopPropagation()}
                    >
                      <title>
                        {incidentDetails(event, filter, allHistory)} · {event.authority}
                      </title>
                      <rect
                        x={position + (lines[0].length * 5.7) / 2 + 2}
                        y={labelY - 14 * (lines.length - 1) - 11}
                        width="15"
                        height="15"
                        fill="transparent"
                      />
                      <text
                        x={position + (lines[0].length * 5.7) / 2 + 4}
                        y={labelY - 14 * (lines.length - 1)}
                        style={{
                          fill: selected.includes(event.id)
                            ? event.color
                            : "var(--muted, #888)",
                          fontSize: 12,
                        }}
                      >
                        ↗
                      </text>
                    </a>
                  </g>
                ),
              )}
            </g>
            <polyline
              pointerEvents="none"
              points={history
                .map((row) => `${x(row.date)},${y(row.close)}`)
                .join(" ")}
              fill="none"
              stroke="var(--chart)"
              strokeWidth="2"
            />
            <g
              className="risk-price-cursor"
              aria-hidden="true"
              pointerEvents="none"
            >
              <line x1={x(point.date)} x2={x(point.date)} y1="25" y2="285" />
              <circle cx={x(point.date)} cy={y(point.close)} r="5" />
            </g>
            <text className="price-scale-label" x="80" y="298">
              History starts
            </text>
            <text x="80" y="314">
              {day(from)}
            </text>
            <text
              className="price-scale-label"
              x="620"
              y="298"
              textAnchor="end"
            >
              History ends
            </text>
            <text x="620" y="314" textAnchor="end">
              {day(to)}
            </text>
          </svg>
          <output className="risk-price-readout">
            {day(point.date)} · <strong>{money(point.close)}</strong> saved
            close
          </output>
        </>
      )}

      <div
        id={infoId}
        popover="auto"
        role="dialog"
        aria-label="Chart information"
        className="chart-info-popup"
      >
        <div className="chart-info-popup-heading">
          <strong>Chart information</strong>
        </div>
        <div className="forecast-help-diagram">
          <svg className="metric-picture" viewBox="0 0 328 170" role="img"
            aria-label="Example chart. The first close is $100, the lowest close is $95, the highest close is $110, and the last close is $105. Time moves from left to right.">
            <rect width="328" height="170" rx="12" className="metric-picture-background" />
            <g fill="currentColor" className="metric-picture-caption">
              <text x="16" y="26">Highest close $110</text>
              <text x="16" y="120">Lowest close $95</text>
              <text x="36" y="151">First date</text>
              <text x="292" y="151" textAnchor="end">Last date</text>
              <text x="164" y="151" textAnchor="middle">Time →</text>
              <text x="36" y="72" textAnchor="middle">$100</text>
              <text x="292" y="55" textAnchor="middle">$105</text>
            </g>
            <path d="M16 34H312 M16 128H312" stroke="currentColor" opacity=".2" />
            <path d="M36 88 126 128 226 34 292 65" fill="none" stroke="currentColor" strokeWidth="2" />
            <g fill="currentColor">
              <circle cx="36" cy="88" r="3" /><circle cx="126" cy="128" r="3" />
              <circle cx="226" cy="34" r="3" /><circle cx="292" cy="65" r="3" />
            </g>
          </svg>
          <p>Higher points mean higher saved closing prices. The top and bottom labels show the highest and lowest closes in the displayed range.</p>
          <div className="forecast-help-flow">
            <span>First close<br /><strong>$100</strong></span>
            <span aria-hidden="true">→</span>
            <span>Last close<br /><strong>$105</strong></span>
            <span aria-hidden="true">→</span>
            <span>Price change<br /><strong>+5%</strong></span>
          </div>
          <p>(Last close ÷ first close − 1) × 100. This needs two saved closes and excludes dividends and trading costs.</p>
          <div className="forecast-model-examples">
            <details>
              <summary>How the date buttons work</summary>
              <div className="forecast-help-flow">
                <span><strong>1D / 5D</strong><br />1 or 5 close-to-close intervals</span>
                <span><strong>Max</strong><br />All saved closes</span>
                <span><strong>Custom</strong><br />Choose both dates</span>
              </div>
              <p>1D compares the latest saved close with the previous market day's close. Other presets such as 1M and YTD use calendar dates and end at the latest saved close. Custom includes saved closes on both chosen dates when available.</p>
            </details>
            <details>
              <summary>How to read event markers</summary>
              <svg className="metric-picture" viewBox="0 0 328 80" role="img"
                aria-label="One dotted line marks a single date. A brace joins the two boundaries of a longer event.">
                <rect width="328" height="80" rx="12" className="metric-picture-background" />
                <g fill="currentColor" textAnchor="middle" className="metric-picture-caption">
                  <text x="80" y="22">Single date</text>
                  <text x="244" y="22">Start and end dates</text>
                </g>
                <path d="M80 34v32 M192 45v21 M296 45v21" stroke="currentColor" strokeDasharray="3 3" />
                <path d="M192 45q4 0 9-7h35q8 0 8-7 0 7 8 7h35q5 7 9 7"
                  fill="none" stroke="currentColor" />
              </svg>
              <p>Follow the dotted line to the date. A brace spans a longer event. Hover over a name or brace to highlight it, or clear the checkbox to hide its marker.</p>
              <p>Markers show dates for context. Reports use publication dates and earthquakes use the date they occurred. Some event dates are clipped to the displayed range.</p>
            </details>
          </div>
          <p>Hover, tap, or use the arrow keys on the chart to check a saved closing price.</p>
        </div>
      </div>
    </div>
  );
}
