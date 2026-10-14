import { ImageResponse } from "next/og";
import { ogSize } from "@/lib/site";


/* Social card rendered at build time. Same palette as the site: dark panel,
 * teal accent, the warm personal point. */
export function ogCard({ kicker, title }: { kicker: string; title: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0F1216", color: "#E6E8EC" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 30, fontWeight: 700 }}>
          <div style={{ width: 22, height: 22, borderRadius: 11, background: "#B55239" }} />
          Jackson Ochoa
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 30, color: "#00E5CC", letterSpacing: 2, textTransform: "uppercase" }}>{kicker}</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 950 }}>{title}</div>
        </div>
        <div style={{ fontSize: 26, color: "#9AA1AB" }}>jacksonochoa.page</div>
      </div>
    ),
    ogSize,
  );
}
