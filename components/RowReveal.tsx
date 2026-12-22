"use client";

import { useRef } from "react";
import { usePlayOnce } from "@/lib/usePlayOnce";

const STEP = 60; // ms between rows

function stagger(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-row]").forEach((row, i) => (row.style.animationDelay = `${i * STEP}ms`));
}

// Everything inside marked data-row fades up once, one after another, when it scrolls into view.
export function RowReveal({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  usePlayOnce(ref, 1000, stagger);
  return <div ref={ref} className={`row-reveal ${className ?? ""}`}>{children}</div>;
}
