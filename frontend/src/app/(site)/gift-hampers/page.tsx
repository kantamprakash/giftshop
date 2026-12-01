import type { Metadata } from "next";
import { Suspense } from "react";
import { GridSkeleton, KitCard } from "@/components/Cards";
import { CtaBand, PageHeader } from "@/components/Sections";
import { getKits } from "@/lib/api";

export const metadata: Metadata = {
  title: "Corporate Gift Hampers – Diwali & Client Gifts, Chennai",
  description: "Branded Diwali, Pongal and New Year hampers for employees and clients. Customised packaging with your logo, delivered across Chennai.",
};

export default function HampersPage() {
  return (
    <>
      <PageHeader crumb="Gift Hampers" eyebrow="Festive & client gifting" title="Gift hampers for Diwali, Pongal, New Year & client thank-yous">
        Curated hampers in branded packaging, built around your budget per person.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <Suspense fallback={<GridSkeleton />}>
          <Hampers />
        </Suspense>
        <p className="mt-6 rounded-xl bg-mist p-4 text-sm">
          <strong>Festive orders book up early.</strong> Request Diwali quotes at least 3–4 weeks before your distribution date.
        </p>
      </section>
      <CtaBand title="Need hampers for your whole team?" />
    </>
  );
}

async function Hampers() {
  const kits = await getKits("HAMPER");
  if (kits.length === 0) return <p className="text-muted">Our festive collection is being refreshed. Ask us for this season&apos;s options.</p>;
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {kits.map((k) => <KitCard key={k.slug} kit={k} />)}
    </div>
  );
}
