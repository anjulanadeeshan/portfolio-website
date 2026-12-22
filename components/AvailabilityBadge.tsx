import { site } from "@/content/site";

export function AvailabilityBadge() {
  return (
    <span className="chip text-fg">
      <span aria-hidden className="trace-dot size-1.5 rounded-full bg-[var(--trace-green)]" />
      {site.availability}
    </span>
  );
}
