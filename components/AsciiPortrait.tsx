"use client";

import { Pause, Play } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import { CELL_RATIO, CELLS, COLS, ROWS } from "@/lib/ascii-portrait";
import { motion } from "@/lib/motion";
import { useHeroPause } from "./HeroStage";

const RAMP = " .:+*coxX#%@"; // light to heavy; no dashes, which join up into stripes
const LAST = RAMP.length - 1;
const FPS = 24;
const INTRO = motion.portrait / 1000; // seconds for random characters to resolve into the face
const REACH = 19; // how far around the pointer the characters react, in columns
const PUSH = 0.7; // how far those characters scatter, in columns; small, so the face stays readable
// A click sends one ring outwards. Sizes in columns, times in seconds.
const RIPPLE = { seconds: 1.5, speed: 85, width: 8, push: 2 };

type Point = { x: number; y: number };
type Ripple = Point & { start: number };

// -1 is empty, 0 to 1 run from dark to light.
const LIGHT = Float32Array.from(CELLS, (c) => (c === "0" ? -1 : (parseInt(c, 16) - 1) / 14));
// A fixed random number per cell, so the noise looks the same from frame to frame.
const SEED = Float32Array.from(CELLS, (_, i) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1);

// The portrait resolves once per page load, not again when the theme changes.
let elapsed = 0;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// The photo's colour for each cell. Only the shades that would vanish into the page are moved: very dark ones are
// lifted on the dark theme, near-white ones are lowered on the light theme. The hue stays the photo's.
function readColors(hex: string, dark: boolean) {
  const digit = (i: number) => {
    const code = hex.charCodeAt(i);
    return code < 58 ? code - 48 : (code | 32) - 87; // 0-9, then a-f
  };
  const rgb = new Uint8ClampedArray(hex.length / 2);
  for (let i = 0; i < rgb.length; i++) rgb[i] = digit(i * 2) * 16 + digit(i * 2 + 1);
  for (let i = 0; i < rgb.length; i += 3) {
    const luma = 0.299 * rgb[i] + 0.587 * rgb[i + 1] + 0.114 * rgb[i + 2];
    const shift = dark ? Math.max(0, 1 - luma / 120) * 70 : Math.min(0, 190 - luma);
    // Light: slightly stronger ink, because the page shows between the strokes. Dark: highlights are pulled down, so
    // bright skin and the shirt do not glare. Scaling all three channels together keeps the hue.
    const gain = dark ? Math.min(1, (120 + (luma - 120) * 0.45) / luma) : 0.88;
    for (let c = i; c < i + 3; c++) rgb[c] = (rgb[c] + shift) * gain;
  }
  return rgb;
}

// One pixel per cell. Stretched over the canvas, it colours every character in a single step.
// The browser prepares it in the background, so the page does not wait.
function colorSheet(rgb: Uint8ClampedArray) {
  const pixels = new ImageData(COLS, ROWS);
  for (let i = 0; i < CELLS.length; i++) {
    for (let c = 0; c < 3; c++) pixels.data[i * 4 + c] = rgb[i * 3 + c];
    pixels.data[i * 4 + 3] = 255;
  }
  return createImageBitmap(pixels);
}

// Lighter characters are also fainter, which shades the face.
const opacity = (glyph: number) => 0.6 + 0.4 * (glyph / LAST);

// Draws the portrait from characters. Random characters resolve into it once, then a band of light drifts through it and the characters
// near the pointer grow denser, scatter slightly and drift back. Every character has the colour of the photo
// there. Only cells that changed since the last frame are redrawn; the scattered ones are drawn on a second canvas on top, so they can leave their cells.
function createPortrait(canvas: HTMLCanvasElement, overlay: HTMLCanvasElement, dark: boolean) {
  const ctx = canvas.getContext("2d")!;
  const top = overlay.getContext("2d")!;
  const atlas = document.createElement("canvas");
  const shown = new Int16Array(LIGHT.length);
  const heat = new Float32Array(LIGHT.length);
  const pushX = new Float32Array(LIGHT.length), pushY = new Float32Array(LIGHT.length);
  let scattered = false;
  let colors: Uint8ClampedArray | null = null;
  let sheet: ImageBitmap | null = null;
  let recolor = false; // the colours have just arrived
  let cellW = 0, cellH = 0, glyphW = 0, glyphH = 0;

  const resize = () => {
    const dpr = 2; // also on ordinary screens, where it keeps the small characters crisp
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
      c.lineWidth = cellW * 0.09; // a thin outline makes the small characters bolder
    }
    pen.fillStyle = pen.strokeStyle = style.color;
    [...RAMP].forEach((glyph, col) => {
      pen.globalAlpha = opacity(col);
      pen.fillText(glyph, (col + 0.5) * glyphW, glyphH / 2);
      pen.strokeText(glyph, (col + 0.5) * glyphW, glyphH / 2);
    });
    shown.fill(0);
  };

  const draw = (time: number, frame: number, pointer: Point | null, ripples: Ripple[] = []) => {
    if (scattered) top.clearRect(0, 0, overlay.width, overlay.height);
    scattered = false;
    let changed = recolor;
    recolor = false;
    const intro = time / INTRO;
    const band = ((time - INTRO) / 7) % 1; // one pass every seven seconds
    for (let i = 0; i < LIGHT.length; i++) {
      if (LIGHT[i] < 0) continue;
      const col = i % COLS, row = (i - col) / COLS, seed = SEED[i];

      // Heavy characters mark the dark parts on paper, and the light parts on a dark page. The floor gives
      // every part enough ink to show its colour, such as black hair on the dark page.
      let weight = 0.5 + 0.5 * (dark ? LIGHT[i] : 1 - LIGHT[i]);

      // Until its moment comes, roughly from the top down, a cell shows random characters that grow denser.
      // A quarter of the cells appear or change in each frame, which keeps the work per frame small.
      if (intro < row / ROWS / 2 + seed / 2) {
        weight = ((seed * 7 + ((frame + (i & 3)) >> 2) * 0.37) % 1) * Math.min(1, 0.2 + Math.floor(intro * 8) / 4);
        if ((i & 3) >= frame) weight = 0;
      } else if (time > INTRO) {
        const distance = Math.abs((col / COLS + row / ROWS) / 2 - (band * 1.5 - 0.25));
        weight += clamp(1 - distance / 0.07) * 0.22;
      }

      if (pointer) {
        const dx = col + 0.5 - pointer.x, dy = (row + 0.5 - pointer.y) / CELL_RATIO;
        const distance = Math.hypot(dx, dy) || 1;
        const reached = 1 - distance / REACH;
        if (reached > heat[i]) {
          heat[i] = reached;
          // Away from the pointer, each by a slightly different amount, and less right under it so no hole opens.
          const push = ((0.5 + seed) * PUSH * cellW) / Math.max(distance, 10);
          pushX[i] = dx * push;
          pushY[i] = dy * push;
        }
      }
      let wave = 0, waveX = 0, waveY = 0;
      for (const ripple of ripples) {
        const age = time - ripple.start;
        const dx = col + 0.5 - ripple.x, dy = (row + 0.5 - ripple.y) / CELL_RATIO;
        const distance = Math.hypot(dx, dy) || 1;
        const ring = clamp(1 - Math.abs(distance - age * RIPPLE.speed) / RIPPLE.width) * clamp(1 - age / RIPPLE.seconds);
        wave = Math.max(wave, ring);
        waveX += (dx / distance) * ring * RIPPLE.push * cellW;
        waveY += (dy / distance) * ring * RIPPLE.push * cellW;
      }
      const near = Math.max(wave, clamp(heat[i] * 2.2)); // full strength in the inner half, then a soft edge
      weight = mix(weight, Math.max(weight, 0.85), near);
      let glyph = weight <= 0 ? 0 : Math.max(1, Math.round(clamp(weight) * LAST));
      if (colors && (heat[i] > 0.02 || wave > 0.02)) {
        top.fillStyle = top.strokeStyle = `rgb(${colors[i * 3]} ${colors[i * 3 + 1]} ${colors[i * 3 + 2]})`;
        top.globalAlpha = mix(opacity(glyph), 1, near);
        const x = (col + 0.5) * cellW + pushX[i] * heat[i] + waveX, y = (row + 0.5) * cellH + pushY[i] * heat[i] + waveY;
        top.fillText(RAMP[glyph], x, y);
        top.strokeText(RAMP[glyph], x, y);
        scattered = true;
        glyph = 0; // its own cell stays empty until it is back
        heat[i] *= 0.9;
      }

      if (glyph === shown[i]) continue;
      shown[i] = glyph;
      changed = true;
      const x = Math.round(col * cellW), y = Math.round(row * cellH);
      const w = Math.round((col + 1) * cellW) - x, h = Math.round((row + 1) * cellH) - y;
      ctx.clearRect(x, y, w, h);
      if (glyph) ctx.drawImage(atlas, glyph * glyphW, 0, w, h, x, y, w, h);
    }
    if (!sheet || !changed) return;
    ctx.globalCompositeOperation = "source-atop"; // only where characters are
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(sheet, 0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = true;
    ctx.globalCompositeOperation = "source-over";
  };
  const setColors = async (hex: string) => {
    const rgb = readColors(hex, dark);
    sheet = await colorSheet(rgb);
    colors = rgb;
    recolor = true;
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
    let pointer: Point | null = null;
    let ripples: Ripple[] = [];
    let raf = 0, last = 0, frame = 0, visible = false, gone = false;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 1000 / (ripples.length ? FPS * 2 : FPS) - 2) return; // a ripple moves fast, so it gets more frames
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (pausedRef.current && elapsed > INTRO) return;
      elapsed += dt;
      ripples = ripples.filter((ripple) => elapsed - ripple.start < RIPPLE.seconds);
      portrait.draw(elapsed, ++frame, pointer, ripples);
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
    const locate = (event: MouseEvent): Point => {
      const box = canvas.getBoundingClientRect();
      return { x: ((event.clientX - box.left) / box.width) * COLS, y: ((event.clientY - box.top) / box.height) * ROWS };
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "mouse") pointer = locate(event);
    };
    const ripple = (event: MouseEvent) => {
      if (still || pausedRef.current || elapsed < INTRO) return;
      ripples = [...ripples.slice(-2), { ...locate(event), start: elapsed }]; // three at most
    };
    const leave = () => {
      pointer = null;
    };

    import("@/lib/ascii-colors").then(async ({ COLORS }) => {
      if (gone) return;
      await portrait.setColors(COLORS);
      if (gone) return;
      if (still || pausedRef.current) portrait.draw(still ? INTRO : elapsed, frame, null); // otherwise the next frame does it
    });
    // The observers first report on the next frame, when the theme class is already in place.
    sized.observe(canvas);
    inView.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("click", ripple);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      sized.disconnect();
      inView.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("click", ripple);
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
