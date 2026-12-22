"use client";

import { track } from "@vercel/analytics";
import { Download } from "lucide-react";
import { hasCv, site } from "@/content/site";
import { toast } from "@/lib/toast";

const styles = {
  primary: "btn btn-primary",
  outline: "btn btn-outline",
  // Only an icon on small screens
  nav: "inline-flex size-11 items-center justify-center gap-2 rounded-md text-muted hover:bg-bg-alt hover:text-fg lg:h-9 lg:w-auto lg:whitespace-nowrap lg:border lg:border-line-strong lg:px-3 lg:text-sm lg:font-medium lg:text-fg lg:hover:border-muted",
};

type Props = {
  placement: string;
  variant?: keyof typeof styles;
};

export function DownloadCvButton({ placement, variant = "primary" }: Props) {
  if (!hasCv) return null;
  return (
      <a
        href={site.cv.path}
        download={site.cv.fileName}
        onClick={() => {
          track("cv_download", { placement });
          toast({ topic: "cv", code: "DOWNLOAD", message: "CV downloading" });
        }}
        data-cv-button
        className={styles[variant]}
      >
        <Download size={variant === "nav" ? 18 : 16} aria-hidden />
        <span className={variant === "nav" ? "max-lg:sr-only" : undefined}>Download CV</span>
      </a>
  );
}
