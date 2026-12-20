import Link from "next/link";
export default function NotFound() {
  return <main className="mx-auto max-w-xl px-5 py-24 text-center"><h1 className="font-serif text-3xl font-black text-purple">Card not found</h1><p className="mt-3">This page does not exist or the link has changed.</p><Link href="/" className="mt-6 inline-block rounded-xl bg-purple px-6 py-3 font-semibold text-white">Go home</Link></main>;
}
