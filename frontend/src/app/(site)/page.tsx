import Link from "next/link";
import { Suspense } from "react";
import { GridSkeleton, KitCard, ProductCard } from "@/components/Cards";
import { CtaBand, HowItWorks } from "@/components/Sections";
import { getKits, getProducts } from "@/lib/api";
import { site, whatsappLink } from "@/lib/site";

const CUSTOMISE = ["Company logo", "Employee names", "Brand colours", "Personal thank-you card", "Custom-printed packaging"];

export default function Home() {
  return (
    <>
      <section className="kolam-dots">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-marigold-dark">Corporate gifting partner · {site.city}</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-6xl">
              Welcome kits & corporate gifts with <span className="text-marigold-dark">your brand</span> on every piece.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Employee onboarding kits, client gifts and festive hampers, customised with your logo and each employee&apos;s
              name, and delivered to offices across {site.city}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="btn-accent !px-6 !py-3 !text-base">Get a free quote</Link>
              <Link href="/welcome-kits" className="btn-outline !px-6 !py-3 !text-base">See welcome kits</Link>
            </div>
            <p className="mt-4 text-sm text-muted">
              Prefer chat? <a href={whatsappLink()} className="font-semibold underline">WhatsApp us</a>, we reply fast.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="font-display text-xl font-semibold">Every kit can include</p>
            <ul className="mt-4 space-y-3">
              {CUSTOMISE.map((c) => (
                <li key={c} className="flex items-center gap-3">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-marigold/20 text-marigold-dark">✓</span>
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-xl bg-sand p-3 text-sm">Physical sample approval before every bulk order.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-semibold">Popular kits</h2>
            <p className="mt-1 text-muted">Ready-made packages: adjust the contents to your budget.</p>
          </div>
          <Link href="/welcome-kits" className="hidden text-sm font-semibold underline sm:block">All kits →</Link>
        </div>
        <div className="mt-8">
          <Suspense fallback={<GridSkeleton />}>
            <FeaturedKits />
          </Suspense>
        </div>
      </section>

      <HowItWorks />

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold">Customisable products</h2>
          <Link href="/corporate-gifts" className="text-sm font-semibold underline">Full catalogue →</Link>
        </div>
        <div className="mt-8">
          <Suspense fallback={<GridSkeleton count={4} />}>
            <FeaturedProducts />
          </Suspense>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

async function FeaturedKits() {
  const kits = (await getKits()).filter((k) => k.kitType !== "HAMPER").slice(0, 3);
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {kits.map((k) => <KitCard key={k.slug} kit={k} />)}
    </div>
  );
}

async function FeaturedProducts() {
  const products = (await getProducts()).filter((p) => p.featured).slice(0, 4);
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((p) => <ProductCard key={p.slug} product={p} />)}
    </div>
  );
}
