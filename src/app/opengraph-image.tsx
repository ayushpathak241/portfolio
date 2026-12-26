import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "../../content/profile";

export const alt = `${profile.name}, ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const memoji = `data:image/png;base64,${await readFile(join(process.cwd(), "public/avatar/still.png"), "base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: 80, background: "#fff", color: "#111" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 40 }}>{`Hey, I'm ${profile.name} 👋`}</div>
          <div style={{ fontSize: 76, fontWeight: 700, maxWidth: 620, lineHeight: 1.1, marginTop: 12 }}>{profile.headline}</div>
          <div style={{ fontSize: 30, color: "#666", marginTop: 28 }}>Ask me anything about my work</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={memoji} width={420} height={420} alt="" />
      </div>
    ),
    size,
  );
}
