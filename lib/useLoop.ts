import { useEffect, useRef, type RefObject } from "react";

// Calls `frame` with the seconds played so far. The time stands still while paused or off screen, so motion goes on
// from where it stopped. It never starts with reduced motion.
export function useLoop(ref: RefObject<HTMLElement | null>, paused: boolean, frame: (seconds: number) => void) {
  const played = useRef(0);
  const latest = useRef(frame);
  useEffect(() => {
    latest.current = frame;
  });

  useEffect(() => {
    if (!ref.current || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let request = 0, last = 0;
    const tick = (now: number) => {
      if (!ref.current) return; // the page changed before the clean-up below ran
      request = requestAnimationFrame(tick);
      if (last) played.current += Math.min(0.1, (now - last) / 1000);
      last = now;
      latest.current(played.current);
    };
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(request);
      last = 0;
      if (entry.isIntersecting) request = requestAnimationFrame(tick);
    });
    visible.observe(ref.current);
    return () => {
      cancelAnimationFrame(request);
      visible.disconnect();
    };
  }, [ref, paused]);
}
