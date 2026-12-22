import { site } from "@/content/site";

export function StatusChip() {
  return (
    <p className="chip text-fg">
      <span aria-hidden className="trace-dot size-1.5 rounded-full bg-[var(--trace-green)]" />
      {site.heroStatus}
    </p>
  );
}
