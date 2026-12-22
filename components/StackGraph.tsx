"use client";

import { useEffect, useRef, useState } from "react";
import { mainTools, skills } from "@/content/skills";
import { usePlayOnce } from "@/lib/usePlayOnce";
import { TechChip } from "./TechChip";

// Drawing size on wide screens: x in percent of the width, y in pixels.
const HEIGHT = 432;
const MAIN_Y = 24;
const CAPTION_Y = 412;
const FIRST_Y = 144;
const LAST_Y = 364;

// Where each group sits: its trace colour, the main tool it hangs from and its first chip, which carries that line.
// Each of these pairs was used together in a project (Loomora).
const layout: Record<string, { trace: string; from: string; first: string }> = {
  Frontend: { trace: "var(--trace-blue)", from: "React", first: "Tailwind CSS" },
  Backend: { trace: "var(--trace-green)", from: "Node.js", first: "Express" },
  Database: { trace: "var(--trace-lilac)", from: "Node.js", first: "MongoDB" },
  "DevOps & Tools": { trace: "var(--trace-coral)", from: "Node.js", first: "Docker" },
};

type Node = { name: string; x: number; y: number };
type Line = { a: Node; b: Node; trace: string };

const main: Node[] = mainTools.map((name, i) => ({ name, x: ((i + 0.5) * 100) / mainTools.length, y: MAIN_Y }));

const groups = skills.map(({ group, items }, column) => {
  const { trace, from, first } = layout[group];
  const width = 100 / skills.length;
  // Chips zigzag down their column, spread over the same height in every group.
  const nodes: Node[] = [first, ...items.filter((name) => name !== first)].map((name, i) => ({
    name,
    x: (column + (i % 2 ? 0.68 : 0.3)) * width,
    y: FIRST_Y + (i * (LAST_Y - FIRST_Y)) / (items.length - 1),
  }));
  const lines: Line[] = nodes.flatMap((a, i) => nodes.slice(i + 1, i + 3).map((b) => ({ a, b, trace })));
  lines.push({ a: main.find(({ name }) => name === from)!, b: nodes[0], trace });
  return { group, trace, nodes, lines, center: (column + 0.5) * width };
});

const lines: Line[] = [...main.slice(1).map((b, i) => ({ a: main[i], b, trace: "var(--trace-blue)" })), ...groups.flatMap((g) => g.lines)];

// When a chip appears, in seconds: the main tools from left to right, then the groups from top to bottom. A line
// starts at its first chip and reaches its second chip exactly as that one appears.
const GROUPS_START = 0.8;
const GROUPS_TIME = 0.9;
const arrival = ({ x, y }: Node) => (y === MAIN_Y ? (x / 100) * 0.4 : GROUPS_START + ((y - FIRST_Y) / (LAST_Y - FIRST_Y)) * GROUPS_TIME);
const DRAWN = (GROUPS_START + GROUPS_TIME + 0.4) * 1000;

// Lines that carry a dot while nothing is highlighted. Each dot rests for most of its cycle, so only a few move at once.
const idle = lines.map((_, i) => i % 7 === 1);

// The stack as a node graph in the style of the hero's constellation. Below the lg breakpoint it becomes plain
// groups of wrapped chips without lines.
export function StackGraph() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  usePlayOnce(ref, DRAWN);

  // A tap keeps a chip highlighted until the next tap somewhere else.
  useEffect(() => {
    if (!active) return;
    const reset = (e: PointerEvent) => {
      if (!(e.target as Element).closest("#stack button")) setActive(null);
    };
    document.addEventListener("pointerdown", reset);
    return () => document.removeEventListener("pointerdown", reset);
  }, [active]);

  const touches = ({ a, b }: Line) => a.name === active || b.name === active;
  const lit = (name: string) => name === active || lines.some((line) => touches(line) && (line.a.name === name || line.b.name === name));

  const chip = ({ name, x, y }: Node, trace: string, large = false) => (
    <li
      key={name}
      className={`stack-node flex rounded-[4px] bg-bg lg:absolute lg:-translate-x-1/2 lg:-translate-y-1/2 ${active && !lit(name) ? "is-dim" : ""}`}
      style={{ left: `${x}%`, top: y, animationDelay: `${arrival({ name, x, y })}s` }}
    >
      <TechChip
        name={name}
        trace={trace}
        lit={lit(name)}
        pressed={active === name}
        onActive={(on) => setActive(on ? name : null)}
        iconSize={large ? 20 : 14}
        className={large ? "min-h-11! px-4! text-sm!" : ""}
      />
    </li>
  );

  return (
    <div ref={ref} className="stack-graph">
      <h3 className="mb-4 text-xl font-light">Main stack</h3>
      <div className="relative lg:h-(--graph)" style={{ "--graph": `${HEIGHT}px` } as React.CSSProperties}>
        {/* Same percentages and pixels as the chips, so the ends stay attached at any width. */}
        <svg aria-hidden className="absolute inset-0 hidden size-full lg:block">
          {lines.map((line, i) => {
            const { a, b, trace } = line;
            const on = touches(line);
            const ends = { x1: `${a.x}%`, y1: a.y, x2: `${b.x}%`, y2: b.y, pathLength: 1 };
            const start = arrival(a);
            return (
              <g key={`${a.name}-${b.name}`}>
                <line
                  {...ends}
                  className={`stack-line ${on ? "is-lit" : active ? "opacity-30" : ""}`}
                  style={{ "--trace": trace, animationDelay: `${start}s`, animationDuration: `${arrival(b) - start}s` } as React.CSSProperties}
                />
                {(active ? on : idle[i]) && (
                  <g
                    key={active ? "lit" : "idle"}
                    className={`stack-pulse ${active ? "is-lit" : ""}`}
                    style={{ animationDuration: `${active ? 1.4 + (i % 4) * 0.3 : 6 + (i % 5) * 1.3}s`, animationDelay: `${active ? 0 : (i % 5) * 1.2}s` }}
                  >
                    <line {...ends} strokeWidth={9} strokeOpacity={0.25} />
                    <line {...ends} strokeWidth={4} />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
        <ul className="flex flex-wrap gap-2">{main.map((node) => chip(node, "var(--trace-blue)", true))}</ul>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:mt-0 lg:block">
          {groups.map(({ group, trace, nodes, center }) => (
            <div key={group}>
              <h3
                className={`stack-node ${active && !nodes.some(({ name }) => lit(name)) ? "is-dim" : ""} mb-3 text-xs lg:absolute lg:mb-0 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:whitespace-nowrap`}
                style={{ left: `${center}%`, top: CAPTION_Y, animationDelay: `${GROUPS_START}s` }}
              >
                <span className="font-mono tracking-normal text-muted">{group}</span>
              </h3>
              <ul className="flex flex-wrap gap-2">{nodes.map((node) => chip(node, trace))}</ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
