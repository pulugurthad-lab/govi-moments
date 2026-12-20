// Copy to app/page.tsx (or merge into your existing homepage).
// Requires the D1 binding named DB (see README step 3).
import { getCloudflareContext } from "@opennextjs/cloudflare";
import Hero from "@/components/Hero";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { env } = await getCloudflareContext({ async: true });

  // Real count of published templates. Do not replace with a typed number.
  const row = await env.DB
    .prepare("SELECT COUNT(*) AS n FROM templates WHERE status = 'published'")
    .first<{ n: number }>();

  // Swap these for real template thumbnails once you have artwork.
  const logo = { src: "/brand/govi-moments-logo.png", alt: "Govi Moments" };

  return <Hero publishedCount={row?.n ?? 0} thumbs={[logo, logo, logo]} />;
}
