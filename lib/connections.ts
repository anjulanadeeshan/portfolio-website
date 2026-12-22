import type { Diagram, LinkKind } from "@/content/stack";

// Geometry of the architecture diagram on wide screens. Columns are percentages of the width and rows are pixels.
export const NODE_WIDTH = 20.8; // percent
export const NODE_HEIGHT = 44;
export const HEIGHT = 514;
const COLUMN = (100 - NODE_WIDTH) / 3;
const TOP = 30;
const ROW = 56;

export const left = (column: number) => column * COLUMN;
export const top = (row: number) => TOP + row * ROW;

type Box = { x: number; y: number; w: number; h: number };
export type DrawnLink = { id: string; from: string; to: string; kind: LinkKind; d: string; end: string; label?: { x: number; y: number; text: string } };

// A line with one rounded step in the middle, first along x (or along y when `upright`).
function step(x1: number, y1: number, x2: number, y2: number, upright: boolean) {
  const [a1, b1, a2, b2] = upright ? [y1, x1, y2, x2] : [x1, y1, x2, y2];
  const p = (a: number, b: number) => (upright ? `${b} ${a}` : `${a} ${b}`);
  if (Math.abs(b2 - b1) < 1) return `M${p(a1, b1)}L${p(a2, b2)}`;
  const middle = (a1 + a2) / 2;
  const r = Math.min(8, Math.abs(b2 - b1) / 2, Math.abs(a2 - a1) / 2);
  const along = Math.sign(a2 - a1) * r;
  const over = Math.sign(b2 - b1) * r;
  return `M${p(a1, b1)}L${p(middle - along, b1)}Q${p(middle, b1)} ${p(middle, b1 + over)}L${p(middle, b2 - over)}Q${p(middle, b2)} ${p(middle + along, b2)}L${p(a2, b2)}`;
}

// Every path comes from the same positions as the nodes, so lines stay attached at any width.
export function draw({ groups, connections }: Diagram, width: number): DrawnLink[] {
  const px = (percent: number) => (percent / 100) * width;
  const boxes = new Map<string, Box>();
  for (const group of groups) {
    for (const node of group.nodes) {
      boxes.set(node.name, { x: px(left(node.column ?? group.column)), y: top(node.row), w: px(NODE_WIDTH), h: NODE_HEIGHT });
    }
    const rows = group.nodes.map(({ row }) => top(row));
    const y = Math.min(...rows);
    boxes.set(group.title, { x: px(left(group.column)), y, w: px(NODE_WIDTH), h: Math.max(...rows) + NODE_HEIGHT - y });
  }

  return connections.map(([from, to, kind, text]) => {
    const a = boxes.get(from)!;
    const b = boxes.get(to)!;
    const stacked = Math.abs(a.x - b.x) < 1 || ((kind === "deploy" || kind === "tool") && b.y > a.y + a.h);
    let x1, y1, x2, y2;
    if (stacked) {
      const down = b.y > a.y;
      [x1, y1, x2, y2] = [a.x + a.w / 2, down ? a.y + a.h : a.y, b.x + b.w / 2, down ? b.y : b.y + b.h];
    } else {
      const right = b.x > a.x;
      [x1, y1, x2, y2] = [right ? a.x + a.w : a.x, a.y + a.h / 2, right ? b.x : b.x + b.w, b.y + b.h / 2];
    }
    const s = stacked ? Math.sign(y2 - y1) : Math.sign(x2 - x1);
    return {
      id: `${from}-${to}`,
      from,
      to,
      kind,
      d: step(x1, y1, x2, y2, stacked),
      // Requests end in an arrow, everything else in a small connection point.
      end: kind === "request" ? (stacked ? `M${x2 - 4} ${y2 - s * 6}L${x2} ${y2}L${x2 + 4} ${y2 - s * 6}` : `M${x2 - s * 6} ${y2 - 4}L${x2} ${y2}L${x2 - s * 6} ${y2 + 4}`) : `M${x2 - 2} ${y2}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,
      label: text ? { x: (x1 + x2) / 2, y: y1 - 7, text } : undefined,
    };
  });
}
