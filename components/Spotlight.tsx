"use client";

import { useEffect, useRef } from "react";

// A soft light that follows the mouse behind the content of every page. It is fixed to the window, so it stays
// under the cursor while the page scrolls.
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const light = ref.current!;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      light.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      // Not over the portrait, where it would tint the colours of the photo, nor where the hero is paused.
      const off = event.target instanceof Element && event.target.closest('canvas, .hero-stage[data-paused="true"]');
      light.style.opacity = off ? "0" : "1";
    };
    const leave = () => (light.style.opacity = "0");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return <div ref={ref} aria-hidden className="spotlight" />;
}
