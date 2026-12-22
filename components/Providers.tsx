"use client";

import { ThemeProvider } from "next-themes";
import { openAtSection } from "@/lib/sections";

// These scripts only have to run in the page the server sends. When React builds them again in the browser they could
// not run anyway and React would warn ("1 Issue" in development), so there they are marked as plain data.
const scriptProps = typeof window === "undefined" ? undefined : { type: "application/json" };

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} scriptProps={scriptProps}>
      {children}
      <script {...scriptProps} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: openAtSection }} />
    </ThemeProvider>
  );
}
