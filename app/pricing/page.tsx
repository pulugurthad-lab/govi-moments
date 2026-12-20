import Link from "next/link";
export const metadata = { title: "Pricing – GOOVI" };
const perks = ["Unlimited eligible standard card downloads", "HD JPG, PNG and PDF", "Premium templates", "English, Telugu and Hindi greetings", "New monthly collections"];
export default function Pricing() {
  return (
    <main className="mx-auto max-w-4xl px-5 pt-12 text-center">
      <h1 className="font-serif text-4xl font-black text-purple">Celebrate More. Download More. Pay Less.</h1>
      <p className="mt-3">One subscription. Unlimited greeting cards. Every celebration.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {[["India", "₹99", "per month"], ["International", "$2.50", "per month"]].map(([r, p, u]) => (
          <div key={r} className="rounded-3xl border-2 border-gold bg-white p-8 shadow-md">
            <h2 className="font-serif text-xl font-bold text-purple">{r}</h2>
            <p className="mt-3 font-serif text-5xl font-black text-magenta">{p}</p><p className="text-sm">{u}, renews monthly until cancelled</p>
            <ul className="mt-5 space-y-2 text-left text-sm">{perks.map((x) => <li key={x}>✓ {x}</li>)}</ul>
            <button disabled className="mt-6 w-full cursor-not-allowed rounded-xl bg-purple/40 px-5 py-3 font-semibold text-white">Checkout opens in Phase 5</button>
          </div>
        ))}
      </div>
      <p className="mt-8 rounded-2xl bg-lavender p-5">Sharing online is always free, with no account needed. <Link href="/create" className="font-semibold text-magenta underline">Make a card</Link></p>
    </main>
  );
}
