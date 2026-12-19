// Decorative trace particles and labels behind the hero, made with CSS only.
// The labels are technologies already named in the tagline. Motion stops for reduced motion (see globals.css).
const dots = [
  { className: "left-[50%] top-[9%]", color: "var(--trace-blue)", delay: 0 },
  { className: "left-[5%] top-[16%] max-sm:hidden", color: "var(--trace-lilac)", delay: 1.2 },
  { className: "right-[9%] top-[48%] max-sm:hidden", color: "var(--trace-coral)", delay: 2.1 },
  { className: "left-[47%] bottom-[10%]", color: "var(--trace-green)", delay: 0.7 },
  { className: "left-[3%] bottom-[22%] max-sm:hidden", color: "var(--trace-blue)", delay: 2.8 },
  { className: "right-[30%] bottom-[6%] max-sm:right-[12%]", color: "var(--signal)", delay: 1.7 },
];

const labels = [
  { text: "Next.js", color: "var(--trace-blue)", className: "right-[4%] top-4" },
  { text: "TypeScript", color: "var(--trace-green)", className: "right-[4%] bottom-4" },
];

export function HeroTrace() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map(({ className, color, delay }) => (
        <span
          key={className}
          className={`trace-dot absolute size-1.5 rounded-full ${className}`}
          style={{ background: color, animationDelay: `${delay}s` }}
        />
      ))}
      {labels.map(({ text, color, className }) => (
        <div key={text} className={`absolute hidden items-center lg:flex ${className}`}>
          <span className="trace-dot size-1.5 rounded-full" style={{ background: color }} />
          <span className="h-px w-10 bg-line-strong" />
          <span className="chip">{text}</span>
        </div>
      ))}
    </div>
  );
}
