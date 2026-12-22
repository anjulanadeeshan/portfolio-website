"use client";

import { useRef } from "react";
import { motion } from "@/lib/motion";
import { usePlayOnce } from "@/lib/usePlayOnce";

function stagger(root: HTMLElement) {
  const rows = root.querySelectorAll<HTMLElement>("[data-row]");
  rows.forEach((row, i) => (row.style.animationDelay = `${i * motion.stagger}ms`));
  return rows.length * motion.stagger + motion.slow;
}

// Everything inside marked data-row fades up once, one after another, when it scrolls into view.
export function RowReveal({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  usePlayOnce(ref, stagger);
  return <div ref={ref} className={`row-reveal ${className ?? ""}`}>{children}</div>;
}
