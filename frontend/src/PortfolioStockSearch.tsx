import { useContext, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { StockDirectoryContext } from "./stockDirectoryContext";
import { stockMatches } from "./stockSearch";
export default function PortfolioStockSearch({
  value,
  onChange,
  disabled,
  index,
}: {
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
  index: number;
}) {
  const directory = useContext(StockDirectoryContext),
    id = useId();
  const [open, setOpen] = useState(false),
    [cursor, setCursor] = useState(0);
  const [position, setPosition] = useState({ left: 0, top: 0, width: 300 });
  const fieldRef = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (!open) return;
    const align = () => {
      const box = fieldRef.current?.getBoundingClientRect();
      if (box)
        setPosition({ left: box.left, top: box.bottom + 5, width: box.width });
    };
    align();
    window.addEventListener("scroll", align, true);
    window.addEventListener("resize", align);
    return () => {
      window.removeEventListener("scroll", align, true);
      window.removeEventListener("resize", align);
    };
  }, [open]);
  const stocks = Object.values(directory);
  const matches = (value.trim() ? stockMatches(value, stocks) : stocks).slice(
    0,
    12,
  );
  const company = directory[value];
  const choose = (ticker: string) => {
    onChange(ticker);
    setOpen(false);
    setCursor(0);
  };
  return (
    <label>
      Stock
      <span
        ref={fieldRef}
        className="portfolio-symbol-field portfolio-stock-search"
      >
        <input
          role="combobox"
          aria-label={`Holding ${index + 1} stock search`}
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          aria-activedescendant={
            open && matches[cursor] ? `${id}-${cursor}` : undefined
          }
          autoComplete="off"
          disabled={disabled}
          value={value}
          placeholder="Search ticker or company"
          onFocus={(event) => {
            const box = (
              fieldRef.current ?? event.currentTarget
            ).getBoundingClientRect();
            setPosition({
              left: box.left,
              top: box.bottom + 5,
              width: box.width,
            });
            setOpen(true);
          }}
          onBlur={() => setOpen(false)}
          onChange={(event) => {
            onChange(event.target.value);
            setCursor(0);
            setOpen(true);
            const box = (
              fieldRef.current ?? event.currentTarget
            ).getBoundingClientRect();
            setPosition({
              left: box.left,
              top: box.bottom + 5,
              width: box.width,
            });
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setOpen(false);
              return;
            }
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              setOpen(true);
              setCursor((i) =>
                Math.max(
                  0,
                  Math.min(
                    matches.length - 1,
                    i + (event.key === "ArrowDown" ? 1 : -1),
                  ),
                ),
              );
            }
            if (event.key === "Enter" && open && matches[cursor]) {
              event.preventDefault();
              choose(matches[cursor].ticker);
            }
          }}
        />
        {!open && company && (
          <small>
            {company.name} · {company.sector || "Sector unavailable"}
          </small>
        )}
      </span>
      {open &&
        createPortal(
          <div
            className="portfolio-stock-options"
            id={id}
            role="listbox"
            aria-label="Matching stocks"
            style={{
              left: Math.max(8, position.left),
              top: position.top,
              maxHeight: Math.max(
                90,
                Math.min(250, window.innerHeight - position.top - 12),
              ),
              width: position.width,
            }}
            onPointerDown={(event) => event.preventDefault()}
          >
            {matches.map((stock, i) => (
              <div
                role="option"
                id={`${id}-${i}`}
                aria-selected={i === cursor}
                key={stock.ticker}
                onPointerMove={() => setCursor(i)}
                onClick={() => choose(stock.ticker)}
              >
                <strong>{stock.ticker}</strong>
                <span>
                  {stock.name} · {stock.sector || "Sector unavailable"}
                </span>
              </div>
            ))}
            {!matches.length && <p>No matching stocks found.</p>}
          </div>,
          document.body,
        )}
    </label>
  );
}
