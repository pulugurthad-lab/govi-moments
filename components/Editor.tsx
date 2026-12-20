"use client";
import { useEffect, useRef, useState } from "react";
const SIZES: Record<string, [number, number]> = {
  "WhatsApp / Story 9:16": [1080, 1920], "Instagram Post 1:1": [1080, 1080], "Facebook 4:5": [1080, 1350], "Landscape 16:9": [1920, 1080], "A4 print": [2480, 3508],
};
const FONTS = ["Playfair Display, Georgia, serif", "Great Vibes, cursive", "Inter, Arial, sans-serif", "Noto Sans Telugu, sans-serif", "Noto Sans Devanagari, sans-serif"];
export default function Editor({ template, message, c1 = "#F2EAF9", c2 = "#FCEAF3", ink = "#542080" }: { template: string; message?: string; c1?: string; c2?: string; ink?: string }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState("Instagram Post 1:1");
  const [name, setName] = useState("");
  const [msg, setMsg] = useState(message ? message : template ? `Warm wishes! (${template})` : "Wishing you joy today and always.");
  const [font, setFont] = useState(FONTS[1]);
  const [color, setColor] = useState(ink);
  const [fs, setFs] = useState(110);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [tick, setTick] = useState(0);
  useEffect(() => { document.fonts.load(`40px ${font}`, msg).then(() => setTick((t) => t + 1)).catch(() => {}); }, [font, msg]);
  useEffect(() => {
    const c = cv.current; if (!c) return;
    const [w, h] = SIZES[size]; c.width = w; c.height = h;
    const x = c.getContext("2d")!;
    const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, c1); g.addColorStop(1, c2);
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.strokeStyle = "#D9A441"; x.lineWidth = w * 0.012; x.strokeRect(w * 0.04, w * 0.04, w * 0.92, h - w * 0.08);
    let top = h * 0.12;
    if (img) {
      const s = Math.min(w * 0.7, h * 0.4), r = Math.max(s / img.width, s / img.height);
      x.save(); x.beginPath(); x.arc(w / 2, top + s / 2, s / 2, 0, Math.PI * 2); x.clip();
      x.drawImage(img, w / 2 - (img.width * r) / 2, top + s / 2 - (img.height * r) / 2, img.width * r, img.height * r); x.restore();
      x.strokeStyle = "#D9A441"; x.lineWidth = 10; x.beginPath(); x.arc(w / 2, top + s / 2, s / 2, 0, Math.PI * 2); x.stroke();
      top += s + h * 0.05;
    } else top = h * 0.3;
    x.fillStyle = color; x.textAlign = "center";
    const px = fs * (w / 1080);
    x.font = `${px}px ${font}`;
    const lines: string[] = []; let cur = "";
    msg.split(" ").forEach((wd) => { const t = cur ? cur + " " + wd : wd; if (x.measureText(t).width > w * 0.78 && cur) { lines.push(cur); cur = wd; } else cur = t; });
    if (cur) lines.push(cur);
    lines.forEach((l, i) => x.fillText(l, w / 2, top + px * 1.2 * (i + 1)));
    if (name) { x.font = `${px * 1.15}px ${font}`; x.fillStyle = "#C72D75"; x.fillText(name, w / 2, top + px * 1.2 * (lines.length + 2)); }
    x.font = `${w * 0.025}px Inter, sans-serif`; x.fillStyle = "#35104F99"; x.fillText("Made with GOOVI", w / 2, h - w * 0.07);
  }, [size, name, msg, font, color, fs, img, tick, c1, c2]);
  const upload = (f?: File) => { if (!f) return; const i = new Image(); i.onload = () => setImg(i); i.src = URL.createObjectURL(f); };
  const dl = (type: "png" | "jpeg") => cv.current?.toBlob((b) => { if (!b) return; const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = `goovi-card.${type === "png" ? "png" : "jpg"}`; a.click(); }, `image/${type}`, 0.95);
  const [link, setLink] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const share = () => { setBusy(true); setErr(""); cv.current?.toBlob(async (b) => { try { if (!b) throw new Error("Could not read the card"); const f = new FormData(); f.append("image", b, "card.jpg"); f.append("message", msg.slice(0, 500)); const r = await fetch("/api/share", { method: "POST", body: f }); const j = await r.json(); if (!r.ok) throw new Error(j.error || "Share failed"); setLink(j.url); } catch (e) { setErr((e as Error).message); } finally { setBusy(false); } }, "image/jpeg", 0.85); };
  const lab = "block text-sm font-semibold text-purple mb-1";
  const inp = "w-full rounded-lg border border-purple/20 px-3 py-2";
  return (
    <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
      <div className="space-y-4">
        <div><label className={lab} htmlFor="sz">Size</label><select id="sz" className={inp} value={size} onChange={(e) => setSize(e.target.value)}>{Object.keys(SIZES).map((s) => <option key={s}>{s}</option>)}</select></div>
        <div><label className={lab} htmlFor="ph">Photo</label><input id="ph" type="file" accept="image/*" onChange={(e) => upload(e.target.files?.[0])} /></div>
        <div><label className={lab} htmlFor="nm">Name</label><input id="nm" className={inp} value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div><label className={lab} htmlFor="ms">Message</label><textarea id="ms" rows={3} className={inp} value={msg} onChange={(e) => setMsg(e.target.value)} /></div>
        <div className="flex gap-3">
          <div className="flex-1"><label className={lab} htmlFor="fn">Font</label><select id="fn" className={inp} value={font} onChange={(e) => setFont(e.target.value)}>{FONTS.map((f) => <option key={f} value={f}>{f.split(",")[0]}</option>)}</select></div>
          <div><label className={lab} htmlFor="cl">Color</label><input id="cl" type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-10 w-14" /></div>
        </div>
        <div><label className={lab} htmlFor="fs">Text size</label><input id="fs" type="range" min={50} max={200} value={fs} onChange={(e) => setFs(+e.target.value)} className="w-full" /></div>
        <div className="flex gap-3">
          <button onClick={() => dl("png")} className="rounded-xl bg-purple px-5 py-3 font-semibold text-white">Download PNG</button>
          <button onClick={() => dl("jpeg")} className="rounded-xl border-2 border-gold px-5 py-3 font-semibold text-purple">JPG</button>
        </div>
        <button onClick={share} disabled={busy} className="w-full rounded-xl bg-gradient-to-r from-magenta to-purple px-5 py-3 font-semibold text-white disabled:opacity-60">{busy ? "Creating link..." : "Share online free"}</button>
        {err && <p role="alert" className="text-sm text-magenta">{err}</p>}
        {link && <div className="rounded-xl bg-lavender p-3 text-sm"><input readOnly value={link} className={inp} onFocus={(e) => e.target.select()} aria-label="Share link" /><div className="mt-2 flex gap-4 font-semibold"><button onClick={() => navigator.clipboard.writeText(link)} className="text-purple">Copy link</button><a href={`https://wa.me/?text=${encodeURIComponent(link)}`} target="_blank" rel="noopener noreferrer" className="text-magenta">WhatsApp</a></div></div>}
        <p className="text-xs">Subscriber gating and watermark-free HD arrive in Phase 5.</p>
      </div>
      <div className="flex justify-center rounded-3xl bg-lavender p-5"><canvas ref={cv} className="max-h-[80vh] max-w-full rounded-xl shadow-xl" aria-label="Card preview" /></div>
    </div>
  );
}
