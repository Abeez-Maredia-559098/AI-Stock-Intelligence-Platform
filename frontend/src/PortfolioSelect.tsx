import {
  Children,
  isValidElement,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { SelectHTMLAttributes, ReactElement, ChangeEvent } from "react";
import { createPortal } from "react-dom";
import { ChevronDown } from "lucide-react";
type OptionProps = {
  value?: string;
  disabled?: boolean;
  children?: React.ReactNode;
};
export default function PortfolioSelect({
  children,
  value,
  onChange,
  disabled,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId(),
    anchor = useRef<HTMLButtonElement>(null),
    menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false),
    [cursor, setCursor] = useState(0);
  const [box, setBox] = useState({
    left: 0,
    top: 0,
    width: 200,
    fontSize: "15px",
    fontFamily: "inherit",
    height: 250,
  });
  const options = Children.toArray(children)
    .filter(isValidElement)
    .map((child) => (child as ReactElement<OptionProps>).props);
  const text = (node: React.ReactNode): string =>
    Children.toArray(node)
      .map((item) =>
        typeof item === "string" || typeof item === "number"
          ? String(item)
          : isValidElement(item)
            ? text(
                (item as ReactElement<{ children?: React.ReactNode }>).props
                  .children,
              )
            : "",
      )
      .join("");
  const current = options.find(
    (option) => String(option.value ?? text(option.children)) === String(value),
  );
  const choose = (i: number) => {
    const option = options[i];
    if (!option || option.disabled) return;
    const v = String(option.value ?? text(option.children));
    onChange?.({
      target: { value: v },
      currentTarget: { value: v },
    } as ChangeEvent<HTMLSelectElement>);
    setOpen(false);
    anchor.current?.focus();
  };
  useLayoutEffect(() => {
    if (!open) return;
    const align = () => {
      const field = anchor.current;
      if (!field) return;
      const rect = field.getBoundingClientRect(),
        style = getComputedStyle(field),
        below = window.innerHeight - rect.bottom - 12,
        above = rect.top - 12,
        optionHeight = Math.max(40, parseFloat(style.fontSize) * 1.5 + 18),
        desired = Math.min(280, options.length * optionHeight + 12),
        opensBelow = below >= desired || below >= above,
        height = Math.max(40, Math.min(desired, opensBelow ? below : above));
      setBox({
        left: Math.max(
          8,
          Math.min(rect.left, window.innerWidth - rect.width - 8),
        ),
        top: opensBelow ? rect.bottom + 5 : Math.max(8, rect.top - height - 5),
        width: rect.width,
        fontSize: style.fontSize,
        fontFamily: style.fontFamily,
        height,
      });
    };
    const outside = (e: PointerEvent) => {
      if (
        !anchor.current?.contains(e.target as Node) &&
        !menu.current?.contains(e.target as Node)
      )
        setOpen(false);
    };
    align();
    window.addEventListener("scroll", align, true);
    window.addEventListener("resize", align);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("scroll", align, true);
      window.removeEventListener("resize", align);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open, options.length]);
  const key = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpen(false);
      anchor.current?.focus();
      return;
    }
    if (e.key === "Tab") {
      setOpen(false);
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      setCursor((i) =>
        Math.max(
          0,
          Math.min(options.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)),
        ),
      );
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      choose(cursor);
    }
  };
  return (
    <>
      <button
        ref={anchor}
        type="button"
        className="portfolio-select"
        disabled={disabled}
        id={props.id}
        aria-label={props["aria-label"]}
        aria-describedby={props["aria-describedby"]}
        role="combobox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-activedescendant={open ? `${id}-${cursor}` : undefined}
        onKeyDown={key}
        onBlur={(e) => {
          if (!menu.current?.contains(e.relatedTarget)) setOpen(false);
        }}
        onClick={() => {
          setCursor(Math.max(0, options.indexOf(current!)));
          setOpen(!open);
        }}
      >
        <span>{current?.children ?? "Select"}</span>
        <ChevronDown size={17} />
      </button>
      {open &&
        createPortal(
          <div
            ref={menu}
            id={id}
            role="listbox"
            className="portfolio-select-menu"
            style={{
              left: box.left,
              top: box.top,
              width: box.width,
              height: box.height,
              maxHeight: box.height,
              fontSize: box.fontSize,
              fontFamily: box.fontFamily,
            }}
            onPointerDown={(e) => e.preventDefault()}
          >
            {options.map((option, i) => (
              <div
                key={i}
                id={`${id}-${i}`}
                role="option"
                aria-disabled={option.disabled || undefined}
                aria-selected={i === cursor}
                onPointerMove={() => setCursor(i)}
                onClick={() => choose(i)}
              >
                {option.children}
              </div>
            ))}
          </div>,
          document.body,
        )}
    </>
  );
}
