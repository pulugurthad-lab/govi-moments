import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { landings, faq } from "@/lib/seo";
import { SITE } from "@/lib/data";
export const generateStaticParams = () => landings.map((l) => ({ slug: l.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = landings.find((x) => x.slug === slug); if (!l) return {};
  const url = `${SITE}/wishes/${l.slug}`;
  return { title: `${l.title} – GOOVI`, description: l.desc, alternates: { canonical: url }, openGraph: { title: l.title, description: l.desc, url, type: "website" }, twitter: { card: "summary_large_image" } };
}
export default async function Landing({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = landings.find((x) => x.slug === slug); if (!l) notFound();
  const ld = [
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE }, { "@type": "ListItem", position: 2, name: l.title, item: `${SITE}/wishes/${l.slug}` }] },
  ];
  return (
    <main className="mx-auto max-w-4xl px-5 pt-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <h1 className="font-serif text-4xl font-black text-purple md:text-5xl">{l.h1}</h1>
      <p className="mt-4 max-w-prose text-lg">{l.intro}</p>
      <div className="mt-6 flex flex-wrap gap-4">
        <Link href="/create" className="rounded-xl bg-gradient-to-r from-magenta to-purple px-6 py-3 font-semibold text-white">Create your card</Link>
        <Link href={`/category/${l.cat}`} className="rounded-xl border-2 border-gold px-6 py-3 font-semibold text-purple">Browse templates</Link>
      </div>
      {l.wishes.length > 0 && (
        <ul className="mt-10 space-y-4">
          {l.wishes.map((w) => (
            <li key={w} className="rounded-2xl bg-lavender p-5">
              <p className="text-lg">{w}</p>
              <Link href={`/create?m=${encodeURIComponent(w)}`} className="mt-2 inline-block text-sm font-semibold text-magenta">Use this wish on a card</Link>
            </li>
          ))}
        </ul>
      )}
      <h2 className="mt-12 font-serif text-2xl font-bold text-purple">Questions</h2>
      {faq.map(([q, a]) => <div key={q} className="mt-4"><h3 className="font-semibold">{q}</h3><p>{a}</p></div>)}
      <h2 className="mt-12 font-serif text-2xl font-bold text-purple">More greetings</h2>
      <ul className="mt-3 flex flex-wrap gap-3">{landings.filter((x) => x.slug !== l.slug).map((x) => <li key={x.slug}><Link className="rounded-full bg-blush px-4 py-1 text-sm text-purple" href={`/wishes/${x.slug}`}>{x.title}</Link></li>)}</ul>
    </main>
  );
}
