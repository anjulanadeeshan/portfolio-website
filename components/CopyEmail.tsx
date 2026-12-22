"use client";

import { Copy } from "lucide-react";
import { site } from "@/content/site";
import { toast } from "@/lib/toast";

async function copy() {
  try {
    await navigator.clipboard.writeText(site.email);
    toast({ topic: "copy", code: "COPIED", message: "Email copied" });
  } catch {
    toast({ topic: "copy", tone: "error", code: "COPY FAILED", message: `The browser blocked copying. Select the address instead: ${site.email}`, onRetry: copy });
  }
}

export function CopyEmail() {
  return (
    <button type="button" onClick={copy} aria-label="Copy email address" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-[4px] text-muted hover:text-accent">
      <Copy size={16} aria-hidden />
    </button>
  );
}
