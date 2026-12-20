export default function Analytics() {
  const d = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  return d ? <script defer data-domain={d} src="https://plausible.io/js/script.js" /> : null;
}
