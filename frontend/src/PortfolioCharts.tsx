import "./HistoricalEvents.css";
import { useContext, useState } from "react";
import { StockDirectoryContext } from "./stockDirectoryContext";
import "./PortfolioCharts.css";
import { useRevealChartRow } from "./useRevealChartRow";
export type ChartPosition = {
  symbol: string;
  company: string;
  currentValue: number;
  profitLoss: number;
  returnPct: number | null;
  sector?: string;
};
type Slice = { name: string; value: number; description: string };
const colors = [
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
const money = (v: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    v,
  );
import type { TradeActions } from "./tradeActions";
type LinkedSelection = {
  tradeActions?: TradeActions;
  highlighted?: string[];
  active?: string | null;
  onSelect?: (name: string) => void;
};
function Donut({
  title,
  items,
  active: linkedActive,
  onSelect,
  onPointerLeave,
  tradeActions,
  highlighted = [],
}: {
  title: string;
  items: Slice[];
  onPointerLeave?: () => void;
} & LinkedSelection) {
  const [localActive, setLocalActive] = useState<string | null>(null);
  const active = linkedActive === undefined ? localActive : linkedActive;
  const legendRef = useRevealChartRow(active);
  const emphasized = active ? [active] : highlighted;
  const setActive = (name: string) => {
    setLocalActive(name);
    onSelect?.(name);
  };
  const valid = items
    .filter(
      (row) =>
        Number.isFinite(row.value) &&
        (row.value > 0 ||
          (row.value === 0 &&
            (highlighted.includes(row.name) || tradeActions?.has(row.name)))),
    )
    .sort((a, b) => b.value - a.value);
  const total = valid.reduce((sum, row) => sum + row.value, 0);
  const slices = valid.map((row, i) => ({
    ...row,
    color: colors[i % colors.length],
    offset:
      (valid.slice(0, i).reduce((sum, item) => sum + item.value, 0) /
        (total || 1)) *
      100,
    weight: (row.value / (total || 1)) * 100,
  }));
  const selected = slices.find(
    (row) =>
      row.name ===
      (active || (highlighted.length === 1 ? highlighted[0] : null)),
  );
  return (
    <section className="portfolio-chart-card" onPointerLeave={onPointerLeave}>
      <h3>{title}</h3>
      {slices.length > 0 ? (
        <>
          <svg
            className="portfolio-donut"
            data-total-value={total}
            viewBox="0 0 240 210"
            role="img"
            aria-label={`${title}: ${slices.map((row) => `${row.name} ${row.weight.toFixed(2)}%`).join(", ")}`}
          >
            {slices.map((row) => (
              <circle
                key={row.name}
                cx="120"
                cy="100"
                r="72"
                fill="none"
                stroke={row.color}
                opacity={
                  emphasized.length && !emphasized.includes(row.name) ? 0.25 : 1
                }
                strokeWidth={emphasized.includes(row.name) ? 29 : 24}
                pathLength="100"
                strokeDasharray={`${row.weight} ${100 - row.weight}`}
                strokeDashoffset={-row.offset}
                transform="rotate(-90 120 100)"
                onPointerEnter={() => setActive(row.name)}
                onClick={() => setActive(row.name)}
              >
                <title>
                  {row.description}: {money(row.value)} ·{" "}
                  {row.weight.toFixed(2)}%
                </title>
              </circle>
            ))}
            <text x="120" y="96" textAnchor="middle" className="donut-total">
              {selected ? `${selected.weight.toFixed(2)}%` : money(total)}
            </text>
            <text x="120" y="118" textAnchor="middle">
              {selected && selected.name.length > 16 ? (
                <>
                  <tspan x="120" dy="0">
                    {selected.name
                      .split(" ")
                      .slice(0, Math.ceil(selected.name.split(" ").length / 2))
                      .join(" ")}
                  </tspan>
                  <tspan x="120" dy="15">
                    {selected.name
                      .split(" ")
                      .slice(Math.ceil(selected.name.split(" ").length / 2))
                      .join(" ")}
                  </tspan>
                </>
              ) : selected ? (
                selected.name
              ) : (
                "Stock value"
              )}
            </text>
          </svg>
          <div className="portfolio-chart-legend" ref={legendRef}>
            {[...slices]
              .sort(
                (a, b) =>
                  Number(highlighted.includes(b.name)) -
                  Number(highlighted.includes(a.name)),
              )
              .map((row) => (
                <button
                  type="button"
                  key={row.name}
                  aria-pressed={emphasized.includes(row.name)}
                  data-trade-action={tradeActions?.get(row.name)}
                  data-reveal-chart-row={row.name === active}
                  onFocus={() => setActive(row.name)}
                  onMouseEnter={() => setActive(row.name)}
                  onClick={() => setActive(row.name)}
                >
                  <i style={{ background: row.color }} />
                  <span>{row.description}</span>
                  <strong>{row.weight.toFixed(2)}%</strong>
                </button>
              ))}
          </div>
        </>
      ) : (
        <p>No stock value available to chart.</p>
      )}
    </section>
  );
}
export function PortfolioAllocation({
  holdings,
  title = "Portfolio allocation",
  active,
  onSelect,
  highlighted,
  tradeActions,
}: { holdings: ChartPosition[]; title?: string } & LinkedSelection) {
  return (
    <Donut
      title={title}
      tradeActions={tradeActions}
      highlighted={highlighted}
      active={active}
      onSelect={onSelect}
      items={holdings.map((row) => ({
        name: row.symbol,
        description: `${row.symbol} · ${row.company}`,
        value: row.currentValue,
      }))}
    />
  );
}
export default function PortfolioCharts({
  holdings,
  active: selectedStock,
  onSelect,
  tradeActions,
  highlighted: defaultHighlights = [],
}: { holdings: ChartPosition[] } & LinkedSelection) {
  const directory = useContext(StockDirectoryContext);
  const [localStock, setLocalStock] = useState<string | null>(null);
  const activeStock = selectedStock === undefined ? localStock : selectedStock;
  const setActiveStock = (symbol: string | null) => {
    setLocalStock(symbol);
    onSelect?.(symbol ?? "");
  };
  const [sectorSelection, setSectorSelection] = useState<string | null>(null);
  const stock = holdings.find((row) => row.symbol === activeStock);
  const activeSector = stock
    ? stock.sector || directory[stock.symbol]?.sector || "Sector unavailable"
    : sectorSelection;
  const highlighted =
    !activeStock && sectorSelection
      ? holdings
          .filter(
            (row) =>
              (row.sector ||
                directory[row.symbol]?.sector ||
                "Sector unavailable") === sectorSelection,
          )
          .map((row) => row.symbol)
      : defaultHighlights;
  const sectors = new Map<string, number>();
  holdings.forEach((row) => {
    const sector =
      row.sector || directory[row.symbol]?.sector || "Sector unavailable";
    sectors.set(sector, (sectors.get(sector) ?? 0) + row.currentValue);
  });
  return (
    <div className="portfolio-chart-grid">
      <PortfolioAllocation
        tradeActions={tradeActions}
        holdings={holdings}
        highlighted={highlighted}
        active={activeStock}
        onSelect={setActiveStock}
      />
      <Donut
        title="Sector allocation"
        highlighted={
          !activeStock
            ? Array.from(
                new Set(
                  defaultHighlights
                    .map((symbol) =>
                      holdings.find((row) => row.symbol === symbol),
                    )
                    .filter((row) => row != null)
                    .map(
                      (row) =>
                        row.sector ||
                        directory[row.symbol]?.sector ||
                        "Sector unavailable",
                    ),
                ),
              )
            : []
        }
        active={activeSector}
        onPointerLeave={() => setSectorSelection(null)}
        onSelect={(name) => {
          setActiveStock(null);
          setSectorSelection(name);
        }}
        items={[...sectors].map(([name, value]) => ({
          name,
          description: name,
          value,
        }))}
      />
    </div>
  );
}
