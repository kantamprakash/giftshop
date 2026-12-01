import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { GridSkeleton, ProductCard } from "@/components/Cards";
import { CtaBand, PageHeader } from "@/components/Sections";
import { getProducts } from "@/lib/api";
import { CATEGORY_LABELS, type ProductCategory } from "@/lib/types";

export const metadata: Metadata = {
  title: "Customised Corporate Gifts Catalogue",
  description: "Logo-printed bottles, mugs, diaries, pens, desk organisers, bags and more. Bulk corporate gifts with starting prices, Chennai.",
};

const CATEGORIES = Object.keys(CATEGORY_LABELS) as ProductCategory[];

export default function CorporateGiftsPage({ searchParams }: PageProps<"/corporate-gifts">) {
  return (
    <>
      <PageHeader crumb="All Products" eyebrow="Catalogue" title="Customisable corporate gifts">
        Every product can carry your logo; most can be personalised with names. Mix them into your own kit or order on their own.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-4 py-10">
        <Suspense fallback={<GridSkeleton count={6} />}>
          <Catalogue searchParams={searchParams} />
        </Suspense>
      </section>
      <CtaBand title="Can't find what you need? We source it." />
    </>
  );
}

async function Catalogue({ searchParams }: { searchParams: PageProps<"/corporate-gifts">["searchParams"] }) {
  const { category } = await searchParams;
  const active = CATEGORIES.find((c) => c === category);
  const products = await getProducts(active);

  return (
    <>
      <nav className="flex flex-wrap gap-2" aria-label="Categories">
        <Chip href="/corporate-gifts" active={!active}>All</Chip>
        {CATEGORIES.map((c) => (
          <Chip key={c} href={`/corporate-gifts?category=${c}`} active={active === c}>{CATEGORY_LABELS[c]}</Chip>
        ))}
      </nav>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
      {products.length === 0 && <p className="mt-8 text-muted">No products in this category yet.</p>}
    </>
  );
}

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-full border px-4 py-1.5 text-sm font-medium ${active ? "border-brand bg-brand text-white" : "border-ink/15 bg-white hover:border-ink/40"}`}
    >
      {children}
    </Link>
  );
}
