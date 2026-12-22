"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Colombo", hour: "2-digit", minute: "2-digit" });
const subscribe = (update: () => void) => {
  const timer = setInterval(update, 5000);
  return () => clearInterval(timer);
};

// Availability and the current time in Sri Lanka. The server cannot know the visitor's "now", so it sends dashes.
export function StatusChip() {
  const time = useSyncExternalStore(subscribe, () => clock.format(new Date()), () => "--:--");
  return (
    <p className="chip flex-wrap justify-center gap-y-0 text-fg max-sm:text-[0.6875rem]">
      <span className="inline-flex items-center gap-2">
        <span aria-hidden className="trace-dot size-1.5 rounded-full bg-[var(--trace-green)]" />
        {site.availability}
      </span>
      <span className="text-muted">
        Sri Lanka <time className="tabular-nums">{time}</time>
      </span>
    </p>
  );
}
