"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

// The dot of the "AN." logo: a small way to the Contact section, where the availability is.
export function LogoDot({ onClick }: { onClick: () => void }) {
  const [tip, setTip] = useState(false);

  useEffect(() => {
    if (!tip) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setTip(false);
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [tip]);

  return (
    <Link
      href="/#contact"
      aria-label={site.availability}
      onClick={() => {
        setTip(false);
        onClick();
      }}
      onPointerEnter={(e) => setTip(e.pointerType === "mouse")}
      onPointerLeave={() => setTip(false)}
      onFocus={(e) => setTip(e.currentTarget.matches(":focus-visible"))}
      onBlur={() => setTip(false)}
      className="relative -mr-3.5 inline-flex h-11 items-center pr-3.5 text-signal transition-colors duration-200 hover:text-(--trace-green) focus-visible:text-(--trace-green) motion-reduce:transition-none"
    >
      .
      {tip && <span aria-hidden className="chip absolute top-full left-0 whitespace-nowrap text-fg">{site.availability}</span>}
    </Link>
  );
}
