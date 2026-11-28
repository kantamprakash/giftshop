"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { site } from "@/lib/site";
import { Logo } from "./Logo";
import { useQuoteCart } from "./QuoteCart";

const NAV = [
  { href: "/welcome-kits", label: "Welcome Kits" },
  { href: "/corporate-gifts", label: "Corporate Gifts" },
  { href: "/gift-hampers", label: "Gift Hampers" },
  { href: "/year-round-gifting", label: "Year-round Gifting" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { items, ready } = useQuoteCart();
  const count = ready ? items.length : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main">
          <Suspense fallback={<NavLinks pathname="" />}>
            <ActiveNavLinks />
          </Suspense>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/quote" className="btn-accent !px-4" onClick={() => setOpen(false)}>
            Get a Quote{count > 0 && <span className="rounded-full bg-ink px-2 py-0.5 text-xs text-white">{count}</span>}
          </Link>
          <button
            type="button"
            className="rounded-lg p-2 lg:hidden"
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
      {open && (
        <nav className="border-t border-ink/10 px-4 py-2 lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="block py-2 font-medium" onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function ActiveNavLinks() {
  return <NavLinks pathname={usePathname()} />;
}

function NavLinks({ pathname }: { pathname: string }) {
  return NAV.map((n) => (
    <Link
      key={n.href}
      href={n.href}
      aria-current={pathname.startsWith(n.href) ? "page" : undefined}
      className={`text-sm font-medium hover:text-marigold-dark ${pathname.startsWith(n.href) ? "text-marigold-dark" : ""}`}
    >
      {n.label}
    </Link>
  ));
}
