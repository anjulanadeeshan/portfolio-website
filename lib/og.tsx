import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

export function ogImage(title: string, subtitle: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0f172a", color: "#e2e8f0" }}>
        <div style={{ fontSize: 30, color: "#22d3ee" }}>{site.name}</div>
        <div style={{ fontSize: 72, marginTop: 20 }}>{title}</div>
        <div style={{ fontSize: 34, marginTop: 24, color: "#a3b1c6" }}>{subtitle}</div>
      </div>
    ),
    ogSize,
  );
}
