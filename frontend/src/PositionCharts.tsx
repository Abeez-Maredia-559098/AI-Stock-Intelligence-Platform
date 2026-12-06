import { useId, useState } from "react";
import { Info } from "lucide-react";
import { useRevealChartRow } from "./useRevealChartRow";
import type { ReactNode } from "react";
import type { ChartPosition } from "./PortfolioCharts";
import type { TradeActions } from "./tradeActions";
type Position = ChartPosition & {
  shares: string | number;
  avgPrice: string | number;
  currentPrice: number;
  weightPct: number;
};
const money = (v: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    v,
  );
const pct = (v: number | null) =>
  v == null ? "Unavailable" : `${v > 0 ? "+" : ""}${v.toFixed(2)}%`;
const palette = [
  "#60a5fa",
  "#34d399",
  "#fbbf24",
  "#c084fc",
  "#fb7185",
  "#22d3ee",
  "#fb923c",
  "#a3e635",
  "#e879f9",
  "#94a3b8",
];
export default function PositionCharts({
  holdings,
  view,
  children,
  active: linkedActive,
  onSelect,
  tradeActions,
  highlighted = [],
}: {
  tradeActions?: TradeActions;
  active?: string | null;
  onSelect?: (symbol: string) => void;
  highlighted?: string[];
  holdings: Position[];
  view: string;
  children: ReactNode;
}) {
  const costInfoId = useId();
  const bubbleInfoId = useId();
  const [localActive, setLocalActive] = useState<string | null>(null);
  const active = linkedActive === undefined ? localActive : linkedActive;
  const setActive = (symbol: string) => {
    setLocalActive(symbol);
    onSelect?.(symbol);
  };
  const costListRef = useRevealChartRow(view === "chart" ? active : null);
  const emphasized = active ? [active] : highlighted;
  const ordered = [...holdings].sort(
    (a, b) =>
      Number(highlighted.includes(b.symbol)) -
        Number(highlighted.includes(a.symbol)) ||
      b.currentValue - a.currentValue,
  );
  const colors = new Map(
    [...holdings]
      .sort((a, b) => b.currentValue - a.currentValue)
      .map((row, i) => [row.symbol, palette[i % palette.length]]),
  );
  const max = Math.max(
    1,
    ...holdings.flatMap((row) => [
      row.currentValue,
      Number(row.shares) * Number(row.avgPrice),
    ]),
  );
  const valid = holdings.filter(
    (row) => row.returnPct != null && Number.isFinite(row.returnPct),
  );
  const lo = Math.min(0, ...valid.map((row) => row.returnPct!)),
    hi = Math.max(1, ...valid.map((row) => row.returnPct!));
  const weightMax = Math.max(1, ...valid.map((row) => row.weightPct));
  const selected = holdings.find((row) => row.symbol === active);
  const details = (row: Position) =>
    `${row.symbol} · ${row.company} · Shares: ${row.shares} · Average: ${money(Number(row.avgPrice))} · Current price: ${money(row.currentPrice)} · Value: ${money(row.currentValue)} · P/L: ${money(row.profitLoss)} · Return: ${pct(row.returnPct)} · Weight: ${row.weightPct.toFixed(2)}%`;
  return (
    <>
      {view === "table" && children}
      <div data-pdf-chart-view hidden={view === "table"}>
        <div className="portfolio-chart-grid">
          <section className="portfolio-chart-card">
            <div className="backtest-status-heading">
              <h3>Purchase cost vs. current value</h3>
              <button
                type="button"
                className="backtest-info-button"
                popoverTarget={costInfoId}
                aria-haspopup="dialog"
                aria-label="Purchase cost and current value information"
              >
                <Info size={17} />
              </button>
            </div>
            <div
              id={costInfoId}
              popover="auto"
              role="dialog"
              aria-label="Purchase cost and current value information"
              className="chart-info-popup"
            >
              <strong>Purchase cost vs. current value</strong>
              <p>Muted bars: purchase cost · Stock colours: current value</p>
            </div>
            <div
              className="portfolio-bar-list position-cost-list"
              ref={costListRef}
            >
              {ordered.map((row) => (
                <div
                  key={row.symbol}
                  className="position-cost-row"
                  data-trade-action={tradeActions?.get(row.symbol)}
                  data-active={emphasized.includes(row.symbol)}
                  data-reveal-chart-row={row.symbol === active}
                  tabIndex={0}
                  onFocus={() => setActive(row.symbol)}
                  onPointerEnter={() => setActive(row.symbol)}
                  onClick={() => setActive(row.symbol)}
                  title={details(row)}
                >
                  <span>
                    {row.symbol} <small>{row.company}</small>
                  </span>
                  <div className="position-cost-bars">
                    <div
                      style={{
                        width: `${((Number(row.shares) * Number(row.avgPrice)) / max) * 100}%`,
                        background: "var(--muted)",
                      }}
                    />
                    <div
                      style={{
                        width: `${(row.currentValue / max) * 100}%`,
                        background: colors.get(row.symbol),
                      }}
                    />
                  </div>
                  <small>
                    Cost {money(Number(row.shares) * Number(row.avgPrice))} ·
                    Value {money(row.currentValue)}
                  </small>
                </div>
              ))}
            </div>
          </section>
          <section className="portfolio-chart-card">
            <div className="backtest-status-heading">
              <h3>Return vs. portfolio weight</h3>
              <button
                type="button"
                className="backtest-info-button"
                popoverTarget={bubbleInfoId}
                aria-haspopup="dialog"
                aria-label="Return and portfolio weight information"
              >
                <Info size={17} />
              </button>
            </div>
            <div
              id={bubbleInfoId}
              popover="auto"
              role="dialog"
              aria-label="Return and portfolio weight information"
              className="chart-info-popup"
            >
              <strong>Return vs. portfolio weight</strong>
              <p>
                Horizontal: return · Vertical: weight · Bubble area: current
                value
              </p>
            </div>
            <svg
              className="position-bubbles"
              viewBox="0 0 500 430"
              role="group"
              aria-label="Stock return versus portfolio weight"
            >
              <line x1="55" x2="460" y1="375" y2="375" stroke="var(--muted)" />
              <line x1="55" x2="55" y1="35" y2="375" stroke="var(--muted)" />
              {[0, 0.5, 1].map((t) => (
                <g key={t}>
                  <text x={55 + t * 405} y="398" textAnchor="middle">
                    {(lo + t * (hi - lo)).toFixed(1)}%
                  </text>
                  <text x="48" y={379 - t * 330} textAnchor="end">
                    {(t * weightMax).toFixed(1)}%
                  </text>
                </g>
              ))}
              <text x="250" y="422" textAnchor="middle">
                Return (%)
              </text>
              {valid.map((row) => {
                const cx = 75 + ((row.returnPct! - lo) / (hi - lo)) * 365;
                const cy = 355 - (row.weightPct / weightMax) * 300;
                const radius = Math.max(
                  5,
                  Math.sqrt(
                    row.currentValue /
                      Math.max(1, ...holdings.map((item) => item.currentValue)),
                  ) * 21,
                );
                const action = tradeActions?.get(row.symbol);
                const outlined = emphasized.includes(row.symbol);
                const outlineColor =
                  action === "SELL"
                    ? "#fb7185"
                    : action === "BUY" || action === "BUY + SELL"
                      ? "#34d399"
                      : "var(--ink)";
                return (
                  <g
                    key={row.symbol}
                    tabIndex={0}
                    role="button"
                    aria-label={details(row)}
                    onFocus={() => setActive(row.symbol)}
                    onPointerEnter={() => setActive(row.symbol)}
                    onClick={() => setActive(row.symbol)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActive(row.symbol);
                      }
                    }}
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={radius}
                      data-return-label={pct(row.returnPct)}
                      fill={colors.get(row.symbol)}
                      fillOpacity={
                        emphasized.length && !emphasized.includes(row.symbol)
                          ? 0.25
                          : 0.85
                      }
                      stroke={outlined ? outlineColor : "transparent"}
                      strokeWidth="2"
                    />
                    {outlined && action === "BUY + SELL" && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={radius}
                        fill="none"
                        stroke="#fb7185"
                        strokeWidth="2"
                        pathLength="100"
                        strokeDasharray="50 50"
                        transform={`rotate(-90 ${cx} ${cy})`}
                        pointerEvents="none"
                      />
                    )}
                    {emphasized.includes(row.symbol) && (
                      <text
                        x={cx}
                        y={cy}
                        textAnchor="middle"
                        dominantBaseline="central"
                        pointerEvents="none"
                        style={{
                          fill: `color-mix(in srgb, ${colors.get(row.symbol) ?? "#60a5fa"} 18%, #101010)`,
                          fontSize: Math.min(11, radius * 0.48),
                          fontWeight: 700,
                        }}
                      >
                        {pct(row.returnPct)}
                      </text>
                    )}
                    <title>{details(row)}</title>
                  </g>
                );
              })}
            </svg>
            {!valid.length && <p>No defined returns to plot.</p>}
            {valid.length < holdings.length && (
              <p className="portfolio-chart-note">
                Stocks with undefined returns are excluded from this chart.
              </p>
            )}
          </section>
        </div>
        <output className="position-chart-details" aria-live="polite">
          {selected
            ? details(selected)
            : "Hover or tap a stock in either chart to inspect all its figures."}
        </output>
      </div>
    </>
  );
}

export function PositionViewControls({
  view,
  setView,
  note,
}: {
  view: string;
  setView: (view: string) => void;
  note: string;
}) {
  const noteInfoId = useId();
  return (
    <>
      <div className="position-view-actions">
        <div role="group" aria-label="Position analysis view">
          {["chart", "table"].map((mode) => (
            <button
              type="button"
              key={mode}
              aria-pressed={view === mode}
              onClick={() => setView(mode)}
            >
              {mode === "chart" ? "Chart" : "Table"}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="backtest-info-button"
          popoverTarget={noteInfoId}
          aria-haspopup="dialog"
          aria-label="Portfolio analysis information"
        >
          <Info size={17} />
        </button>
      </div>
      <div
        id={noteInfoId}
        popover="auto"
        role="dialog"
        aria-label="Portfolio analysis information"
        className="chart-info-popup"
      >
        <strong>Portfolio analysis information</strong>
        <p>{note}</p>
      </div>
    </>
  );
}
