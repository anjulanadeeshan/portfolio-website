"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { DownloadCvButton } from "./DownloadCvButton";

const NAV_HEIGHT = 64; // px: a button behind the nav bar counts as out of view

// Shows while the page's own CV button is out of view. It takes no space, so the nav links never move.
export function NavCvButton() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const button = document.querySelector("main [data-cv-button]");
    if (!button) {
      const frame = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting), { rootMargin: `-${NAV_HEIGHT}px 0px 0px` });
    observer.observe(button);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div
      inert={!shown}
      className={`absolute right-full transition-[opacity,translate,visibility] duration-200 motion-reduce:transition-none lg:mr-1 ${shown ? "" : "invisible translate-x-2 opacity-0"}`}
    >
      <DownloadCvButton placement="nav" variant="nav" />
    </div>
  );
}
