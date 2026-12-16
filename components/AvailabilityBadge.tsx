import { site } from "@/content/site";

export function AvailabilityBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-fg">
      <span aria-hidden className="size-2 rounded-full bg-cyan" />
      {site.availability}
    </span>
  );
}
