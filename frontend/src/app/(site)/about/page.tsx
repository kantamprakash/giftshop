import type { Metadata } from "next";
import { CtaBand, PageHeader } from "@/components/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.name} is a woman-led corporate gifting company in ${site.city}, founded by ${site.founder.name}. Customised welcome kits, branded gifts and festive hampers.`,
};

const VALUES = [
  ["Personal service", "One point of contact from first enquiry to delivery: on WhatsApp, phone or in person."],
  ["Sample before bulk", "You approve a physical sample with your branding before we produce your order."],
  ["Local & reliable", `We work with trusted printing and packaging partners across ${site.city} and deliver to your office.`],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader crumb="About Us" eyebrow="Our story · Woman-led business" title={`A ${site.city} gifting company built with care`}>
        {site.name} is a woman-led corporate gifting company in {site.city}. We create customised employee welcome kits,
        branded gifts and festive hampers that make people feel valued, not gifts that end up in a drawer.
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid items-center gap-8 rounded-lg border border-mist bg-white p-6 sm:p-10 md:grid-cols-[auto_1fr]">
          {/* eslint-disable-next-line @next/next/no-img-element -- small static portrait */}
          <img
            src="/founder-harathi.jpg"
            alt={`${site.founder.name}, ${site.founder.title} of ${site.name}`}
            width={224}
            height={224}
            className="mx-auto h-48 w-48 rounded-full object-cover shadow-md ring-4 ring-brand-tint sm:h-56 sm:w-56"
          />
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-accent-dark">Meet our founder</p>
            <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">{site.founder.name}</h2>
            <p className="font-semibold text-brand">{site.founder.title}</p>
            <p className="mt-4 text-muted">
              {site.name} was founded and is led by {site.founder.name}, a woman entrepreneur based in {site.city}. The company
              started from a simple belief: a thoughtful, well-made gift tells an employee or client that they matter.
            </p>
            <p className="mt-3 text-muted">
              Every order gets the same personal attention: from choosing the right products for your budget to checking
              the branding on every piece before it reaches your office.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-12 md:grid-cols-3">
        {VALUES.map(([t, d]) => (
          <div key={t} className="rounded-lg border border-mist bg-white p-6">
            <h2 className="font-display text-xl font-semibold">{t}</h2>
            <p className="mt-2 text-muted">{d}</p>
          </div>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
