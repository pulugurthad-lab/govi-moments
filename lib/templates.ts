import { categories } from "./data";
export type Template = { id: string; cat: string; title: string; style: string; c1: string; c2: string; ink: string; emoji: string };
export const STYLES: Record<string, { c1: string; c2: string; ink: string; emoji: string }> = {
  Floral: { c1: "#FCEAF3", c2: "#F2EAF9", ink: "#C72D75", emoji: "🌸" }, Minimal: { c1: "#FFFFFF", c2: "#F2EAF9", ink: "#542080", emoji: "✦" },
  Luxury: { c1: "#35104F", c2: "#542080", ink: "#D9A441", emoji: "👑" }, "Traditional Indian": { c1: "#FFF3D6", c2: "#F7C873", ink: "#8A1C4A", emoji: "🪔" },
  Modern: { c1: "#EDE7FF", c2: "#C9B8F5", ink: "#35104F", emoji: "◆" }, Cartoon: { c1: "#FFE3F0", c2: "#FFD28A", ink: "#C72D75", emoji: "🎈" },
  Romantic: { c1: "#FFD6E6", c2: "#F7A8C8", ink: "#8E1B55", emoji: "💗" }, Cinematic: { c1: "#1E0A2E", c2: "#542080", ink: "#FFFFFF", emoji: "🎬" },
  Religious: { c1: "#FFF7E0", c2: "#FFE29A", ink: "#6B2A00", emoji: "🕉" }, Corporate: { c1: "#F4F1FA", c2: "#DCD3EF", ink: "#35104F", emoji: "💼" },
};
const counts: Record<string, number> = { birthday: 40, anniversary: 20, festivals: 40 };
const names = Object.keys(STYLES);
export const templates: Template[] = categories.flatMap((c) =>
  Array.from({ length: counts[c.slug] ?? 0 }, (_, i) => {
    const style = names[(i + c.slug.length) % names.length];
    return { id: `${c.slug}-${i + 1}`, cat: c.slug, title: c.items[i % c.items.length], style, ...STYLES[style] };
  }));
