// The motion system: calm and precise, like a blueprint being drawn. Every duration and easing on the site comes from
// here. The layout puts them on <html> as CSS variables (--motion-…), so stylesheets and scripts share one source.
export const motion = {
  // Milliseconds
  fast: 150, // hover, focus, press
  base: 300, // crossfades and state changes
  slow: 500, // entrances and drawn lines
  stagger: 60, // between neighbours
  // Longer on purpose
  portrait: 1200, // random characters resolve into the face
  travel: 2400, // a dot along the lines of a diagram
  pulse: 4000, // status dots
  flow: 6000, // idle dots of a project diagram, mostly at rest
  drift: 9000, // hero nodes, one round
  marquee: 60000, // skills strip, one round
};

export const motionVars = {
  ...Object.fromEntries(Object.entries(motion).map(([name, ms]) => [`--motion-${name}`, `${ms}ms`])),
  "--motion-rise": "12px", // how far an entrance moves up
  "--motion-enter": "cubic-bezier(0.22, 1, 0.36, 1)", // entrances and drawn lines
  "--motion-change": "ease-in-out", // loops and state changes
} as React.CSSProperties;
