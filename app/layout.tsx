import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono, Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Providers } from "@/components/Providers";
import { SectionLinks } from "@/components/SectionLinks";
import { Spotlight } from "@/components/Spotlight";
import { Toaster } from "@/components/Toaster";
import { site } from "@/content/site";
import { motionVars } from "@/lib/motion";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "optional" });
// No adjusted fallback here: it is based on Arial, which is not monospaced and breaks the ASCII portrait.
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", preload: false, display: "optional", adjustFontFallback: false });
const heading = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "optional" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description: site.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${heading.variable}`} style={motionVars} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>
          <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
          <Spotlight />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <Toaster />
          <SectionLinks />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
