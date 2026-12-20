import type { MetadataRoute } from "next";
import { categories, SITE } from "@/lib/data";
import { landings } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/create", "/pricing", "/templates", "/calendar", ...categories.map((c) => `/category/${c.slug}`), ...landings.map((l) => `/wishes/${l.slug}`)];
  return paths.map((p) => ({ url: `${SITE}${p}`, lastModified: new Date() }));
}
