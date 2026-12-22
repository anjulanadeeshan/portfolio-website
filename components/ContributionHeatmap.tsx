"use client";

import { useRef, useState } from "react";
import type { Contributions, Day } from "@/lib/github";
import { motion } from "@/lib/motion";
import { usePlayOnce } from "@/lib/usePlayOnce";
import { CountUp } from "./CountUp";

const revealTime = () => motion.slow * 2 + motion.base;
const PITCH = 12; // px: half a cell of the blueprint grid
const parse = (date: string) => new Date(`${date}T00:00:00Z`);
const longDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const month = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });
const describe = ({ count, date }: Day) => `${count === 0 ? "No" : count} contribution${count === 1 ? "" : "s"} on ${longDate.format(parse(date))}`;

// One square per day, one column per week. Arrow keys move between days.
export function ContributionHeatmap({ total, days }: Contributions) {
  const root = useRef<HTMLDivElement>(null);
  usePlayOnce(root, revealTime);
  const [focusable, setFocusable] = useState(days.length - 1);
  const [tip, setTip] = useState<{ day: number; x: number; y: number } | null>(null);

  const offset = parse(days[0].date).getUTCDay();
  const weeks = Math.ceil((days.length + offset) / 7);
  const months = days.flatMap(({ date }, i) => (date.endsWith("-01") ? [{ name: month.format(parse(date)), week: Math.floor((i + offset) / 7) }] : []));

  const show = (target: EventTarget) => {
    const cell = (target as Element).closest<HTMLElement>("[data-day]");
    if (!cell || !root.current) return setTip(null);
    const box = root.current.getBoundingClientRect();
    const at = cell.getBoundingClientRect();
    const half = Math.min(120, box.width / 2); // keeps the tooltip inside the block
    setTip({ day: Number(cell.dataset.day), x: Math.min(Math.max(at.left + at.width / 2 - box.left, half), box.width - half), y: at.top - box.top });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (e.key === "Escape") return setTip(null);
    if (!step && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? days.length - 1 : focusable + step!;
    if (next < 0 || next >= days.length) return;
    setFocusable(next);
    root.current?.querySelector<HTMLElement>(`[data-day="${next}"]`)?.focus();
  };

  return (
    <div ref={root} className="heatmap-reveal relative min-w-0">
      <p className="text-xl font-light"><CountUp value={total} /> contributions in the last 12 months</p>
      {/* Right to left only for the scrolling, so small screens start at the most recent weeks. */}
      <div dir="rtl" onScroll={() => setTip(null)} className="mt-5 w-fit max-w-full overflow-x-auto pb-2">
        <div dir="ltr" style={{ width: weeks * PITCH }}>
          <div aria-hidden className="relative h-5 font-mono text-[0.6875rem] text-muted">
            {months.filter(({ week }) => week < weeks - 1).map(({ name, week }) => <span key={week} className="absolute" style={{ left: week * PITCH }}>{name}</span>)}
          </div>
          <div
            role="grid"
            aria-label={`${total} contributions in the last 12 months, by day`}
            className="heatmap"
            style={{ gridTemplateColumns: `repeat(${weeks}, ${PITCH}px)`, gridAutoRows: PITCH }}
            onPointerOver={(e) => show(e.target)}
            onPointerLeave={() => setTip(null)}
            onFocus={(e) => show(e.target)}
            onBlur={() => setTip(null)}
            onKeyDown={onKeyDown}
          >
            {[0, 1, 2, 3, 4, 5, 6].map((weekday) => (
              <div key={weekday} role="row" className="contents">
                {days.map((day, i) =>
                  (i + offset) % 7 === weekday ? (
                    <span
                      key={day.date}
                      role="gridcell"
                      data-day={i}
                      data-level={day.level}
                      tabIndex={i === focusable ? 0 : -1}
                      aria-label={describe(day)}
                      onClick={() => setFocusable(i)}
                      style={{ gridColumn: Math.floor((i + offset) / 7) + 1, gridRow: weekday + 1, "--week": (Math.floor((i + offset) / 7) / weeks).toFixed(2) } as React.CSSProperties}
                    />
                  ) : null,
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <p aria-hidden className="heatmap-legend mt-2 flex items-center gap-1 font-mono text-[0.6875rem] text-muted">
        <span className="mr-1">Less</span>
        {[0, 1, 2, 3, 4].map((level) => <span key={level} data-level={level} className="size-2.5" />)}
        <span className="ml-1">More</span>
      </p>
      {tip && (
        <p aria-hidden className="appear node-box is-strong pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full px-2 py-1 font-mono text-[0.6875rem] whitespace-nowrap" style={{ left: tip.x, top: tip.y - 6 }}>
          {describe(days[tip.day])}
        </p>
      )}
    </div>
  );
}
