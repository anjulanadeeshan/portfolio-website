"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Certificate } from "@/content/certificates";

// Hover or keyboard focus shows the certificate; a tap on the row opens and closes it.
export function CertificateLedger({ certificates }: { certificates: Certificate[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="mt-8 border-t border-(--wire)">
      {certificates.map(({ title, issuer, year, verifyUrl, image }, i) => (
        <li
          key={title + issuer}
          className="relative grid grid-cols-[1fr_auto] items-center gap-x-4 border-b border-(--wire) lg:grid-cols-[1fr_7rem]"
          onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
          onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
        >
          <button
            type="button"
            aria-expanded={open === i}
            aria-controls={`certificate-${i}`}
            onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOpen(i)}
            onClick={(e) => (e.nativeEvent as PointerEvent).pointerType !== "mouse" && setOpen(open === i ? null : i)}
            className="grid min-h-14 cursor-pointer gap-x-6 gap-y-0.5 py-3 text-left sm:grid-cols-[11rem_1fr_4rem] sm:items-center"
          >
            <span className="font-mono text-xs text-muted">{issuer}</span>
            <span className={open === i ? "text-accent" : ""}>{title}</span>
            <span className="font-mono text-xs text-muted">{year}</span>
          </button>
          <a href={verifyUrl} aria-label={`Verify ${title}`} className="inline-flex min-h-11 items-center justify-end gap-1 text-sm font-medium text-accent hover:underline">
            Verify <ArrowUpRight size={14} aria-hidden />
          </a>
          <div
            id={`certificate-${i}`}
            hidden={open !== i}
            className="appear node-box is-strong relative col-span-full mb-4 aspect-[7/5] w-full max-w-sm overflow-hidden lg:absolute lg:top-full lg:right-28 lg:z-10 lg:mb-0 lg:w-80"
          >
            {open === i && <Image src={image} alt={`${title} certificate from ${issuer}`} fill sizes="24rem" className="object-contain p-2" />}
          </div>
        </li>
      ))}
    </ul>
  );
}
