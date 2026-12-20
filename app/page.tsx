import Link from "next/link";
import Hero from "@/components/Hero";
import { categories } from "@/lib/data";
import { getEvents } from "@/lib/calendar";
export const revalidate = 3600;
const tints = ["bg-purple", "bg-magenta", "bg-gold", "bg-violet"];
export default async function Home() {
  const today = new Date().toISOString().slice(0, 10);
  const now = (await getEvents(+today.slice(0, 4), "IN")).events.filter((e) => e.date === today);
  return (
    <main>
      <Hero />
      {now.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pt-12"><h2 className="font-serif text-3xl font-black text-purple">Today&apos;s celebrations</h2>
          <ul className="mt-4 flex flex-wrap gap-3">{now.map((e) => <li key={e.name}><Link href={`/create?t=${encodeURIComponent(e.name)}`} className="rounded-full bg-blush px-5 py-2 font-semibold text-purple">{e.name}</Link></li>)}</ul></section>)}
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <h2 className="font-serif text-3xl font-black text-purple">Find a card for every celebration</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className={`${tints[i]} group rounded-3xl p-6 pt-24 text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl`}>
              <h3 className="font-serif text-2xl font-bold">{c.name}</h3>
              <p className="mt-1 text-sm opacity-90">{c.blurb}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="mx-auto mt-16 max-w-6xl rounded-3xl bg-lavender px-6 py-12 text-center">
        <h2 className="font-serif text-3xl font-black text-purple">Share online for free</h2>
        <p className="mx-auto mt-3 max-w-xl">Customize a card, then share it with a link or on WhatsApp. No account, no payment. Subscribe only if you want unlimited HD downloads.</p>
        <Link href="/pricing" className="mt-6 inline-block rounded-xl bg-purple px-7 py-3 font-semibold text-white">See pricing</Link>
      </section>
    </main>
  );
}
