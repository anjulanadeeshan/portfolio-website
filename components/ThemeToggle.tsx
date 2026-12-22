"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";

const FADE = 250; // ms, the same as in globals.css
const COLORS = ["--bg", "--surface", "--bg-alt", "--fg", "--muted", "--line", "--line-strong", "--accent", "--green", "--danger"];

// For browsers without view transitions: fades the colour variables themselves, so the grid fades too.
let registered = false;
let timer: ReturnType<typeof setTimeout>;
function fadeColors(change: () => void) {
  if (!registered) {
    registered = true;
    COLORS.forEach((name) => window.CSS?.registerProperty?.({ name, syntax: "<color>", inherits: true, initialValue: "#000" }));
  }
  const root = document.documentElement;
  root.classList.add("theme-fade");
  void getComputedStyle(root).backgroundColor; // start from the current colours
  change();
  clearTimeout(timer);
  timer = setTimeout(() => root.classList.remove("theme-fade"), FADE + 50);
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggle = () => {
    const change = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return change();
    if (!("startViewTransition" in document)) return fadeColors(change);
    // The new theme must be on the page before the browser takes its second picture.
    document.startViewTransition(() => flushSync(change)).ready.catch(() => {}); // skipped when clicked again quickly
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle colour theme"
      className="grid size-11 place-items-center rounded-md text-muted hover:bg-bg-alt hover:text-fg"
    >
      <Sun size={20} className="hidden dark:block" aria-hidden />
      <Moon size={20} className="dark:hidden" aria-hidden />
    </button>
  );
}
