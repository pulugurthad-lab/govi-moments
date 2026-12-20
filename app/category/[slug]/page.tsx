import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, SITE } from "@/lib/data";
export function generateStaticParams() { return categories.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  return { title: c ? `${c.name} Greeting Cards – GOOVI` : "GOOVI" };
}
export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  return (
    <main className="mx-auto max-w-6xl px-5 pt-12">
      <h1 className="font-serif text-4xl font-black text-purple">{cat.name} Cards</h1>
      <p className="mt-2">{cat.blurb}</p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cat.items.map((item) => {
          const t = `${cat.name}: ${item}`;
          const share = `https://wa.me/?text=${encodeURIComponent(`Check out GOOVI cards: ${SITE}/category/${cat.slug}`)}`;
          return (
            <li key={item} className="overflow-hidden rounded-3xl border border-purple/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="grid h-36 place-items-center bg-gradient-to-br from-lavender to-blush font-script text-3xl text-magenta">{item}</div>
              <div className="flex items-center justify-between p-4">
                <Link href={`/create?t=${encodeURIComponent(t)}`} className="rounded-lg bg-purple px-4 py-2 text-sm font-semibold text-white">Customize</Link>
                <a href={share} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-magenta">Share</a>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
