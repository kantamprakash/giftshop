import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-20 bg-ink text-white/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-2 text-sm">{site.tagline}.</p>
        </div>
        <div>
          <p className="font-semibold text-white">Gifts</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link href="/welcome-kits" className="hover:text-accent">Employee welcome kits</Link></li>
            <li><Link href="/corporate-gifts" className="hover:text-accent">Corporate gifts</Link></li>
            <li><Link href="/gift-hampers" className="hover:text-accent">Festive & client hampers</Link></li>
            <li><Link href="/year-round-gifting" className="hover:text-accent">Year-round gifting</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Contact</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li><a href={whatsappLink()} className="hover:text-accent">WhatsApp {site.phoneDisplay}</a></li>
            <li><a href={`tel:${site.phone}`} className="hover:text-accent">Call {site.phoneDisplay}</a></li>
            {site.email && <li><a href={`mailto:${site.email}`} className="hover:text-accent">{site.email}</a></li>}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">We deliver across {site.city}</p>
          <p className="mt-2 text-sm">{site.areasServed.join(" · ")}</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs">
        © {site.name}, {site.city}. Prices shown are starting prices; final quote depends on quantity and customisation.
      </div>
    </footer>
  );
}
