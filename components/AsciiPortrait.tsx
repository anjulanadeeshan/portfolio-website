"use client";

import { Pause, Play } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import { CELL_RATIO, CELLS, COLS, ROWS } from "@/lib/ascii-portrait";
import { useHeroPause } from "./HeroStage";

const RAMP = " .:-=+*ox#%@"; // light to heavy
const LAST = RAMP.length - 1;
const FPS = 24;
const INTRO = 1.8; // seconds for the portrait to assemble
const REACH = 20; // how far around the pointer the photo's colours show, in columns
const PUSH = 0.7; // how far those characters scatter, in columns; small, so the face stays readable

// -1 is empty, 0 to 1 run from dark to light.
const LIGHT = Float32Array.from(CELLS, (c) => (c === "0" ? -1 : (parseInt(c, 16) - 1) / 14));
// A fixed random number per cell, so the noise looks the same from frame to frame.
const SEED = Float32Array.from(CELLS, (_, i) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1);

// The portrait assembles once per page load, not again when the theme changes.
let elapsed = 0;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// The photo's colours as RGB per cell. Only the shades that would vanish into the page are moved: very dark ones are
// lifted on the dark theme, near-white ones are lowered on the light theme. The hue stays the photo's.
function readColors(hex: string, dark: boolean) {
  const rgb = Uint8ClampedArray.from({ length: hex.length / 2 }, (_, i) => parseInt(hex.slice(i * 2, i * 2 + 2), 16));
  for (let i = 0; i < rgb.length; i += 3) {
    const luma = 0.299 * rgb[i] + 0.587 * rgb[i + 1] + 0.114 * rgb[i + 2];
    const shift = dark ? Math.max(0, 1 - luma / 120) * 70 : Math.min(0, 190 - luma);
    for (let c = i; c < i + 3; c++) rgb[c] += shift;
  }
  return rgb;
}

// Lighter characters are also fainter, which shades the face.
const opacity = (glyph: number) => 0.25 + 0.75 * (glyph / LAST);

// Draws the portrait from characters. It assembles once, then a band of light drifts through it and the characters
// near the pointer take the colours of the photo, scatter slightly and drift back. Only cells that changed since the last frame are redrawn; the
// scattered ones are drawn on a second canvas on top, so they can leave their cells.
function createPortrait(canvas: HTMLCanvasElement, overlay: HTMLCanvasElement, dark: boolean) {
  const ctx = canvas.getContext("2d")!;
  const top = overlay.getContext("2d")!;
  const atlas = document.createElement("canvas");
  const shown = new Int16Array(LIGHT.length);
  const heat = new Float32Array(LIGHT.length);
  const pushX = new Float32Array(LIGHT.length), pushY = new Float32Array(LIGHT.length);
  let scattered = false;
  let colors: Uint8ClampedArray | null = null;
  let ink = [0, 0, 0]; // the text colour of the theme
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
    // Every character, drawn once and copied from here.
    atlas.width = glyphW * RAMP.length;
    atlas.height = glyphH;
    const pen = atlas.getContext("2d")!;
    const style = getComputedStyle(canvas);
    for (const c of [pen, top]) {
      c.font = `500 ${cellW / 0.6}px ${style.fontFamily}`;
      c.textAlign = "center";
      c.textBaseline = "middle";
    }
    ink = style.color.match(/[\d.]+/g)!.slice(0, 3).map(Number);
    pen.fillStyle = style.color;
    [...RAMP].forEach((glyph, col) => {
      pen.globalAlpha = opacity(col);
      pen.fillText(glyph, (col + 0.5) * glyphW, glyphH / 2);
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

      const arrived = clamp((intro * 1.5 - row / ROWS - seed * 0.35) * 4);
      if (arrived < 1) {
        weight = arrived === 0 ? 0 : (seed * 7 + frame * 0.37) % 1;
      } else if (time > INTRO) {
        const distance = Math.abs((col / COLS + row / ROWS) / 2 - (band * 1.5 - 0.25));
        weight += clamp(1 - distance / 0.07) * 0.22;
      }

      if (pointer && colors) {
        const dx = col + 0.5 - pointer.x, dy = (row + 0.5 - pointer.y) / CELL_RATIO;
        const distance = Math.hypot(dx, dy) || 1;
        const near = 1 - distance / REACH;
        if (near > heat[i]) {
          heat[i] = near;
          // Away from the pointer, each by a slightly different amount, and less right under it so no hole opens.
          const push = ((0.5 + seed) * PUSH * cellW) / Math.max(distance, 8);
          pushX[i] = dx * push;
          pushY[i] = dy * push;
        }
      }
      const tint = clamp(heat[i] * 2.2); // full colour in the inner half, then a soft edge
      if (colors && tint > 0) weight = mix(weight, Math.max(weight, 0.85), tint); // enough ink to show the colour
      let glyph = weight <= 0 ? 0 : Math.max(1, Math.round(clamp(weight) * LAST));
      if (colors && heat[i] > 0.02) {
        const [r, g, b] = ink.map((c, k) => Math.round(mix(c, colors![i * 3 + k], tint)));
        top.fillStyle = `rgb(${r} ${g} ${b})`;
        top.globalAlpha = mix(opacity(glyph), 1, tint);
        top.fillText(RAMP[glyph], (col + 0.5) * cellW + pushX[i] * heat[i], (row + 0.5) * cellH + pushY[i] * heat[i]);
        scattered = true;
        glyph = 0; // its own cell stays empty until it is back
        heat[i] *= 0.9;
      }

      if (glyph === shown[i]) continue;
      shown[i] = glyph;
      const x = Math.round(col * cellW), y = Math.round(row * cellH);
      const w = Math.round((col + 1) * cellW) - x, h = Math.round((row + 1) * cellH) - y;
      ctx.clearRect(x, y, w, h);
      if (glyph) ctx.drawImage(atlas, glyph * glyphW, 0, w, h, x, y, w, h);
    }
  };
  const setColors = (hex: string) => {
    colors = readColors(hex, dark);
  };
  return { resize, draw, setColors };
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
    let raf = 0, last = 0, frame = 0, visible = false, asked = false;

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
      if (!asked && !still) {
        asked = true; // only visitors with a mouse download the colours
        import("@/lib/ascii-colors").then(({ COLORS }) => portrait.setColors(COLORS));
      }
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
      <div className="relative [mask-composite:intersect] [mask-image:linear-gradient(#000_74%,transparent),linear-gradient(to_right,transparent,#000_14%_86%,transparent)]">
        <canvas
          ref={ref}
          role="img"
          aria-label={label}
          className="block w-full font-mono text-fg"
          style={{ aspectRatio: `${COLS * CELL_RATIO} / ${ROWS}` }}
        />
        <canvas ref={overlay} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play animations" : "Pause animations"}
        className="absolute right-0 bottom-0 grid size-11 place-items-center rounded-md text-muted hover:text-fg motion-reduce:hidden"
      >
        <Icon size={16} aria-hidden />
      </button>
    </div>
  );
}
