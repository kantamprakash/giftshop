import type { Metadata } from "next";
import { CtaBand, PageHeader } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Year-round Employee Gifting Programme",
  description: "One gifting partner for joining kits, birthdays, work anniversaries, Diwali, conferences and awards. Planned once, delivered all year in Chennai.",
};

const OCCASIONS = [
  { when: "New joiner", what: "Welcome kit on day one", icon: "🎒" },
  { when: "Employee birthday", what: "Personalised gift with name", icon: "🎂" },
  { when: "Work anniversary", what: "Appreciation box", icon: "🏅" },
  { when: "Diwali / Pongal / New Year", what: "Festive hampers for teams & clients", icon: "🪔" },
  { when: "Conferences & events", what: "Delegate kits and giveaways", icon: "🎤" },
  { when: "Awards & recognition", what: "Custom trophies and premium gifts", icon: "🏆" },
];

export default function YearRoundPage() {
  return (
    <>
      <PageHeader crumb="Year-round Gifting" eyebrow="For HR & admin teams" title="One gifting partner for the whole year">
        Plan your employee and client gifting once. We keep your logo, brand colours and packaging on file, so every
        order after the first is a single WhatsApp message.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {OCCASIONS.map((o) => (
            <div key={o.when} className="rounded-lg bg-white p-6 shadow-sm">
              <span className="text-3xl" aria-hidden>{o.icon}</span>
              <h2 className="mt-3 font-semibold">{o.when}</h2>
              <p className="mt-1 text-sm text-muted">{o.what}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {[
            ["Consistent branding", "Same quality and look in every kit, every time."],
            ["Agreed pricing", "Fixed per-unit rates for the year: no re-negotiating each order."],
            ["Less work for HR", "We track upcoming occasions and remind you in advance."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-lg border border-ink/10 p-6">
              <h3 className="font-display text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Let's plan your gifting calendar" />
    </>
  );
}
