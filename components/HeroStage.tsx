"use client";

import { createContext, useContext, useRef, useState } from "react";
import { useOffscreen } from "@/lib/usePlayOnce";

const PauseContext = createContext({ paused: false, toggle: () => {} });
export const useHeroPause = () => useContext(PauseContext);

// Wraps the hero and the skills strip. One pause control stops everything that moves in both (CSS reads
// data-paused).
export function HeroStage({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useOffscreen(ref);

  return (
    <PauseContext value={{ paused, toggle: () => setPaused(!paused) }}>
      <div ref={ref} data-paused={paused} className="hero-stage relative isolate overflow-hidden">
        {children}
      </div>
    </PauseContext>
  );
}
