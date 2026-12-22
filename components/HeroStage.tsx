"use client";

import { createContext, useContext, useRef, useState } from "react";

const PauseContext = createContext({ paused: false, toggle: () => {} });
export const useHeroPause = () => useContext(PauseContext);

// Wraps the hero and the skills strip. One pause control stops everything that moves in both (CSS reads
// data-paused), and a soft spotlight follows the mouse over the grid.
export function HeroStage({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  const spotlight = useRef<HTMLDivElement>(null);

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || paused || !spotlight.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    spotlight.current.style.transform = `translate(${event.clientX - box.left}px, ${event.clientY - box.top}px)`;
    // Not over the portrait, where it would tint the colours of the photo.
    spotlight.current.style.opacity = (event.target as Element).closest("canvas") ? "0" : "1";
  };
  const leave = () => {
    if (spotlight.current) spotlight.current.style.opacity = "0";
  };

  return (
    <PauseContext value={{ paused, toggle: () => setPaused(!paused) }}>
      <div data-paused={paused} onPointerMove={move} onPointerLeave={leave} className="hero-stage relative isolate overflow-hidden">
        <div ref={spotlight} aria-hidden className="hero-spotlight" />
        {children}
      </div>
    </PauseContext>
  );
}
