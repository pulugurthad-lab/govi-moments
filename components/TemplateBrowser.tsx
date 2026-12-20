"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { templates, STYLES } from "@/lib/templates";
import { SITE } from "@/lib/data";
export default function TemplateBrowser() {
  const [cat, setCat] = useState(""); const [style, setStyle] = useState(""); const [q, setQ] = useState("");
  const list = useMemo(() => templates.filter((t) => (!cat || t.cat === cat) && (!style || t.style === style) && t.title.toLowerCase().includes(q.toLowerCase())), [cat, style, q]);
  const f = "rounded-lg border border-purple/20 px-3 py-2";
  return (
    <>
      <div className="flex flex-wrap gap-3">
        <input aria-label="Search templates" placeholder="Search templates" className={f} value={q} onChange={(e) => setQ(e.target.value)} />
        <select aria-label="Category" className={f} value={cat} onChange={(e) => setCat(e.target.value)}><option value="">All categories</option><option value="birthday">Birthday</option><option value="anniversary">Anniversary</option><option value="festivals">Festivals</option></select>
        <select aria-label="Style" className={f} value={style} onChange={(e) => setStyle(e.target.value)}><option value="">All styles</option>{Object.keys(STYLES).map((s) => <option key={s}>{s}</option>)}</select>
        <p className="self-center text-sm">{list.length} templates</p>
      </div>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((t) => (
          <li key={t.id} className="overflow-hidden rounded-3xl border border-purple/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="grid h-44 place-items-center text-center" style={{ background: `linear-gradient(135deg,${t.c1},${t.c2})`, color: t.ink }}>
              <div><div className="text-3xl">{t.emoji}</div><div className="font-script text-3xl">{t.title}</div></div>
            </div>
            <div className="p-4"><p className="text-sm font-semibold text-purple">{t.style}</p>
              <div className="mt-3 flex items-center justify-between">
                <Link href={`/create?tpl=${t.id}&t=${encodeURIComponent(t.title)}`} className="rounded-lg bg-purple px-4 py-2 text-sm font-semibold text-white">Customize</Link>
                <a target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-magenta" href={`https://wa.me/?text=${encodeURIComponent(`${t.title} card on GOOVI: ${SITE}/create?tpl=${t.id}`)}`}>Share</a>
              </div></div>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="mt-8">No templates match. Clear a filter to see more.</p>}
    </>
  );
}
