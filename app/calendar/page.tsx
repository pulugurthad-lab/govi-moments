import Link from "next/link";
import { getEvents, COUNTRIES } from "@/lib/calendar";
export const metadata = { title: "Celebration Calendar – GOOVI", description: "Festivals, holidays and special days by country, with a greeting card for each." };
export const revalidate = 3600;
export default async function Calendar({ searchParams: sp }: { searchParams: Promise<{ c?: string; m?: string; q?: string }> }) {
  const searchParams = await sp;
  const country = searchParams.c && COUNTRIES[searchParams.c] ? searchParams.c : "IN";
  const now = new Date();
  const m = /^\d{4}-\d{2}$/.test(searchParams.m ?? "") ? searchParams.m! : now.toISOString().slice(0, 7);
  const [y, mo] = m.split("-").map(Number); const q = (searchParams.q ?? "").toLowerCase();
  const { events, sources } = await getEvents(y, country);
  const inMonth = events.filter((e) => e.date.startsWith(m) && e.name.toLowerCase().includes(q));
  const first = new Date(Date.UTC(y, mo - 1, 1)).getUTCDay(), days = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const shift = (d: number) => { const t = new Date(Date.UTC(y, mo - 1 + d, 1)); return t.toISOString().slice(0, 7); };
  const href = (mm: string) => `/calendar?c=${country}&m=${mm}${q ? `&q=${q}` : ""}`;
  const title = new Date(Date.UTC(y, mo - 1, 1)).toLocaleString("en", { month: "long", year: "numeric", timeZone: "UTC" });
  const f = "rounded-lg border border-purple/20 px-3 py-2";
  return (
    <main className="mx-auto max-w-5xl px-5 pt-12">
      <h1 className="font-serif text-4xl font-black text-purple">Celebration calendar</h1>
      <form className="mt-5 flex flex-wrap gap-3" action="/calendar">
        <select name="c" defaultValue={country} aria-label="Country" className={f}>{Object.entries(COUNTRIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        <input type="hidden" name="m" value={m} />
        <input name="q" defaultValue={searchParams.q} placeholder="Search events" aria-label="Search events" className={f} />
        <button className="rounded-xl bg-purple px-5 py-2 font-semibold text-white">Apply</button>
      </form>
      {sources.length === 0 && <p role="status" className="mt-5 rounded-2xl bg-blush p-4 text-sm">No calendar source is connected yet. Set CALENDARIFIC_API_KEY, or add rows to the Supabase festivals table.</p>}
      <div className="mt-8 flex items-center justify-between"><Link href={href(shift(-1))} className="font-semibold text-magenta">Previous</Link><h2 className="font-serif text-2xl font-bold text-purple">{title}</h2><Link href={href(shift(1))} className="font-semibold text-magenta">Next</Link></div>
      <div className="mt-4 overflow-x-auto"><div className="grid min-w-[560px] grid-cols-7 gap-1 text-xs">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <div key={d} className="p-1 text-center font-semibold">{d}</div>)}
        {Array.from({ length: first }, (_, i) => <div key={`b${i}`} />)}
        {Array.from({ length: days }, (_, i) => { const d = `${m}-${String(i + 1).padStart(2, "0")}`; const ev = events.filter((e) => e.date === d); return (
          <div key={d} className={`min-h-16 rounded-lg border p-1 ${ev.length ? "border-gold bg-blush" : "border-purple/10"}`}><span className="font-semibold">{i + 1}</span>{ev.slice(0, 2).map((e) => <p key={e.name} className="truncate text-[11px] text-magenta">{e.name}</p>)}</div>); })}
      </div></div>
      <ul className="mt-8 space-y-3">
        {inMonth.map((e) => (
          <li key={e.date + e.name} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-lavender p-4">
            <div><p className="font-semibold text-purple">{e.name}</p><p className="text-sm">{e.date} · {e.kind}</p></div>
            <Link href={`/create?t=${encodeURIComponent(e.name)}`} className="rounded-lg bg-purple px-4 py-2 text-sm font-semibold text-white">Create a card</Link>
          </li>))}
      </ul>
      {sources.length > 0 && inMonth.length === 0 && <p className="mt-6">No events this month for these filters.</p>}
      {sources.length > 0 && <p className="mt-6 text-xs">Source: {sources.join(", ")}. Religious dates can differ by region; verify locally.</p>}
    </main>
  );
}
