"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import TiltCard from "./TiltCard";

type Thumb = { src: string; alt: string };

type Props = {
  /** Real number of published templates. Leave out to hide the count. */
  publishedCount?: number;
  thumbs?: Thumb[];
};

const FALLBACK: Thumb = { src: "/brand/govi-moments-logo.png", alt: "Govi Moments" };

const WISHES = [
  { lang: "English", text: "Happy Birthday, Amma" },
  { lang: "తెలుగు", text: "పుట్టినరోజు శుభాకాంక్షలు అమ్మా" },
  { lang: "हिन्दी", text: "जन्मदिन मुबारक हो, अम्मा" },
];

export default function Hero({ publishedCount, thumbs = [FALLBACK, FALLBACK, FALLBACK] }: Props) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % WISHES.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="gm-hero">
      <div>
        <h1>Personalised greeting cards for every special moment</h1>
        <p>
          Choose a design, personalise it with AI, then download and share.
          {publishedCount ? ` ${publishedCount.toLocaleString("en-IN")} templates and counting.` : ""}
        </p>
        <div className="gm-hero__actions">
          <Link href="/templates" className="gm-btn gm-btn--primary">Explore templates</Link>
          <Link href="/create" className="gm-btn gm-btn--ai">Create with AI</Link>
        </div>
      </div>

      <div className="gm-stage">
        <img
          className="gm-logo-float"
          src="/brand/govi-moments-logo-3d.gif"
          alt="Govi Moments"
          width={110}
          height={110}
        />
        <TiltCard className="gm-tiltwrap" maxTilt={7}>
          <div className="gm-stack">
            {thumbs.map((t, n) => (
              <div className="gm-card" key={n}>
                <img src={t.src} alt={t.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </TiltCard>
        <div className="gm-ai-chip" aria-live="off">
          {WISHES[i].text} <small>({WISHES[i].lang})</small>
        </div>
      </div>
    </section>
  );
}
