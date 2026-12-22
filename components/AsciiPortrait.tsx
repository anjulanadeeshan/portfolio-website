"use client";

import { Pause, Play } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import { CELL_RATIO, CELLS, COLS, ROWS } from "@/lib/ascii-portrait";
import { useHeroPause } from "./HeroStage";

const RAMP = " .:-=+*ox#%@"; // light to heavy
const LAST = RAMP.length - 1;
const COLORS = ["--fg", "--accent", "--trace-blue"];
const FPS = 24;
const INTRO = 1.8; // seconds for the portrait to assemble
const REACH = 11; // how far the pointer disturbs the characters, in columns
const PUSH = 3.2; // how far they scatter, in columns

// -1 is empty, 0 to 1 run from dark to light.
const LIGHT = Float32Array.from(CELLS, (c) => (c === "0" ? -1 : (parseInt(c, 16) - 1) / 14));
// A fixed random number per cell, so the noise looks the same from frame to frame.
const SEED = Float32Array.from(CELLS, (_, i) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1);

// The portrait assembles once per page load, not again when the theme changes.
let elapsed = 0;

const clamp = (v: number) => Math.max(0, Math.min(1, v));

// Draws the portrait from characters. It assembles once, then a band of light drifts through it and the characters
// near the pointer scatter, glow and drift back. Only cells that changed since the last frame are redrawn; the
// scattered ones are drawn on a second canvas on top, so they can leave their cells.
function createPortrait(canvas: HTMLCanvasElement, overlay: HTMLCanvasElement, dark: boolean) {
  const ctx = canvas.getContext("2d")!;
  const top = overlay.getContext("2d")!;
  const atlas = document.createElement("canvas");
  const shown = new Int16Array(LIGHT.length);
  const heat = new Float32Array(LIGHT.length);
  const pushX = new Float32Array(LIGHT.length), pushY = new Float32Array(LIGHT.length);
  let scattered = false;
  let cellW = 0, cellH = 0, glyphW = 0, glyphH = 0;

  const resize = () => {
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    overlay.width = canvas.width;
    overlay.height = canvas.height;
    cellW = canvas.width / COLS;
    cellH = canvas.height / ROWS;
    glyphW = Math.ceil(cellW);
    glyphH = Math.ceil(cellH);
    // Every character in every colour, drawn once and copied from here.
    atlas.width = glyphW * RAMP.length;
    atlas.height = glyphH * COLORS.length;
    const pen = atlas.getContext("2d")!;
    const style = getComputedStyle(canvas);
    pen.font = `500 ${cellW / 0.6}px ${style.fontFamily}`;
    pen.textAlign = "center";
    pen.textBaseline = "middle";
    COLORS.forEach((color, row) => {
      pen.fillStyle = style.getPropertyValue(color);
      [...RAMP].forEach((glyph, col) => {
        pen.globalAlpha = 0.25 + 0.75 * (col / LAST); // lighter characters are also fainter, which shades the face
        pen.fillText(glyph, (col + 0.5) * glyphW, (row + 0.5) * glyphH);
      });
    });
    shown.fill(0);
  };

  const draw = (time: number, frame: number, pointer: { x: number; y: number } | null) => {
    if (scattered) top.clearRect(0, 0, overlay.width, overlay.height);
    scattered = false;
    const intro = time / INTRO;
    const band = ((time - INTRO) / 7) % 1; // one pass every seven seconds
    for (let i = 0; i < LIGHT.length; i++) {
      if (LIGHT[i] < 0) continue;
      const col = i % COLS, row = (i - col) / COLS, seed = SEED[i];

      // Heavy characters mark the dark parts on paper, and the light parts on a dark page. The floor keeps the
      // outline of the hair or the shirt visible.
      let weight = 0.08 + 0.92 * (dark ? LIGHT[i] : 1 - LIGHT[i]);
      let color = 0;

      const arrived = clamp((intro * 1.5 - row / ROWS - seed * 0.35) * 4);
      if (arrived < 1) {
        weight = arrived === 0 ? 0 : (seed * 7 + frame * 0.37) % 1;
        color = 1;
      } else if (time > INTRO) {
        const distance = Math.abs((col / COLS + row / ROWS) / 2 - (band * 1.5 - 0.25));
        const glow = clamp(1 - distance / 0.07);
        weight += glow * 0.22;
        if (glow > seed) color = 1;
      }

      if (pointer) {
        const dx = col - pointer.x, dy = (row - pointer.y) / CELL_RATIO;
        const distance = Math.hypot(dx, dy) || 1;
        const near = 1 - distance / REACH;
        if (near > heat[i]) {
          heat[i] = near;
          // Away from the pointer, each by a slightly different amount.
          pushX[i] = (dx / distance) * (0.5 + seed) * PUSH * cellW;
          pushY[i] = (dy / distance) * (0.5 + seed) * PUSH * cellW;
        }
      }
      let glyph = weight <= 0 ? 0 : Math.max(1, Math.round(clamp(weight) * LAST));
      if (heat[i] > 0.04) {
        const x = Math.round(col * cellW + pushX[i] * heat[i]), y = Math.round(row * cellH + pushY[i] * heat[i]);
        top.drawImage(atlas, glyph * glyphW, 2 * glyphH, glyphW, glyphH, x, y, glyphW, glyphH);
        scattered = true;
        glyph = 0; // its own cell stays empty until it is back
        heat[i] *= 0.9;
      }

      const code = glyph === 0 ? 0 : color * RAMP.length + glyph;
      if (code === shown[i]) continue;
      shown[i] = code;
      const x = Math.round(col * cellW), y = Math.round(row * cellH);
      const w = Math.round((col + 1) * cellW) - x, h = Math.round((row + 1) * cellH) - y;
      ctx.clearRect(x, y, w, h);
      if (code) ctx.drawImage(atlas, glyph * glyphW, color * glyphH, w, h, x, y, w, h);
    }
  };
  return { resize, draw };
}

export function AsciiPortrait({ label, className = "" }: { label: string; className?: string }) {
  const dark = useTheme().resolvedTheme === "dark";
  const { paused, toggle } = useHeroPause();
  const ref = useRef<HTMLCanvasElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = ref.current!;
    const portrait = createPortrait(canvas, overlay.current!, dark);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pointer: { x: number; y: number } | null = null;
    let raf = 0, last = 0, frame = 0, visible = false;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 1000 / FPS - 2) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (pausedRef.current && elapsed > INTRO) return;
      elapsed += dt;
      portrait.draw(elapsed, ++frame, pointer);
    };
    const fit = () => {
      if (!canvas.clientWidth) return;
      portrait.resize();
      // Exactly at INTRO the portrait is complete and the band of light has not started.
      portrait.draw(still ? INTRO : elapsed, frame, null);
    };
    // Nothing runs while the portrait is off screen.
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !still) raf = requestAnimationFrame(tick);
    });
    const sized = new ResizeObserver(fit);
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      pointer = { x: ((event.clientX - box.left) / box.width) * COLS, y: ((event.clientY - box.top) / box.height) * ROWS };
    };
    const leave = () => {
      pointer = null;
    };

    // The observers first report on the next frame, when the theme class is already in place.
    sized.observe(canvas);
    inView.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(raf);
      sized.disconnect();
      inView.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
    };
  }, [dark]);

  const Icon = paused ? Play : Pause;
  return (
    <div className={`relative ${className}`}>
      <div className="relative [mask-composite:intersect] [mask-image:linear-gradient(#000_66%,transparent_87%),linear-gradient(to_right,transparent,#000_14%_86%,transparent)]">
        <canvas
          ref={ref}
          role="img"
          aria-label={label}
          className="block w-full font-mono"
          style={{ aspectRatio: `${COLS * CELL_RATIO} / ${ROWS}` }}
        />
        <canvas ref={overlay} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play animations" : "Pause animations"}
        className="absolute right-0 bottom-[14%] grid size-11 place-items-center rounded-md text-muted hover:text-fg motion-reduce:hidden"
      >
        <Icon size={16} aria-hidden />
      </button>
    </div>
  );
}
