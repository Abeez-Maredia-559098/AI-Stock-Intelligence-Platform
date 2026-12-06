import PortfolioSelect from "./PortfolioSelect";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
export default function PortfolioDateTime({
  value,
  onChange,
  disabled,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
  label: string;
}) {
  const [open, setOpen] = useState(false),
    [month, setMonth] = useState(
      () => new Date(value ? value.slice(0, 10) + "T12:00:00" : Date.now()),
    );
  const [box, setBox] = useState({ left: 0, top: 0, width: 320 });
  const field = useRef<HTMLButtonElement>(null),
    popup = useRef<HTMLDivElement>(null),
    id = useId();
  const pad = (v: number) => String(v).padStart(2, "0");
  const date = value.slice(0, 10),
    time = value.slice(11) || "09:30";
  const setDate = (day: number) =>
    onChange(
      `${month.getFullYear()}-${pad(month.getMonth() + 1)}-${pad(day)}T${time}`,
    );
  useEffect(() => {
    if (!open) return;
    const align = () => {
      const b = field.current?.getBoundingClientRect();
      if (!b) return;
      const width = Math.min(Math.max(b.width, 280), window.innerWidth - 16),
        height = 360;
      setBox({
        left: Math.max(8, Math.min(b.left, window.innerWidth - width - 8)),
        top:
          window.innerHeight - b.bottom > height
            ? b.bottom + 5
            : Math.max(8, b.top - height - 5),
        width,
      });
    };
    const close = (event: PointerEvent) => {
      if (
        event.target instanceof Element &&
        event.target.closest(".portfolio-select-menu")
      )
        return;
      if (
        !field.current?.contains(event.target as Node) &&
        !popup.current?.contains(event.target as Node)
      )
        setOpen(false);
    };
    align();
    document.addEventListener("pointerdown", close);
    window.addEventListener("scroll", align, true);
    window.addEventListener("resize", align);
    return () => {
      document.removeEventListener("pointerdown", close);
      window.removeEventListener("scroll", align, true);
      window.removeEventListener("resize", align);
    };
  }, [open]);
  const count = new Date(
      month.getFullYear(),
      month.getMonth() + 1,
      0,
    ).getDate(),
    offset = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  return (
    <>
      <button
        ref={field}
        type="button"
        className="portfolio-date-field"
        disabled={disabled}
        aria-label={label}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => {
          if (value) setMonth(new Date(value.slice(0, 10) + "T12:00:00"));
          setOpen(!open);
        }}
      >
        {value ? (
          `${value.slice(8, 10)}-${value.slice(5, 7)}-${value.slice(0, 4)} ${time}`
        ) : (
          <span>Choose date and time</span>
        )}
        <CalendarDays size={17} />
      </button>
      {open &&
        createPortal(
          <div
            ref={popup}
            id={id}
            role="dialog"
            aria-label="Purchase date and time in New York"
            className="portfolio-date-popup"
            style={box}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setOpen(false);
                field.current?.focus();
              }
            }}
          >
            <div className="portfolio-calendar-header">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() =>
                  setMonth(
                    new Date(month.getFullYear(), month.getMonth() - 1, 1),
                  )
                }
              >
                <ChevronLeft size={18} />
              </button>
              <strong>
                {month.toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </strong>
              <button
                type="button"
                aria-label="Next month"
                onClick={() =>
                  setMonth(
                    new Date(month.getFullYear(), month.getMonth() + 1, 1),
                  )
                }
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <div className="portfolio-calendar-grid">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                <small key={day}>{day}</small>
              ))}
              {Array.from({ length: offset }, (_, i) => (
                <span key={`blank-${i}`} />
              ))}
              {Array.from({ length: count }, (_, i) => {
                const day = i + 1;
                return (
                  <button
                    key={day}
                    type="button"
                    aria-pressed={
                      date ===
                      `${month.getFullYear()}-${pad(month.getMonth() + 1)}-${pad(day)}`
                    }
                    onClick={() => setDate(day)}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
            <div className="portfolio-picker-time">
              <span>Time · New York</span>
              <label>
                Hour
                <PortfolioSelect
                  aria-label="Purchase hour"
                  value={time.slice(0, 2)}
                  onChange={(e) => {
                    if (date)
                      onChange(`${date}T${e.target.value}:${time.slice(3)}`);
                  }}
                >
                  {Array.from({ length: 24 }, (_, i) => (
                    <option key={i}>{pad(i)}</option>
                  ))}
                </PortfolioSelect>
              </label>
              <label>
                Minute
                <PortfolioSelect
                  aria-label="Purchase minute"
                  value={time.slice(3)}
                  onChange={(e) => {
                    if (date)
                      onChange(`${date}T${time.slice(0, 2)}:${e.target.value}`);
                  }}
                >
                  {Array.from({ length: 60 }, (_, i) => (
                    <option key={i}>{pad(i)}</option>
                  ))}
                </PortfolioSelect>
              </label>
            </div>
            <div className="portfolio-picker-footer">
              <button type="button" onClick={() => onChange("")}>
                Clear
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  field.current?.focus();
                }}
              >
                Done
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
