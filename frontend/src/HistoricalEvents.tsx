import { useState } from "react";
import {
  incidentBrace,
  layoutIncidentBraces,
} from "./historicalEventLabelLayout";
import { eventsInRange, eventBounds, incidentDetails, allEventsInRange, priceChangesAfterEvent, type EventPrice, type IncidentFilter } from "./historicalEventCatalog";
import "./HistoricalEvents.css";
const date = (value: string) =>
  new Date(`${value}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
type Props = {
  filter?: IncidentFilter;
  from: string;
  to: string;
  selected: string[];
  activeId?: string | null;
  onActiveChange?: (id: string | null) => void;
};
export function HistoricalEventBulkToggle({
  eventIds,
  selected,
  onChange,
}: {
  eventIds: string[];
  selected: string[];
  onChange: (ids: string[]) => void;
}) {
  if (!eventIds.length) return null;
  const allSelected = eventIds.every((id) => selected.includes(id));

  return (
    <button
      type="button"
      className="historical-event-bulk-toggle"
      title="Change all historical incident markers in this chart range"
      onClick={() => onChange(
        allSelected
          ? selected.filter((id) => !eventIds.includes(id))
          : [...new Set([...selected, ...eventIds])],
      )}
    >
      {allSelected ? "Unselect all" : "Select all"}
    </button>
  );
}

export function HistoricalEventBands({
  from,
  to,
  selected,
  x,
  height,
  filter,
  identify = false,
  activeId,
  onActiveChange,
}: Props & {
  x: (date: string) => number;
  height: number;
  identify?: boolean;
}) {
  const items = eventsInRange(from, to, filter)
    .filter((event) => selected.includes(event.id))
    .map((event) => {
      const bounds = eventBounds(event, from, to),
        left = x(bounds.start),
        right = x(bounds.end);
      return { event, left, right };
    });
  return (
    <g aria-hidden="true" pointerEvents={onActiveChange ? "auto" : "none"}>
      {items.map(({ event, left, right }) => (
        <g
          key={event.id}
          opacity={activeId && activeId !== event.id ? 0.2 : 1}
          onPointerEnter={() => onActiveChange?.(event.id)}
          onPointerLeave={() => onActiveChange?.(null)}
        >
          {event.start !== event.end && (
            <rect
              x={Math.min(618, left)}
              y={25}
              width={Math.max(2, right - left)}
              height={height}
              fill="transparent"
              stroke={identify ? "var(--ink, #ddd)" : undefined}
              strokeOpacity={0.9}
              strokeWidth={activeId === event.id ? 2.5 : 1}
            />
          )}
          <line
            x1={left}
            x2={left}
            y1={25}
            y2={25 + height}
            stroke={event.color}
            strokeOpacity={0.95}
            strokeWidth={activeId === event.id ? 2.5 : 1.5}
            strokeDasharray="3 4"
          />
          {event.start !== event.end && (
            <line
              x1={right}
              x2={right}
              y1={25}
              y2={25 + height}
              stroke={event.color}
              strokeOpacity={0.8}
              strokeDasharray="3 4"
            />
          )}
        </g>
      ))}
    </g>
  );
}
const shortIncidentNames: Record<string, string> = {
  "Federal Reserve policy announcement": "Fed policy announcement",
  "COVID-19 global health emergency (WHO)": "COVID-19",
  "Silicon Valley Bank resolution milestones": "SVB resolution",
  "Federal Reserve rate-hike cycle": "Fed rate hikes",
  "US partial government shutdown": "US shutdown",
  "China renminbi devaluation announcement": "China yuan",
  "UK EU referendum": "EU referendum",
};

export function layoutEventLineLabels(
  from: string,
  to: string,
  x: (day: string) => number,
  filter?: IncidentFilter,
) {
  const rows: { boxes: { left: number; right: number }[]; height: number }[] =
    [];
  const events = eventsInRange(from, to, filter)
    .map((event) => {
      const bounds = eventBounds(event, from, to);
      return { event, left: x(bounds.start), right: x(bounds.end) };
    })
    .sort(
      (first, second) => first.left + first.right - second.left - second.right,
    );

  const labels = layoutIncidentBraces(events, 14).map(
    ({ event, left, right, braceLift }) => {
      const anchor = (left + right) / 2;
      const name = shortIncidentNames[event.name] ?? event.name;
      const width = Math.min(170, Math.max(98, name.length * 6 + 24));
      const wraps = name.length * 6 + 24 > width;
      const height = (event.start === event.end ? 26 : 39) + (wraps ? 13 : 0);
      const labelLeft = Math.max(4, Math.min(636 - width, anchor - width / 2));
      const labelRight = labelLeft + width;
      let rowIndex = rows.findIndex((row) =>
        row.boxes.every(
          (box) => labelRight + 5 <= box.left || labelLeft >= box.right + 5,
        ),
      );
      if (rowIndex === -1) {
        rowIndex = rows.length;
        rows.push({ boxes: [], height: 0 });
      }
      const row = rows[rowIndex];
      row.boxes.push({ left: labelLeft, right: labelRight });
      row.height = Math.max(row.height, height + 4);
      return {
        event,
        name,
        left,
        right,
        anchor,
        labelLeft,
        width,
        height,
        rowIndex,
        braceLift,
      };
    },
  );

  let totalHeight = Math.max(
    0,
    ...labels.map(({ braceLift }) => braceLift - 4),
  );
  const rowBottoms = rows.map((row) => {
    const bottom = -totalHeight;
    totalHeight += row.height;
    return bottom;
  });
  return {
    height: totalHeight,
    labels: labels.map((label) => ({
      ...label,
      y: rowBottoms[label.rowIndex] - label.height,
    })),
  };
}

export function HistoricalEventLineLabels({
  layout,
  selected,
  onToggle,
  filter,
  prices,
}: {
  filter: IncidentFilter;
  prices: { date: string; close: number }[];
  layout: ReturnType<typeof layoutEventLineLabels>;
  selected: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <g>
      {layout.labels
        .filter(({ event }) => selected.includes(event.id))
        .map(
          ({
            event,
            left,
            right,
            anchor,
            labelLeft,
            y,
            width,
            height,
            braceLift,
          }) => (
            <g
              key={event.id}
              opacity={0.7}
              fill="none"
              stroke={"var(--ink, #ddd)"}
              pointerEvents="none"
            >
              <path
                stroke={event.color}
                d={`M ${labelLeft + width / 2} ${y + height} L ${anchor} ${left === right ? 15 : 10 - braceLift}`}
                strokeDasharray="3 4"
              />
              {left === right ? (
                <line
                  x1={anchor}
                  x2={anchor}
                  y1={15}
                  y2={25}
                  stroke={event.color}
                  strokeDasharray="3 4"
                />
              ) : (
                <path d={incidentBrace(left, right, braceLift)} />
              )}
            </g>
          ),
        )}
      {layout.labels.map(({ event, name, labelLeft, y, width, height }) => {
        const enabled = selected.includes(event.id);
        const spansDates = event.start !== event.end;
        return (
          <g key={event.id}>
            <foreignObject
              x={labelLeft}
              y={y}
              width={width}
              height={height}
              onPointerMove={(event) => event.stopPropagation()}
              onPointerDown={(event) => event.stopPropagation()}
              onKeyDown={(event) => event.stopPropagation()}
            >
              <div
                className="event-line-label"
                style={{ color: enabled ? event.color : "var(--muted)" }}
              >
                <div>
                  <input
                    type="checkbox"
                    checked={enabled}
                    aria-label={"Show " + event.name}
                    style={{ accentColor: event.color }}
                    onChange={() => onToggle(event.id)}
                  />
                  <a
                    href={event.source}
                    title={incidentDetails(event, filter, prices)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {name} ↗
                  </a>
                </div>
                {spansDates ? (
                  <>
                    <div>Start {date(event.start)}</div>
                    <div>End {date(event.end)}</div>
                  </>
                ) : (
                  <div>{date(event.start)}</div>
                )}
              </div>
            </foreignObject>
          </g>
        );
      })}
    </g>
  );
}
export function HistoricalEventLegend({ from, to, selected }: Props) {
  const events = eventsInRange(from, to).filter((event) =>
    selected.includes(event.id),
  );
  return (
    <div className="historical-event-context">
      <p className="risk-caption">
        Selected historical context · 2015–2026. Dates describe events, not
        proven causes of this stock’s movement. Highlights are clipped to the
        visible history.
      </p>
      {events.length ? (
        <ul>
          {events.map((event) => (
            <li key={event.id}>
              <span
                className="historical-event-swatch"
                style={{ backgroundColor: "var(--ink, #ddd)" }}
                aria-hidden="true"
              />
              <div>
                <strong>{event.name}</strong>
                <span className="historical-event-dates">
                  {event.start === event.end
                    ? `Event date: ${date(event.start)} (single day)`
                    : `Start: ${date(event.start)} · End: ${date(event.end)}`}
                </span>
                <small>
                  {event.note}{" "}
                  <a
                    href={event.source}
                    title={event.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {event.authority} ↗
                  </a>
                </small>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="risk-caption">
          No selected events overlap this view. Select an incident or choose a
          longer history.
        </p>
      )}
    </div>
  );
}

export function HistoricalEventSelector({
  from,
  to,
  selected,
  onChange,
  onActiveChange,
}: Props & { onChange: (ids: string[]) => void }) {
  const visibleEvents = eventsInRange(from, to);
  return (
    <details className="historical-event-selector">
      <summary>
        Choose incidents ·{" "}
        {visibleEvents.filter((event) => selected.includes(event.id)).length}{" "}
        selected
      </summary>
      <div className="historical-event-actions">
        <button
          type="button"
          onClick={() =>
            onChange([
              ...new Set([
                ...selected,
                ...visibleEvents.map((event) => event.id),
              ]),
            ])
          }
        >
          Select all
        </button>
        <button
          type="button"
          onClick={() =>
            onChange(
              selected.filter(
                (id) => !visibleEvents.some((event) => event.id === id),
              ),
            )
          }
        >
          Clear
        </button>
      </div>
      <fieldset>
        <legend className="sr-only">Historical incidents to highlight</legend>
        {visibleEvents.map((event) => (
          <label
            key={event.id}
            onPointerEnter={() => onActiveChange?.(event.id)}
            onPointerLeave={() => onActiveChange?.(null)}
            onFocus={() => onActiveChange?.(event.id)}
            onBlur={() => onActiveChange?.(null)}
          >
            <input
              type="checkbox"
              checked={selected.includes(event.id)}
              onChange={(e) =>
                onChange(
                  e.target.checked
                    ? [...selected, event.id]
                    : selected.filter((id) => id !== event.id),
                )
              }
            />
            <span>
              {event.name}
              <small>
                {date(event.start)}
                {event.start !== event.end ? ` – ${date(event.end)}` : ""}
              </small>
            </span>
          </label>
        ))}
      </fieldset>
    </details>
  );
}

const eventClose = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const eventChange = new Intl.NumberFormat("en-US", { signDisplay: "exceptZero", maximumFractionDigits: 2 });

const monthName = new Intl.DateTimeFormat("en-US", { month: "long", timeZone: "UTC" });

export function IncidentBrowser({ from, to, prices }: {
  from: string;
  to: string;
  prices: readonly EventPrice[];
}) {
  const [showEventDates, setShowEventDates] = useState(false);
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const events = allEventsInRange(from, to);
  if (!events.length) return null;

  const monthsByYear = new Map<string, Set<string>>();
  for (const event of events) {
    const bounds = eventBounds(event, from, to);
    const cursor = new Date(bounds.start.slice(0, 7) + "-01T00:00:00Z");
    const lastMonth = bounds.end.slice(0, 7);
    while (cursor.toISOString().slice(0, 7) <= lastMonth) {
      const key = cursor.toISOString().slice(0, 7);
      const eventYear = key.slice(0, 4);
      const months = monthsByYear.get(eventYear) ?? new Set<string>();
      months.add(key);
      monthsByYear.set(eventYear, months);
      cursor.setUTCMonth(cursor.getUTCMonth() + 1);
    }
  }
  const years = [...monthsByYear.keys()].sort().reverse();
  const selectedYear = monthsByYear.has(year) ? year : "";
  const months = [...(monthsByYear.get(selectedYear) ?? [])].sort();
  const selectedMonth = months.includes(month) ? month : "";
  const openEvents = selectedMonth
    ? events.filter((event) => event.start.slice(0, 7) <= selectedMonth && event.end.slice(0, 7) >= selectedMonth)
    : [];

  return (
    <div className="incident-browser">
      <label className="historical-event-toggle">
        <input
          type="checkbox"
          checked={showEventDates}
          onChange={(event) => setShowEventDates(event.target.checked)}
        />
        Show event dates and details
      </label>
      <div hidden={!showEventDates}>
        <div className="incident-date-controls">
          <div className="incident-date-line" role="group" aria-label="Event year">
            {years.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={selectedYear === option}
                onClick={() => {
                  setYear(selectedYear === option ? "" : option);
                  setMonth("");
                }}
              >
                {option}
              </button>
            ))}
          </div>
          {selectedYear && (
            <div className="incident-date-line incident-month-line" role="group" aria-label={`Event month in ${selectedYear}`}>
              {months.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={selectedMonth === option}
                  onClick={() => setMonth(selectedMonth === option ? "" : option)}
                >
                  {monthName.format(new Date(option + "-01T00:00:00Z"))}
                </button>
              ))}
            </div>
          )}
        </div>
        <section className="incident-timeline-details" aria-label="Stock price after historical events" hidden={!selectedMonth}>
          {openEvents.map((event) => {
            const result = priceChangesAfterEvent(event, prices);
            return (
              <article key={event.id}>
                <div>
                  <a href={event.source} target="_blank" rel="noopener noreferrer">{event.name} ↗</a>
                  <span>{date(event.start)}{event.start !== event.end && " – " + date(event.end)}</span>
                  {result && <span title={date(result.before.date)}>Before: {eventClose.format(result.before.close)}</span>}
                </div>
                {result ? (
                  <div className="incident-price-changes" aria-label="Changes from the closing price before the event">
                    <div>After event</div>
                    {result.changes.map(({ sessions, after, change }) => (
                      <div key={sessions}>
                        {sessions} market {sessions === 1 ? "day" : "days"}{" "}
                        {after && change !== null ? (
                          <strong
                            className={change > 0 ? "incident-price-up" : change < 0 ? "incident-price-down" : undefined}
                            title={`${eventClose.format(after.close)} close · ${date(after.date)}`}
                          >
                            {eventChange.format(change)}%
                          </strong>
                        ) : "—"}
                      </div>
                    ))}
                  </div>
                ) : <div>Pre-event close unavailable</div>}
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
