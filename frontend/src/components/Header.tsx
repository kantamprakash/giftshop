"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { site, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";
import { useQuoteCart } from "./QuoteCart";

/** Category bar: the first entry is highlighted in the accent colour, like an "All products" link. */
const NAV = [
  { href: "/corporate-gifts", label: "All Products" },
  { href: "/welcome-kits", label: "Welcome Kits" },
  { href: "/gift-hampers", label: "Gift Hampers" },
  { href: "/year-round-gifting", label: "Year-round Gifting" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { items, ready } = useQuoteCart();
  const count = ready ? items.length : 0;
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_4px_6px_rgba(0,0,0,0.06)]">
      <Link href="/quote" className="block bg-brand px-4 py-1.5 text-center text-xs font-bold text-white">
        Free logo mock-up within 1 working day · Delivered to offices across {site.city}
      </Link>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" aria-label={`${site.name} home`} onClick={close}>
          <Logo />
        </Link>

        <div className="flex items-center gap-1 sm:gap-4">
          <a href={`tel:${site.phone}`} className="hidden items-center gap-2 text-sm font-semibold text-ink hover:text-brand md:flex">
            <PhoneIcon /> {site.phoneDisplay}
          </a>
          <a href={whatsappLink()} className="hidden text-sm font-semibold text-ink hover:text-brand md:block">
            Help
          </a>
          <Link href="/quote" onClick={close} aria-label={`Quote list, ${count} items`} className="relative p-2 text-ink hover:text-brand">
            <BagIcon />
            <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-bold text-white">
              {count}
            </span>
          </Link>
          <Link href="/quote" className="btn-primary hidden !px-4 sm:inline-flex" onClick={close}>
            Get a Quote
          </Link>
          <button
            type="button"
            className="rounded p-2 lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav className="hidden border-t border-mist bg-[#f8f9fa] lg:block" aria-label="Main">
        <div className="mx-auto flex max-w-6xl justify-center gap-8 px-4">
          <Suspense fallback={<NavLinks pathname="" />}>
            <ActiveNavLinks />
          </Suspense>
        </div>
      </nav>

      {open && (
        <nav className="border-t border-mist px-4 py-2 lg:hidden" aria-label="Mobile">
          {NAV.map((n, i) => (
            <Link key={n.href} href={n.href} className={`block py-2 font-semibold ${i === 0 ? "text-accent-dark" : ""}`} onClick={close}>
              {n.label}
            </Link>
          ))}
          <Link href="/quote" className="btn-primary my-2 w-full" onClick={close}>Get a Quote</Link>
        </nav>
      )}
    </header>
  );
}

function ActiveNavLinks() {
  return <NavLinks pathname={usePathname()} />;
}

function NavLinks({ pathname }: { pathname: string }) {
  return NAV.map((n, i) => {
    const active = pathname.startsWith(n.href);
    return (
      <Link
        key={n.href}
        href={n.href}
        aria-current={active ? "page" : undefined}
        className={`border-b-2 py-2.5 text-sm font-semibold transition-colors hover:text-brand ${
          active ? "border-brand text-brand" : "border-transparent"
        } ${i === 0 && !active ? "text-accent-dark" : ""}`}
      >
        {n.label}
      </Link>
    );
  });
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <path d="M3 6h18M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
