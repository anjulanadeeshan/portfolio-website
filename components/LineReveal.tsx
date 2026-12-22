"use client";

import { Fragment, useRef } from "react";
import { motion } from "@/lib/motion";
import { usePlayOnce } from "@/lib/usePlayOnce";

const LINES_END = 380; // ms: when the last line of text starts at the latest, however many lines the width gives

// Finds which words share a line at the current width, then staggers the lines, followed by the cards.
function stagger(root: HTMLElement) {
  const words = [...root.querySelectorAll<HTMLElement>("[data-word]")];
  const tops = words.map((word) => Math.round(word.getBoundingClientRect().top));
  const lines = [...new Set(tops)].sort((a, b) => a - b);
  const step = Math.min(motion.stagger, LINES_END / lines.length);
  words.forEach((word, i) => (word.style.animationDelay = `${lines.indexOf(tops[i]) * step}ms`));
  const cards = root.querySelectorAll<HTMLElement>("[data-card]");
  cards.forEach((card, i) => (card.style.animationDelay = `${(lines.length + i) * step}ms`));
  return (lines.length + cards.length) * step + motion.slow;
}

// Text whose lines can be revealed one by one. The words are in the HTML from the start.
export function Words({ children }: { children: string }) {
  return children.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span data-word className="inline-block">{word}</span>
    </Fragment>
  ));
}

export function LineReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  usePlayOnce(ref, stagger);
  return <div ref={ref} className="line-reveal">{children}</div>;
}
