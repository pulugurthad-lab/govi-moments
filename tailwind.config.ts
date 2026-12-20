import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { purple: "#542080", violet: "#35104F", gold: "#D9A441", magenta: "#C72D75", lavender: "#F2EAF9", blush: "#FCEAF3" },
    fontFamily: { serif: ["var(--f-serif)", "serif"], sans: ["var(--f-sans)", "sans-serif"], script: ["var(--f-script)", "cursive"] },
  } },
  plugins: [],
};
export default config;
