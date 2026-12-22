import { useEffect, type RefObject } from "react";

// Plays an entrance animation once, driven by data attributes that globals.css reads:
//   data-play="wait"  hidden; only set while the block is still below the screen
//   data-play="run"   the entrance is playing
//   data-play="done"  finished; looping effects may start
//   data-offscreen    the block is out of view, so looping effects pause
// Without JavaScript or with reduced motion nothing is set, and everything is simply visible.
export function usePlayOnce(ref: RefObject<HTMLElement | null>, milliseconds: number, prepare?: (el: HTMLElement) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const visible = new IntersectionObserver(([entry]) => el.toggleAttribute("data-offscreen", !entry.isIntersecting));
    visible.observe(el);

    const start = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        start.disconnect();
        prepare?.(el);
        el.dataset.play = "run";
        timer = setTimeout(() => (el.dataset.play = "done"), milliseconds);
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.dataset.play = "done"; // already on screen: hiding it now would flash
    } else {
      el.dataset.play = "wait";
      start.observe(el);
    }

    return () => {
      clearTimeout(timer);
      visible.disconnect();
      start.disconnect();
    };
  }, [ref, milliseconds, prepare]);
}
