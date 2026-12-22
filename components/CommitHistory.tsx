"use client";

import { useRef } from "react";
import { motion } from "@/lib/motion";
import { usePlayOnce } from "@/lib/usePlayOnce";

// One row after another, then the pulse of the current role.
const start = (list: HTMLElement) => (list.children.length + 2) * motion.fast + motion.slow;

// Draws the commit graph in the order it happened: up from the oldest entry to the current one.
export function CommitHistory({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  usePlayOnce(ref, start);
  return <ol ref={ref} className="commit-history max-md:mt-8">{children}</ol>;
}
