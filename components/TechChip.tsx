import Link from "next/link";
import { TechIconCopy } from "./TechIcon";

type Props = {
  name: string;
  lit: boolean;
  href: string;
  onActive: (active: boolean) => void;
  trace?: string; // colour of the border while lit
  iconSize?: number;
  className?: string;
  labelClassName?: string;
};

export const traceLine = "stroke-line-strong transition-[stroke] duration-200";

// A technology in a blueprint graph. Hover and focus report to the graph, which lights up the connected parts.
export function TechChip({ name, lit, href, onActive, trace = "var(--trace-blue)", iconSize = 14, className = "", labelClassName }: Props) {
  return (
    <Link
      href={href}
      onPointerEnter={() => onActive(true)}
      onPointerLeave={() => onActive(false)}
      onFocus={() => onActive(true)}
      onBlur={() => onActive(false)}
      style={{ "--trace": trace } as React.CSSProperties}
      className={`chip min-h-8 whitespace-nowrap transition-colors duration-200 ${className} ${lit ? "text-accent sm:border-[var(--trace)]" : "text-muted"}`}
    >
      <TechIconCopy name={name} size={iconSize} />
      <span className={labelClassName}>{name}</span>
    </Link>
  );
}
