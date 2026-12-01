import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/Sections";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} for corporate gifts and welcome kits in ${site.city}. WhatsApp, call or email.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader crumb="Contact" eyebrow="Contact" title="Talk to us">
        The fastest way to reach us is WhatsApp. For a detailed quote, use the quote form: you can upload your logo there.
      </PageHeader>
      <section className={`mx-auto grid max-w-6xl gap-6 px-4 py-12 ${site.email ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        <a href={whatsappLink()} className="rounded-lg bg-white p-6 shadow-sm hover:ring-2 hover:ring-accent">
          <p className="text-sm text-muted">WhatsApp</p>
          <p className="mt-1 text-xl font-semibold">{site.phoneDisplay}</p>
          <p className="mt-2 text-sm text-muted">Replies within working hours</p>
        </a>
        <a href={`tel:${site.phone}`} className="rounded-lg bg-white p-6 shadow-sm hover:ring-2 hover:ring-accent">
          <p className="text-sm text-muted">Call</p>
          <p className="mt-1 text-xl font-semibold">{site.phoneDisplay}</p>
          <p className="mt-2 text-sm text-muted">Mon–Sat, 10am–7pm</p>
        </a>
        {site.email && <a href={`mailto:${site.email}`} className="rounded-lg bg-white p-6 shadow-sm hover:ring-2 hover:ring-accent">
          <p className="text-sm text-muted">Email</p>
          <p className="mt-1 break-all text-xl font-semibold">{site.email}</p>
          <p className="mt-2 text-sm text-muted">For POs, invoices and vendor registration</p>
        </a>}
      </section>
      <section className="mx-auto max-w-6xl px-4">
        <div className="rounded-lg bg-mist p-6">
          <h2 className="font-semibold">Areas we deliver to</h2>
          <p className="mt-2 text-muted">{site.areasServed.join(" · ")}, and anywhere else in {site.city}.</p>
          <Link href="/quote" className="btn-primary mt-4">Request a quote</Link>
        </div>
      </section>
    </>
  );
}
