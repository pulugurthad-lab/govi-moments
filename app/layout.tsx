import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { Playfair_Display, Inter, Great_Vibes } from "next/font/google";
import Nav from "@/components/Nav";
import Analytics from "@/components/Analytics";
import { SITE } from "@/lib/data";
import { landings } from "@/lib/seo";
const serif = Playfair_Display({ subsets: ["latin"], variable: "--f-serif", weight: ["700", "900"] });
const sans = Inter({ subsets: ["latin"], variable: "--f-sans" });
const script = Great_Vibes({ subsets: ["latin"], variable: "--f-script", weight: "400" });
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "GOOVI – Every Moment Deserves a Greeting",
  description: "Personalize greeting cards for birthdays, anniversaries and festivals. Share online free.",
  openGraph: { siteName: "GOOVI", type: "website" }, twitter: { card: "summary_large_image" },
};
const org = { "@context": "https://schema.org", "@type": "Organization", name: "GOOVI", url: SITE, slogan: "Every Moment Deserves a Greeting." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${script.variable}`}>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Telugu&family=Noto+Sans+Devanagari&family=Great+Vibes&family=Playfair+Display:wght@700&family=Inter&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <Analytics />
      </head>
      <body><Nav />{children}
        <footer className="mt-24 bg-lavender px-5 py-10 text-center text-sm text-violet/80">
          <p className="font-script text-3xl text-magenta">Every Moment Deserves a Greeting.</p>
          <ul className="mx-auto mt-4 flex max-w-3xl flex-wrap justify-center gap-x-5 gap-y-1">
            {landings.map((l) => <li key={l.slug}><Link className="hover:text-magenta" href={`/wishes/${l.slug}`}>{l.title}</Link></li>)}
          </ul>
          <p className="mt-4">© {new Date().getFullYear()} GOOVI</p>
        </footer>
      </body>
    </html>
  );
}
