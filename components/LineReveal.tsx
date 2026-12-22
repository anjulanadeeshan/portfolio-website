"use client";

import { Fragment, useRef } from "react";
import { usePlayOnce } from "@/lib/usePlayOnce";

const LINES_END = 380; // ms: when the last line of text starts, however many lines the screen width gives
const CARD_STEP = 70;

// Finds which words share a line at the current width, then staggers the lines, followed by the cards.
function stagger(root: HTMLElement) {
  const words = [...root.querySelectorAll<HTMLElement>("[data-word]")];
  const tops = words.map((word) => Math.round(word.getBoundingClientRect().top));
  const lines = [...new Set(tops)].sort((a, b) => a - b);
  const step = Math.min(70, LINES_END / lines.length);
  words.forEach((word, i) => (word.style.animationDelay = `${lines.indexOf(tops[i]) * step}ms`));
  // The first card holds the text, so it appears together with it.
  root.querySelectorAll<HTMLElement>("[data-card]").forEach((card, i) => {
    card.style.animationDelay = `${i === 0 ? step : LINES_END + (i - 1) * CARD_STEP}ms`;
  });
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
  usePlayOnce(ref, 1100, stagger);
  return <div ref={ref} className="line-reveal">{children}</div>;
}
