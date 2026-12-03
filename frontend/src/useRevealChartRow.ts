import { useEffect, useRef } from "react";

export function useRevealChartRow(active: string | null) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const row = active && list?.querySelector('[data-reveal-chart-row="true"]');
    if (!list || !row) return;

    const top = list.getBoundingClientRect().top + list.clientTop;
    const bottom = top + list.clientHeight;
    const bounds = row.getBoundingClientRect();
    if (bounds.top < top) list.scrollTop += bounds.top - top;
    else if (bounds.bottom > bottom) list.scrollTop += bounds.bottom - bottom;
  }, [active]);

  return listRef;
}
