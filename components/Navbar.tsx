"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { DownloadCvButton } from "./DownloadCvButton";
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
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between gap-3">
        <Link href="/" className="font-mono font-medium" aria-label={`AN. ${site.name}, home`}>
          AN<span className="text-signal">.</span>
        </Link>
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
        <div className="flex items-center gap-2">
          <DownloadCvButton placement="navbar" />
          <ThemeToggle />
          <button
            type="button"
            className="rounded-md p-2 hover:bg-bg-alt md:hidden"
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
