"use client";

import { useRef } from "react";
import { motion } from "@/lib/motion";
import { usePlayOnce } from "@/lib/usePlayOnce";

const format = (value: number) => value.toLocaleString("en");

function start(el: HTMLElement) {
  const total = Number(el.dataset.total);
  const begin = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, Math.max(0, now - begin) / motion.slow);
    el.textContent = format(Math.round(total * (1 - (1 - t) ** 3)));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  return motion.slow;
}
const wait = (el: HTMLElement) => (el.textContent = "0");

// Counts up once in view. The real number is in the HTML and is what screen readers get; its width is reserved.
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  usePlayOnce(ref, start, wait);
  const text = format(value);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden data-total={value} className="inline-block text-right tabular-nums" style={{ minWidth: `${text.replace(/\D/g, "").length}ch` }}>{text}</span>
    </>
  );
}
