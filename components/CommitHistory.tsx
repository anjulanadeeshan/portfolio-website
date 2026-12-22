"use client";

import { useRef } from "react";
import { usePlayOnce } from "@/lib/usePlayOnce";

// Draws the commit graph in the order it happened: up from the oldest entry to the current one.
export function CommitHistory({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  usePlayOnce(ref, 1600);
  return <ol ref={ref} className="commit-history max-md:mt-8">{children}</ol>;
}
