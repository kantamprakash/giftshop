import type { Metadata } from "next";
import { CtaBand, PageHeader } from "@/components/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.name} is a ${site.city}-based corporate gifting studio creating customised welcome kits and branded gifts.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader crumb="About Us" eyebrow="Our story" title={`A ${site.city} gifting studio that sweats the details`}>
        {/* TODO: replace with your own story */}
        We started {site.name} because corporate gifts too often end up in a drawer. We believe a well-made, personalised
        gift tells an employee or client that they matter.
      </PageHeader>
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-3">
        {[
          ["Personal service", "One point of contact from first enquiry to delivery: on WhatsApp, phone or in person."],
          ["Sample before bulk", "You approve a physical sample with your branding before we produce your order."],
          ["Local & reliable", `We work with trusted printing and packaging partners across ${site.city} and deliver to your office.`],
        ].map(([t, d]) => (
          <div key={t} className="rounded-lg bg-white p-6 shadow-sm">
            <h2 className="font-display text-xl font-semibold">{t}</h2>
            <p className="mt-2 text-muted">{d}</p>
          </div>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
