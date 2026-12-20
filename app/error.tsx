"use client";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return <main className="mx-auto max-w-xl px-5 py-24 text-center"><h1 className="font-serif text-3xl font-black text-purple">Something went wrong</h1><p className="mt-3">Please try again.</p><button onClick={reset} className="mt-6 rounded-xl bg-purple px-6 py-3 font-semibold text-white">Try again</button></main>;
}
