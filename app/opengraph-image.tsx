import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "GOOVI – Every Moment Deserves a Greeting";
export default function Image() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#F2EAF9,#FCEAF3)", color: "#542080" }}>
      <div style={{ fontSize: 150, fontWeight: 900 }}>GOOVI</div>
      <div style={{ fontSize: 44, color: "#C72D75", marginTop: 10 }}>Every Moment Deserves a Greeting.</div>
      <div style={{ width: 280, height: 6, background: "#D9A441", marginTop: 30 }} />
    </div>), size);
}
