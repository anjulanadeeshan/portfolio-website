"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { isHome, sections } from "@/lib/sections";

// Opens /contact at its section while the page loads. After a reload the browser restores the position itself.
const openAtSection = `(function(){var n=performance.getEntriesByType("navigation")[0];if(n&&n.type!=="navigate")return;var s=location.pathname.slice(1);if(${JSON.stringify(sections)}.indexOf(s)<0)return;var e=document.getElementById(s);if(e)e.scrollIntoView({behavior:"instant"})})()`;

function goTo(id: string, behavior: ScrollBehavior) {
  if (!id) return window.scrollTo({ top: 0, behavior });
  const section = document.getElementById(id);
  if (!section) return;
  section.scrollIntoView({ behavior });
  // The next Tab continues from here, as it does after a # link.
  section.tabIndex = -1;
  section.style.outline = "none";
  section.focus({ preventScroll: true });
}

// Makes links to home page sections scroll there and keeps # out of the address.
export function SectionLinks() {
  const pathname = usePathname();
  const pending = useRef<string | null>(null); // the section to open once the home page is there

  useEffect(() => {
    // Old links such as /#contact still work and get the clean address.
    const id = window.location.hash.slice(1);
    if (window.location.pathname === "/" && sections.includes(id)) window.history.replaceState(null, "", `/${id}`);

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.("a");
      if (!link || link.target || link.hasAttribute("download") || link.origin !== window.location.origin) return;
      const { pathname: path, hash } = link;
      const here = window.location.pathname;
      const top = hash === "#top" && path === here;
      pending.current = null;
      if (!top && !isHome(path)) return;
      if (!top && !isHome(here)) {
        pending.current = path.slice(1); // Next.js opens the home page first
        return;
      }
      if (hash && !top && !document.getElementById(hash.slice(1))) return;
      e.preventDefault();
      // A # link to a section without its own address leaves the address as it is.
      const next = top && isHome(here) ? "/" : path;
      if (next !== here && (top || !hash)) window.history.pushState(null, "", next);
      // Wait for a closing menu, which moves the page.
      requestAnimationFrame(() => goTo(top ? "" : hash.slice(1) || path.slice(1), "smooth"));
    };
    window.addEventListener("click", onClick, true); // before the link itself reacts
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (pending.current && isHome(pathname)) goTo(pending.current, "instant");
    pending.current = null;
  }, [pathname]);

  return <script dangerouslySetInnerHTML={{ __html: openAtSection }} />;
}
