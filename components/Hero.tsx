import Link from "next/link";
const bits = ["#C72D75", "#D9A441", "#542080", "#F2EAF9", "#D9A441", "#C72D75", "#542080", "#D9A441"];
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-lavender via-white to-blush">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h1 className="reveal font-serif text-5xl font-black leading-[1.05] text-purple md:text-6xl">Make Every Moment Special.</h1>
          <p className="reveal mt-5 max-w-prose text-lg" style={{ animationDelay: ".25s" }}>
            Discover beautiful greeting cards for every occasion. Personalize your wishes, share happiness online, or unlock unlimited downloads with GOOVI.
          </p>
          <div className="reveal mt-8 flex flex-wrap gap-4" style={{ animationDelay: ".5s" }}>
            <Link href="/create" className="cta-glow rounded-xl bg-gradient-to-r from-magenta to-purple px-7 py-4 font-semibold text-white">Create Your Card</Link>
            <Link href="/category/birthday" className="rounded-xl border-2 border-gold px-7 py-4 font-semibold text-purple hover:bg-gold/10">Explore Templates</Link>
          </div>
        </div>
        <div className="scene relative mx-auto h-[380px] w-full max-w-md" aria-hidden="true">
          <div className="flash absolute inset-10 rounded-full bg-gold/40 blur-3xl" />
          {bits.map((c, i) => <span key={i} className="conf" style={{ left: `${8 + i * 11}%`, background: c, animationDelay: `${i * 0.6}s` }} />)}
          <div className="float absolute left-0 top-8 h-48 w-36 -rotate-12 rounded-2xl border-2 border-gold bg-gradient-to-br from-blush to-white shadow-xl pop" style={{ animationDelay: ".9s" }}>
            <p className="p-4 text-center font-script text-3xl text-magenta">Happy Birthday</p>
          </div>
          <div className="flip absolute right-0 top-4 h-56 w-40 rotate-6">
            <div className="relative h-full w-full pop" style={{ animationDelay: "1.2s" }}>
              <div className="face absolute inset-0 grid place-items-center rounded-2xl border-2 border-gold bg-white shadow-xl"><span className="text-5xl">💜</span></div>
              <div className="face back absolute inset-0 grid place-items-center rounded-2xl bg-purple p-3 text-center font-script text-3xl text-gold shadow-xl">With love, always</div>
            </div>
          </div>
          <div className="absolute bottom-6 left-1/2 w-44 -translate-x-1/2 pop" style={{ animationDelay: "1.5s" }}>
            <div className="lid mx-auto h-9 w-48 -translate-x-2 rounded-md bg-magenta shadow-lg"><div className="mx-auto h-full w-5 bg-gold" /></div>
            <div className="mx-auto h-28 w-44 rounded-b-lg bg-purple shadow-xl"><div className="mx-auto h-full w-5 bg-gold" /></div>
          </div>
          <span className="float absolute left-10 top-1/2 text-4xl">🌸</span>
          <span className="float absolute right-12 top-1/2 text-4xl" style={{ animationDelay: "1s" }}>🎈</span>
        </div>
      </div>
    </section>
  );
}
