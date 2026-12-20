import Link from "next/link";
const links = [["/", "Home"], ["/category/birthday", "Birthday"], ["/category/anniversary", "Anniversary"], ["/category/festivals", "Festivals"], ["/category/occasions", "Occasions"], ["/templates", "Templates"], ["/calendar", "Calendar"], ["/wishes/birthday-wishes", "Wishes"], ["/pricing", "Pricing"]];
export default function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-purple/10 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3" aria-label="Main">
        <Link href="/" className="font-serif text-2xl font-black text-purple">GOOVI</Link>
        <ul className="order-3 flex w-full gap-5 overflow-x-auto text-sm font-medium md:order-none md:w-auto">
          {links.map(([h, l]) => <li key={h}><Link className="whitespace-nowrap hover:text-magenta" href={h}>{l}</Link></li>)}
        </ul>
        <Link href="/create" className="ml-auto rounded-xl bg-purple px-5 py-2 text-sm font-semibold text-white hover:bg-violet">Create a Card</Link>
      </nav>
    </header>
  );
}
