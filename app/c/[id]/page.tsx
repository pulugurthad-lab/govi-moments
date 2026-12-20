import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
export const dynamic = "force-dynamic";
async function getCard(id: string) {
  const u = process.env.NEXT_PUBLIC_SUPABASE_URL, k = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!u || !k || !/^[a-z0-9]{12}$/.test(id)) return null;
  const { data } = await createClient(u, k).from("shared_cards").select("image_url,message").eq("id", id).maybeSingle();
  return data;
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = await getCard(id);
  return { title: "A greeting for you – GOOVI", robots: { index: false }, openGraph: c ? { images: [c.image_url] } : undefined, twitter: { card: "summary_large_image" } };
}
export default async function Shared({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = await getCard(id); if (!c) notFound();
  return (
    <main className="bg-gradient-to-br from-lavender via-white to-blush px-5 py-12 text-center">
      <p className="reveal font-script text-4xl text-magenta">A greeting for you</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={c.image_url} alt={c.message ?? "Greeting card"} className="pop float mx-auto mt-6 max-h-[70vh] w-auto max-w-full rounded-2xl border-4 border-gold shadow-2xl" />
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a href={`https://wa.me/?text=${encodeURIComponent("I got a greeting on GOOVI")}`} target="_blank" rel="noopener noreferrer" className="rounded-xl border-2 border-gold px-6 py-3 font-semibold text-purple">Share</a>
        <Link href="/create" className="rounded-xl bg-gradient-to-r from-magenta to-purple px-6 py-3 font-semibold text-white">Make your own card</Link>
      </div>
    </main>
  );
}
