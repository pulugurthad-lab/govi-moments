import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { SITE } from "@/lib/data";
export const runtime = "nodejs";
const hits = new Map<string, { n: number; t: number }>(); // per-instance; use Upstash/Cloudflare rate limiting in production
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  const now = Date.now(); const h = hits.get(ip);
  if (h && now - h.t < 60_000) { if (h.n >= 10) return NextResponse.json({ error: "Too many shares. Try again in a minute." }, { status: 429 }); h.n++; } else hits.set(ip, { n: 1, t: now });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: "Sharing is not configured yet." }, { status: 503 });
  const form = await req.formData(); const file = form.get("image");
  if (!(file instanceof File) || !["image/jpeg", "image/png"].includes(file.type) || file.size > 4_000_000)
    return NextResponse.json({ error: "Upload a JPG or PNG under 4 MB." }, { status: 400 });
  const message = String(form.get("message") ?? "").slice(0, 500);
  const id = crypto.randomUUID().replace(/-/g, "").slice(0, 12);
  const sb = createClient(url, key, { auth: { persistSession: false } });
  const path = `${id}.${file.type === "image/png" ? "png" : "jpg"}`;
  const up = await sb.storage.from("cards").upload(path, file, { contentType: file.type });
  if (up.error) return NextResponse.json({ error: "Could not save the card." }, { status: 500 });
  const image_url = sb.storage.from("cards").getPublicUrl(path).data.publicUrl;
  const ins = await sb.from("shared_cards").insert({ id, image_url, message });
  if (ins.error) return NextResponse.json({ error: "Could not create the link." }, { status: 500 });
  return NextResponse.json({ id, url: `${SITE}/c/${id}` });
}
