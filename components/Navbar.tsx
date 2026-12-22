"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { LogoDot } from "./LogoDot";
import { NavCvButton } from "./NavCvButton";
import { ThemeToggle } from "./ThemeToggle";

// label, link, id of the home page section it highlights
const links = [
  ["About", "/#about", "about"],
  ["Stack", "/#stack", "stack"],
  ["Projects", "/projects", "projects"],
  ["Experience", "/#experience", "experience"],
  ["Contact", "/#contact", "contact"],
];

function useActiveSection() {
  const pathname = usePathname();
  const [active, setActive] = useState("");
  useEffect(() => {
    if (pathname !== "/") return;
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      let current = "";
      for (const [, , id] of links) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= window.innerHeight * 0.4) current = id;
      }
      setActive(atBottom ? "contact" : current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);
  if (pathname.startsWith("/projects")) return "projects";
  return pathname === "/" ? active : "";
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const pathname = usePathname();

  // On the home page the link would only change the address, so scroll to the hero ourselves.
  const goHome = (e: React.MouseEvent) => {
    setOpen(false);
    if (pathname !== "/" || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0 });
  };

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between gap-3">
        <div className="flex items-center font-mono text-lg font-medium">
          <Link href="/" onClick={goHome} className="-ml-2 inline-flex min-h-11 items-center pl-2" aria-label={`AN, ${site.name}, home`}>
            AN
          </Link>
          <LogoDot onClick={() => setOpen(false)} />
        </div>
        <ul className="hidden gap-1 text-sm md:flex">
          {links.map(([label, href, id]) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={active === id ? "location" : undefined}
                className="rounded-md px-3 py-1.5 text-muted hover:bg-bg-alt hover:text-fg aria-[current]:bg-bg-alt aria-[current]:font-medium aria-[current]:text-fg"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="relative -mr-3 flex items-center md:mr-0">
          <NavCvButton />
          <ThemeToggle />
          <button
            type="button"
            className="grid size-11 place-items-center rounded-md text-muted hover:bg-bg-alt hover:text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="shell space-y-1 pb-4 md:hidden">
          {links.map(([label, href, id]) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={active === id ? "location" : undefined}
                className="block rounded-md px-3 py-2 aria-[current]:bg-bg-alt aria-[current]:font-medium"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
