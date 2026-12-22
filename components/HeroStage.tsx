"use client";

import { createContext, useContext, useState } from "react";

const PauseContext = createContext({ paused: false, toggle: () => {} });
export const useHeroPause = () => useContext(PauseContext);

// Wraps the hero and the skills strip. One pause control stops everything that moves in both (CSS reads
// data-paused).
export function HeroStage({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);

  return (
    <PauseContext value={{ paused, toggle: () => setPaused(!paused) }}>
      <div data-paused={paused} className="hero-stage relative isolate overflow-hidden">
        {children}
      </div>
    </PauseContext>
  );
}
