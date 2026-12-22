"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle colour theme"
      className="grid size-11 place-items-center rounded-md text-muted hover:bg-bg-alt hover:text-fg"
    >
      <Sun size={20} className="hidden dark:block" aria-hidden />
      <Moon size={20} className="dark:hidden" aria-hidden />
    </button>
  );
}
