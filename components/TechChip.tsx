import Link from "next/link";
import { TechIconCopy } from "./TechIcon";

type Props = {
  name: string;
  lit: boolean;
  href?: string; // without a link the chip is a button, which a tap keeps highlighted
  pressed?: boolean;
  onActive: (active: boolean) => void;
  trace?: string; // colour of the border while lit
  iconSize?: number;
  className?: string;
  labelClassName?: string;
};

export const traceLine = "stroke-line-strong transition-[stroke] duration-200";

// A technology in a blueprint graph. Hover and focus report to the graph, which lights up the connected parts.
export function TechChip({ name, lit, href, pressed, onActive, trace = "var(--trace-blue)", iconSize = 14, className = "", labelClassName }: Props) {
  const content = (
    <>
      <TechIconCopy name={name} size={iconSize} />
      <span className={labelClassName}>{name}</span>
    </>
  );
  const shared = {
    onFocus: () => onActive(true),
    onBlur: () => onActive(false),
    style: { "--trace": trace } as React.CSSProperties,
  };
  const look = `chip min-h-8 whitespace-nowrap transition-colors duration-200 ${className}`;

  if (href) {
    return (
      <Link
        {...shared}
        href={href}
        onPointerEnter={() => onActive(true)}
        onPointerLeave={() => onActive(false)}
        className={`${look} ${lit ? "text-accent sm:border-[var(--trace)]" : "text-muted"}`}
      >
        {content}
      </Link>
    );
  }
  return (
    <button
      {...shared}
      type="button"
      aria-pressed={pressed}
      onPointerEnter={(e) => e.pointerType !== "touch" && onActive(true)}
      onPointerLeave={(e) => e.pointerType !== "touch" && onActive(false)}
      onClick={() => onActive(true)}
      className={`${look} ${lit ? "border-[var(--trace)] text-accent" : "text-muted"}`}
    >
      {content}
    </button>
  );
}
