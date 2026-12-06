import { useId, useState } from "react";
import { Info } from "lucide-react";
export type HoldingHistory = {
  symbol: string;
  company: string;
  purchaseDate: string;
  partial: boolean;
  points: { date: string; close: number }[];
};
const colors = [
  "#60a5fa",
  "#34d399",
  "#fbbf24",
  "#c084fc",
  "#fb7185",
  "#22d3ee",
  "#fb923c",
  "#a3e635",
];
const money = (v: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    v,
  );
function purchaseMarkers(
  series: HoldingHistory[],
  x: (date: string) => number,
) {
  const lanes: number[] = [];
  return [...series]
    .sort((a, b) => a.purchaseDate.localeCompare(b.purchaseDate))
    .map((row) => {
      const labelX = Math.max(105, Math.min(685, x(row.purchaseDate)));
      let lane = lanes.findIndex((end) => labelX - 48 > end + 8);
      if (lane < 0) lane = lanes.length;
      lanes[lane] = labelX + 48;
      return {
        ...row,
        labelX,
        lane,
        color: colors[series.indexOf(row) % colors.length],
      };
    });
}
export default function PortfolioPriceHistory({
  series,
  missing,
}: {
  series: HoldingHistory[];
  missing: string[];
}) {
  const [mode, setMode] = useState("price"),
    [hover, setHover] = useState<string | null>(null);
  const [hoveredStock, setHoveredStock] = useState<HoldingHistory | null>(null);
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
  const selectedStock = series.find((row) => row.symbol === selectedSymbol);
  const inspectedStock = selectedStock ?? hoveredStock;
  const highlightedSymbol = inspectedStock?.symbol;
  const toggleStock = (symbol: string) => {
    setSelectedSymbol((current) => (current === symbol ? null : symbol));
    setHover(null);
    setHoveredStock(null);
  };
  const info = useId();
  const points = series.flatMap((row) => row.points),
    dates = [...new Set(points.map((row) => row.date))].sort();
  if (!dates.length)
    return (
      <section className="portfolio-chart-card">
        <h3>Stock prices since purchase</h3>
        <p>
          No dated price history is available. Enter purchase dates and analyze
          again.
        </p>
        {missing.length > 0 && (
          <p className="portfolio-help">{missing.join(" · ")}</p>
        )}
      </section>
    );
  const value = (price: number, base: number) =>
    mode === "price" ? price : (price / base) * 100;
  const values = series.flatMap((row) =>
    row.points.map((point) => value(point.close, row.points[0].close)),
  );
  const low = Math.min(...values),
    high = Math.max(...values);
  const sessionIndex = new Map(dates.map((date, index) => [date, index]));
  const x = (date: string) => {
    const index =
      sessionIndex.get(date) ?? dates.findIndex((session) => session >= date);
    return 60 + (Math.max(0, index) / Math.max(1, dates.length - 1)) * 505;
  };
  const markers = purchaseMarkers(series, x);
  const chartHeight = 370;
  const y = (v: number) => 300 - ((v - low) / (high - low || 1)) * 260;
  const endpoints = series
    .map((row, index) => {
      const point = row.points[row.points.length - 1];
      return {
        row,
        color: colors[index % colors.length],
        y: y(value(point.close, row.points[0].close)),
      };
    })
    .sort((a, b) => a.y - b.y);
  const labelGap = Math.min(14, 284 / Math.max(1, endpoints.length - 1));
  const labelPositions: number[] = [];
  endpoints.forEach((point, index) => {
    const minimum = index === 0 ? 28 : labelPositions[index - 1] + labelGap;
    const maximum = 312 - (endpoints.length - 1 - index) * labelGap;
    labelPositions.push(Math.min(maximum, Math.max(minimum, point.y)));
  });
  const hoveredPoint =
    inspectedStock && hover
      ? inspectedStock.points.reduce((nearest, point) =>
          Math.abs(x(point.date) - x(hover)) <
          Math.abs(x(nearest.date) - x(hover))
            ? point
            : nearest,
        )
      : null;
  const priceX = hoveredPoint ? x(hoveredPoint.date) : 0;
  const showAxisDate = (axisX: number) =>
    !hoveredPoint || Math.abs(axisX - priceX) >= 20;
  const priceY =
    hoveredPoint && inspectedStock
      ? y(value(hoveredPoint.close, inspectedStock.points[0].close))
      : 0;
  return (
    <section className="portfolio-chart-card portfolio-price-history">
      <div className="backtest-status-heading">
        <h3>Stock prices since purchase</h3>
        <div className="price-history-header-actions">
          <button
            className="backtest-info-button"
            type="button"
            popoverTarget={info}
            aria-label="Price history information"
          >
            <Info size={17} />
          </button>
          <div className="position-view-actions">
            <div role="group" aria-label="Price history scale">
              {["price", "indexed"].map((choice) => (
                <button
                  key={choice}
                  type="button"
                  aria-pressed={mode === choice}
                  onClick={() => setMode(choice)}
                >
                  {choice === "price" ? "Price ($)" : "Start at 100"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div
        id={info}
        popover="auto"
        role="dialog"
        aria-label="Price history information"
        className="chart-info-popup"
      >
        <strong>Stock prices since purchase</strong>
        <p>
          Saved daily closes from each stock’s purchase date to the common saved
          closing date. This is a daily price chart, not an intraday execution
          history. Multiple lots start at the earliest entered purchase date.
          Indexed view starts each stock at 100 on its first plotted close; it
          is not your portfolio return. Prices exclude dividends and transaction
          costs. Select a purchase-date marker or a stock label to inspect one
          stock. Move your cursor outside the chart or select the marker again
          to show all stocks.
        </p>
      </div>

      <svg
        viewBox={`0 0 760 ${chartHeight}`}
        role="group"
        aria-label="Daily stock prices from each purchase date"
        onPointerMove={(event) => {
          const matrix = event.currentTarget.getScreenCTM();
          if (!matrix) return;
          const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(
            matrix.inverse(),
          );
          if (p.y >= 300) {
            setHover(null);
            return;
          }
          setHover(
            dates.reduce(
              (best, date) =>
                Math.abs(x(date) - p.x) < Math.abs(x(best) - p.x) ? date : best,
              dates[0],
            ),
          );
        }}
        onPointerLeave={() => {
          setHover(null);
          setHoveredStock(null);
          setSelectedSymbol(null);
        }}
      >
        {[0, 0.5, 1].map((t) => (
          <g key={t}>
            <line
              x1="60"
              x2="565"
              y1={300 - t * 260}
              y2={300 - t * 260}
              stroke="var(--line)"
            />
            <text x="52" y={304 - t * 260} textAnchor="end">
              {mode === "price"
                ? money(low + t * (high - low))
                : (low + t * (high - low)).toFixed(1)}
            </text>
          </g>
        ))}
        {series.map((row, i) => {
          const canInspect =
            !selectedStock || selectedStock.symbol === row.symbol;
          const coordinates = row.points
            .map(
              (point) =>
                `${x(point.date)},${y(value(point.close, row.points[0].close))}`,
            )
            .join(" ");
          return (
            <g key={row.symbol}>
              <polyline
                points={coordinates}
                fill="none"
                stroke={colors[i % colors.length]}
                strokeWidth={highlightedSymbol === row.symbol ? 3 : 1.8}
                opacity={
                  highlightedSymbol && highlightedSymbol !== row.symbol
                    ? 0.2
                    : 1
                }
                pointerEvents="none"
              />
              <polyline
                points={coordinates}
                fill="none"
                stroke="transparent"
                strokeWidth="12"
                pointerEvents={canInspect ? "stroke" : "none"}
                onPointerEnter={() => setHoveredStock(row)}
                onPointerLeave={() => setHoveredStock(null)}
              />
            </g>
          );
        })}
        {hoveredPoint && (
          <g pointerEvents="none">
            <circle cx={priceX} cy={priceY} r="3.5" fill="var(--ink)" />
            <text
              x={priceX + (priceX > 450 ? -8 : 8)}
              y={priceY - 9}
              textAnchor={priceX > 450 ? "end" : "start"}
              style={{
                fill: "var(--ink)",
                stroke: "var(--surface-soft)",
                strokeWidth: 4,
                paintOrder: "stroke",
                fontWeight: 600,
              }}
            >
              {money(hoveredPoint.close)}
            </text>
          </g>
        )}
        {showAxisDate(565) && (
          <text
            x="565"
            y="318"
            textAnchor="end"
            transform="rotate(-45 565 318)"
            style={{ fontSize: 9 }}
          >
            <title>{dates[dates.length - 1]}</title>
            {new Date(`${dates[dates.length - 1]}T12:00:00`).toLocaleDateString(
              "en-US",
              { month: "short", day: "numeric", year: "2-digit" },
            )}
          </text>
        )}
        {markers.map((row) => (
          <g
            key={row.symbol}
            role="button"
            tabIndex={0}
            aria-label={row.symbol + " purchase date " + row.purchaseDate}
            aria-pressed={selectedStock?.symbol === row.symbol}
            style={{ cursor: "pointer" }}
            onClick={() => toggleStock(row.symbol)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleStock(row.symbol);
              }
            }}
            opacity={
              highlightedSymbol && highlightedSymbol !== row.symbol ? 0.3 : 1
            }
          >
            <line
              x1={x(row.purchaseDate)}
              x2={x(row.purchaseDate)}
              y1={y(value(row.points[0].close, row.points[0].close))}
              y2="300"
              stroke={row.color}
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
            <circle
              cx={x(row.purchaseDate)}
              cy="300"
              r="7"
              fill="transparent"
            />
            {showAxisDate(x(row.purchaseDate)) && (
              <text
                x={x(row.purchaseDate)}
                y={318}
                textAnchor="end"
                transform={`rotate(-45 ${x(row.purchaseDate)} 318)`}
                style={{ fill: row.color, fontSize: 9 }}
              >
                <title>{row.purchaseDate}</title>
                {new Date(`${row.purchaseDate}T12:00:00`).toLocaleDateString(
                  "en-US",
                  { month: "short", day: "numeric", year: "2-digit" },
                )}
              </text>
            )}
          </g>
        ))}

        {hoveredPoint && (
          <g pointerEvents="none">
            <line
              x1={priceX}
              x2={priceX}
              y1="40"
              y2="300"
              stroke="var(--muted)"
              strokeDasharray="3 4"
            />
            <text
              x={priceX}
              y="318"
              textAnchor="end"
              transform={`rotate(-45 ${priceX} 318)`}
              style={{
                fill: "var(--ink)",
                fontSize: 9,
                stroke: "var(--surface-soft)",
                strokeWidth: 4,
                paintOrder: "stroke",
              }}
            >
              {new Date(`${hoveredPoint.date}T12:00:00`).toLocaleDateString(
                "en-US",
                { month: "short", day: "numeric", year: "2-digit" },
              )}
            </text>
          </g>
        )}
        {endpoints.map(({ row, color }, index) => {
          const label = row.symbol + " · " + row.company;
          const labelY = labelPositions[index];
          return (
            <g
              key={row.symbol}
              role="button"
              tabIndex={0}
              aria-label={label}
              aria-pressed={selectedStock?.symbol === row.symbol}
              style={{ cursor: "pointer" }}
              onClick={() => toggleStock(row.symbol)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  toggleStock(row.symbol);
                }
              }}
              opacity={
                highlightedSymbol && highlightedSymbol !== row.symbol ? 0.45 : 1
              }
            >
              <text
                x="582"
                y={labelY}
                dominantBaseline="central"
                style={{ fill: color, fontSize: Math.min(10, labelGap * 0.85) }}
                textLength={label.length > 34 ? 172 : undefined}
                lengthAdjust="spacingAndGlyphs"
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>

      {series.some((row) => row.partial) && (
        <p className="portfolio-help">
          Some lines start at the first available saved close after purchase; no
          earlier prices are invented.
        </p>
      )}
      {missing.length > 0 && (
        <details>
          <summary>Stocks without history ({missing.length})</summary>
          <p>{missing.join(" · ")}</p>
        </details>
      )}
    </section>
  );
}
