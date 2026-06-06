import { ImageResponse } from "next/og";

export const alt = "吴佳俊 - 运营求职作品集";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          background: "#f4f0e8",
          color: "#191917",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24 }}>
          <span>WJJ.</span>
          <span style={{ color: "#ef6a3d" }}>运营求职作品集</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: "-5px" }}>
            把用户洞察，
          </div>
          <div style={{ fontSize: 88, fontWeight: 700, color: "#ef6a3d", letterSpacing: "-5px" }}>
            变成增长结果。
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22 }}>
          <span>吴佳俊</span>
          <span>内容 · 用户 · 电商运营</span>
        </div>
      </div>
    ),
    size,
  );
}
