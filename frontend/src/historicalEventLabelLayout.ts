export type IncidentLabel = {
  position: number;
  lines: string[];
  anchor?: "start" | "end" | "middle";
  boundaryY?: number;
  angle?: number;
};
type Point = { x: number; y: number };
// Include padding around all lines and use the same rotation as the rendered label.
export function incidentLabelBounds(
  label: IncidentLabel & { labelY: number },
): Point[] {
  const width = Math.max(...label.lines.map((line) => line.length * 7 + 10), 0);
  const left =
      label.anchor === "middle"
        ? -width / 2 - 4
        : label.anchor === "start"
          ? -4
          : -width - 4,
    right =
      label.anchor === "middle"
        ? width / 2 + 4
        : label.anchor === "start"
          ? width + 4
          : 4,
    top = -(label.lines.length - 1) * 14 - 13,
    bottom = 4;
  const angle = ((label.angle ?? -45) * Math.PI) / 180,
    cos = Math.cos(angle),
    sin = Math.sin(angle);
  return [
    [left, top],
    [right, top],
    [right, bottom],
    [left, bottom],
  ].map(([x, y]) => ({
    x: label.position + x * cos - y * sin,
    y: label.labelY + x * sin + y * cos,
  }));
}
export function incidentLabelsOverlap(a: Point[], b: Point[]): boolean {
  for (const polygon of [a, b])
    for (let i = 0; i < polygon.length; i++) {
      const p = polygon[i],
        q = polygon[(i + 1) % polygon.length];
      const axis = { x: -(q.y - p.y), y: q.x - p.x };
      const pa = a.map((v) => v.x * axis.x + v.y * axis.y),
        pb = b.map((v) => v.x * axis.x + v.y * axis.y);
      if (
        Math.max(...pa) <= Math.min(...pb) ||
        Math.max(...pb) <= Math.min(...pa)
      )
        return false;
    }
  return true;
}
export function layoutIncidentLabels<T extends IncidentLabel>(
  labels: T[],
  plotTop = 25,
) {
  const placed: Array<T & { labelY: number; bounds: Point[] }> = [];
  for (const label of labels) {
    const zero = incidentLabelBounds({ ...label, labelY: 0 });
    const gap = label.anchor === "end" || !label.anchor ? 10 : 4;
    let labelY =
      (label.boundaryY ?? plotTop) - gap - Math.max(...zero.map((p) => p.y));
    let bounds = incidentLabelBounds({ ...label, labelY });
    while (
      placed.some((other) => incidentLabelsOverlap(bounds, other.bounds))
    ) {
      labelY -= 4;
      bounds = incidentLabelBounds({ ...label, labelY });
    }
    placed.push({ ...label, labelY, bounds });
  }
  return placed;
}

export function layoutIncidentBraces<T extends { left: number; right: number }>(
  ranges: T[],
  spacing = 10,
) {
  const levels = new Map<number, number>();
  const ordered = ranges
    .map((range, index) => ({ range, index }))
    .filter(({ range }) => range.right > range.left)
    .sort(
      (a, b) => b.range.right - b.range.left - (a.range.right - a.range.left),
    );
  const placed: Array<{ left: number; right: number; level: number }> = [];
  for (const { range, index } of ordered) {
    const overlapping = placed.filter(
      (other) => range.left <= other.right && range.right >= other.left,
    );
    const level = overlapping.length
      ? Math.max(...overlapping.map((other) => other.level)) + 1
      : 0;
    levels.set(index, level);
    placed.push({ ...range, level });
  }
  return ranges.map((range, index) => ({
    ...range,
    braceLift: (levels.get(index) ?? 0) * spacing,
  }));
}

// Move only the requested label and labels directly blocking its preferred position.
export function adjustIncidentLabelLocally<
  T extends IncidentLabel & { labelY: number; bounds: Point[] },
>(labels: T[], index: number, plotTop = 25): T[] {
  const target = labels[index];
  if (!target) return labels;
  const zero = incidentLabelBounds({ ...target, labelY: 0 });
  const gap = target.anchor === "end" || !target.anchor ? 10 : 4;
  const labelY =
    (target.boundaryY ?? plotTop) - gap - Math.max(...zero.map((p) => p.y));
  const moved = {
    ...target,
    labelY,
    bounds: incidentLabelBounds({ ...target, labelY }),
  };
  const neighbours = labels
    .map((label, i) =>
      i !== index && incidentLabelsOverlap(label.bounds, moved.bounds) ? i : -1,
    )
    .filter((i) => i >= 0);
  const result = [...labels];
  result[index] = moved;
  const fixed = labels
    .filter((_, i) => i !== index && !neighbours.includes(i))
    .concat(moved);
  for (const i of neighbours) {
    let neighbour = { ...labels[i] };
    while (
      fixed.some((other) =>
        incidentLabelsOverlap(neighbour.bounds, other.bounds),
      )
    ) {
      neighbour = { ...neighbour, labelY: neighbour.labelY - 4 };
      neighbour.bounds = incidentLabelBounds(neighbour);
    }
    result[i] = neighbour;
    fixed.push(neighbour);
  }
  return result;
}

// New announcements must make room around existing labels, never move them.
export function placeAdditionalIncidentLabels<
  T extends IncidentLabel & { labelY: number; bounds: Point[] },
>(fixed: T[], extra: T[]): T[] {
  const placed: T[] = [];
  for (const original of extra) {
    let label = {
      ...original,
      bounds: original.bounds.map((point) => ({ ...point })),
    };
    while (
      [...fixed, ...placed].some((other) =>
        incidentLabelsOverlap(label.bounds, other.bounds),
      )
    ) {
      label = { ...label, labelY: label.labelY - 4 };
      label.bounds = incidentLabelBounds(label);
    }
    placed.push(label);
  }
  return placed;
}

export const incidentBrace = (left: number, right: number, lift = 0) => {
  const middle = (left + right) / 2,
    bend = Math.min(8, (right - left) / 8);
  const base = 25 - lift,
    shoulder = 17 - lift,
    tip = 10 - lift;
  return `M ${left} 25 V ${base} C ${left + bend} ${base} ${left + bend} ${shoulder} ${left + 2 * bend} ${shoulder} H ${middle - bend} Q ${middle} ${shoulder} ${middle} ${tip} Q ${middle} ${shoulder} ${middle + bend} ${shoulder} H ${right - 2 * bend} C ${right - bend} ${shoulder} ${right - bend} ${base} ${right} ${base} V 25`;
};
