// Decorative 3D background made with CSS transforms only, so it ships no JavaScript.
// Motion stops for visitors who prefer reduced motion (see globals.css).
const cubes = [
  { size: 90, className: "left-[46%] top-[8%] max-sm:left-[76%] max-sm:top-0 max-sm:scale-50", duration: 26 },
  { size: 56, className: "right-[5%] bottom-[14%]", duration: 19 },
  { size: 38, className: "left-[4%] bottom-[10%] max-sm:hidden", duration: 22 },
];

const faces = ["", "rotateY(90deg)", "rotateY(180deg)", "rotateY(-90deg)", "rotateX(90deg)", "rotateX(-90deg)"];

export function Hero3D() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="floor-3d" />
      {cubes.map(({ size, className, duration }) => (
        <div key={size} className={`absolute [perspective:600px] ${className}`} style={{ width: size, height: size }}>
          <div className="cube-3d" style={{ animationDuration: `${duration}s` }}>
            {faces.map((turn) => (
              <span key={turn} style={{ transform: `${turn} translateZ(${size / 2}px)` }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
