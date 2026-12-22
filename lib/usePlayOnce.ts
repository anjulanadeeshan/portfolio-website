import { useEffect, type RefObject } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Marks a block with data-offscreen while it is out of view, so looping effects inside it pause.
export function useOffscreen(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const visible = new IntersectionObserver(([entry]) => el.toggleAttribute("data-offscreen", !entry.isIntersecting));
    visible.observe(el);
    return () => visible.disconnect();
  }, [ref]);
}

// Plays an entrance animation once, driven by data attributes that globals.css reads:
//   data-play="wait"  hidden; only set while the block is still below the screen
//   data-play="run"   the entrance is playing
//   data-play="done"  finished; looping effects may start
// `start` sets the delays and returns how long the entrance takes. Both functions must be stable.
// Without JavaScript or with reduced motion nothing is set, and everything is simply visible.
export function usePlayOnce(ref: RefObject<HTMLElement | null>, start: (el: HTMLElement) => number, wait?: (el: HTMLElement) => void) {
  useOffscreen(ref);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // The observer reports once at the start, after the browser's own layout, so nothing has to be measured here.
        if (!el.dataset.play) {
          if (entry.boundingClientRect.top < window.innerHeight) {
            observer.disconnect();
            el.dataset.play = "done"; // already on screen: hiding it now would flash
          } else {
            el.dataset.play = "wait";
            wait?.(el);
          }
          return;
        }
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const milliseconds = start(el);
        el.dataset.play = "run";
        timer = setTimeout(() => (el.dataset.play = "done"), milliseconds);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [ref, start, wait]);
}
