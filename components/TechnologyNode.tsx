import { Database, FileQuestion, FileText, LayoutDashboard, Mail, MonitorSmartphone, Server, ShieldCheck, Store, Warehouse, type LucideIcon } from "lucide-react";
import { mainTools } from "@/content/skills";
import type { DiagramNode } from "@/content/stack";
import { TechIconCopy } from "./TechIcon";

// Parts of a project that are not technologies with a logo.
const parts: Record<string, LucideIcon> = {
  Storefront: Store,
  Admin: LayoutDashboard,
  VPS: Server,
  Subscribe: Mail,
  "Data files": FileText,
  "Product data": Database,
  "Not found": FileQuestion,
  "Cashier POS": MonitorSmartphone,
  "Role guards": ShieldCheck,
  "Other screens": Warehouse,
};

type Props = {
  node: DiagramNode;
  state: "lit" | "dim" | "";
  selected: boolean;
  main: boolean; // give the primary stack more weight
} & Pick<React.ComponentProps<"button">, "onPointerEnter" | "onPointerLeave" | "onFocus" | "onBlur" | "onClick">;

export function TechnologyNode({ node: { name, note, mine }, state, selected, main, ...events }: Props) {
  const Part = parts[name];
  const strong = main && mainTools.includes(name);
  return (
    <button
      type="button"
      aria-pressed={selected}
      {...events}
      className={`arch-node flex h-11 w-full cursor-pointer items-center gap-1.5 rounded-[4px] border bg-surface px-1.5 sm:gap-2 sm:px-2 text-left ${state && `is-${state}`} ${selected ? "is-selected" : ""} ${strong ? "is-main" : ""} ${mine ? "is-mine" : ""}`}
    >
      {Part ? <Part size={16} strokeWidth={1.5} aria-hidden className="shrink-0" /> : <TechIconCopy name={name} size={strong ? 18 : 15} />}
      <span className="min-w-0 leading-tight">
        <span className="block font-mono text-[0.6875rem] whitespace-nowrap min-[22rem]:text-xs">{name}</span>
        {note && <span className="block truncate text-[0.6875rem] text-muted">{note}{mine && <span className="sr-only">, my work</span>}</span>}
      </span>
    </button>
  );
}
