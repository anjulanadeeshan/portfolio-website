"use client";

import { useRef, useState } from "react";
import { motion } from "@/lib/motion";
import { useLoop } from "@/lib/useLoop";
import { useHeroPause } from "./HeroStage";
import { TechChip, traceLine } from "./TechChip";

// Node centres in percent of one side, mirrored for the right side, and the pairs joined by a line.
const POINTS = [[36, 25], [68, 44], [30, 63], [62, 84]];
const LINES = [[0, 1], [1, 2], [2, 3], [0, 2], [1, 3]];

const DRIFT = 5; // px each way
// Where a node has drifted to. Every node has its own rhythm and starting point, and eases out of its place at first.
function drift(node: number, seconds: number) {
  const turn = (seconds / (motion.drift / 1000)) * 2 * Math.PI;
  const reach = DRIFT * Math.min(1, seconds / 3);
  return [reach * Math.sin(turn * (1 + node * 0.07) + node * 2.4), reach * Math.cos(turn * (0.8 + node * 0.05) + node * 1.7)];
}

function Side({ tools, mirrored }: { tools: string[]; mirrored: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const { paused } = useHeroPause();
  const [active, setActive] = useState<number | null>(null);
  const points = POINTS.map(([x, y]) => [mirrored ? 100 - x : x, y]);
  const lit = (i: number) => active === i || LINES.some((line) => active !== null && line.includes(active) && line.includes(i));

  // The nodes and the ends of their lines move by the same amount, so the lines stay attached.
  useLoop(root, paused, (seconds) => {
    const side = root.current!;
    const svg = side.querySelector("svg")!;
    const { clientWidth, clientHeight } = svg; // 0 on phones, where the lines are hidden
    const moved = points.map((_, i) => drift(i + (mirrored ? POINTS.length : 0), seconds));
    side.querySelectorAll("li").forEach((node, i) => (node.style.transform = `translate(${moved[i][0]}px, ${moved[i][1]}px)`));
    if (!clientWidth) return;
    side.querySelectorAll("[data-link]").forEach((line, i) => {
      LINES[i].forEach((node, end) => {
        line.setAttribute(`x${end + 1}`, String(points[node][0] + (moved[node][0] / clientWidth) * 100));
        line.setAttribute(`y${end + 1}`, String(points[node][1] + (moved[node][1] / clientHeight) * 100));
      });
    });
  });

  return (
    <div ref={root} className={`absolute inset-y-0 w-[calc((100%-var(--portrait)*0.56)/2)] lg:w-[calc((100%-var(--portrait))/2)] ${mirrored ? "right-0" : "left-0"}`}>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full max-sm:hidden">
        {LINES.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            data-link
            x1={points[a][0]}
            y1={points[a][1]}
            x2={points[b][0]}
            y2={points[b][1]}
            vectorEffect="non-scaling-stroke"
            className={traceLine}
            style={active === a || active === b ? { stroke: "var(--trace-blue)" } : undefined}
          />
        ))}
      </svg>
      <ul aria-label="Technologies I use">
        {tools.map((name, i) => (
          <li key={name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${points[i][0]}%`, top: `${points[i][1]}%` }}>
            <TechChip
              name={name}
              href="/stack"
              lit={lit(i)}
              onActive={(on) => setActive(on ? i : null)}
              className="pointer-events-auto max-sm:size-10 max-sm:justify-center max-sm:border-transparent max-sm:bg-transparent max-sm:p-0 max-sm:[&>svg]:size-4 max-sm:[&>svg]:opacity-60"
              labelClassName="max-sm:sr-only"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

// Tools on both sides of the portrait. Every line joins two tools that were used in the same project. On small
// screens they sit in the free space beside the head, and phones show only small logos, without boxes or lines.
export function StackConstellation({ left, right }: { left: string[]; right: string[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 max-lg:bottom-12">
      <Side tools={left} mirrored={false} />
      <Side tools={right} mirrored />
    </div>
  );
}
