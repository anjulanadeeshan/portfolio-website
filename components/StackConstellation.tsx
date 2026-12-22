"use client";

import Link from "next/link";
import { useState } from "react";
import { TechIconCopy } from "./TechIcon";

// Node centres in percent of one side, mirrored for the right side, and the pairs joined by a line.
const POINTS = [[36, 25], [68, 44], [30, 63], [62, 84]];
const LINES = [[0, 1], [1, 2], [2, 3], [0, 2], [1, 3]];

type Group = { tools: string[]; project: string };

function Side({ tools, project, mirrored }: Group & { mirrored: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const points = POINTS.map(([x, y]) => [mirrored ? 100 - x : x, y]);
  const lit = (i: number) => active === i || LINES.some((line) => active !== null && line.includes(active) && line.includes(i));

  return (
    <div className={`absolute inset-y-0 w-[calc((100%-var(--portrait))/2)] ${mirrored ? "right-0" : "left-0"}`}>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        {LINES.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={points[a][0]}
            y1={points[a][1]}
            x2={points[b][0]}
            y2={points[b][1]}
            vectorEffect="non-scaling-stroke"
            className={`transition-[stroke] duration-200 ${active === a || active === b ? "stroke-[var(--trace-blue)]" : "stroke-line-strong"}`}
          />
        ))}
      </svg>
      <ul aria-label={`Tools used together in ${project}`}>
        {tools.map((name, i) => (
          <li key={name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${points[i][0]}%`, top: `${points[i][1]}%` }}>
            <Link
              href="/#stack"
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className={`chip min-h-8 whitespace-nowrap transition-colors duration-200 ${lit(i) ? "border-[var(--trace-blue)] text-accent" : "text-muted"}`}
            >
              <TechIconCopy name={name} size={14} />
              {name}
            </Link>
          </li>
        ))}
      </ul>
      <p aria-hidden className="absolute inset-x-0 top-[94%] text-center font-mono text-[0.6875rem] text-muted">
        used together in {project}
      </p>
    </div>
  );
}

// Tools on both sides of the portrait. Every line joins two tools that were used in the same project.
export function StackConstellation({ left, right }: { left: Group; right: Group }) {
  return (
    <div className="absolute inset-0 hidden lg:block">
      <Side {...left} mirrored={false} />
      <Side {...right} mirrored />
    </div>
  );
}
