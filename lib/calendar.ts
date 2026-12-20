import { createClient } from "@supabase/supabase-js";
export type Ev = { name: string; date: string; kind: string; description?: string };
export const COUNTRIES: Record<string, string> = { IN: "India", US: "United States", GB: "United Kingdom", AE: "UAE", AU: "Australia", CA: "Canada", SG: "Singapore" };
// Dates are never hardcoded: they come from Calendarific (verified holiday API) and/or the admin-managed `festivals` table.
export async function getEvents(year: number, country: string): Promise<{ events: Ev[]; sources: string[] }> {
  const events: Ev[] = []; const sources: string[] = [];
  const key = process.env.CALENDARIFIC_API_KEY;
  if (key) {
    try {
      const r = await fetch(`https://calendarific.com/api/v3/holidays?api_key=${key}&country=${country}&year=${year}`, { next: { revalidate: 86400 } });
      if (r.ok) { const j = await r.json(); for (const h of j.response?.holidays ?? []) events.push({ name: h.name, date: String(h.date?.iso).slice(0, 10), kind: h.type?.[0] ?? "Holiday", description: h.description }); sources.push("Calendarific"); }
    } catch { /* source unavailable; fall through */ }
  }
  const u = process.env.NEXT_PUBLIC_SUPABASE_URL, k = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (u && k) {
    try {
      const { data } = await createClient(u, k).from("festivals").select("name,event_date,kind,description").gte("event_date", `${year}-01-01`).lte("event_date", `${year}-12-31`).or(`country.eq.${country},country.is.null`);
      (data ?? []).forEach((d) => events.push({ name: d.name, date: d.event_date, kind: d.kind ?? "Festival", description: d.description ?? undefined }));
      if (data?.length) sources.push("GOOVI editors");
    } catch { /* ignore */ }
  }
  events.sort((a, b) => a.date.localeCompare(b.date));
  return { events, sources };
}
