import type { Metadata } from "next";
import { Suspense } from "react";
import { GridSkeleton, KitCard } from "@/components/Cards";
import { CtaBand, HowItWorks, PageHeader } from "@/components/Sections";
import { getKits } from "@/lib/api";

export const metadata: Metadata = {
  title: "Employee Welcome Kits in Chennai",
  description: "Customised new-joiner and onboarding kits with your company logo and employee names. Starter, premium and executive kits for Chennai companies.",
};

export default function WelcomeKitsPage() {
  return (
    <>
      <PageHeader crumb="Welcome Kits" eyebrow="Employee onboarding" title="Welcome kits your new joiners will actually use">
        Branded with your logo, personalised with each employee&apos;s name, and delivered to your office ready for day one.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <Suspense fallback={<GridSkeleton />}>
          <Kits />
        </Suspense>
        <p className="mt-6 text-sm text-muted">
          Starting prices are for the minimum order quantity. Larger orders get better pricing, and contents can be mixed and matched.
        </p>
      </section>
      <HowItWorks />
      <CtaBand title="Hiring a batch this month?" />
    </>
  );
}

async function Kits() {
  const kits = (await getKits()).filter((k) => k.kitType !== "HAMPER");
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {kits.map((k) => <KitCard key={k.slug} kit={k} />)}
    </div>
  );
}
