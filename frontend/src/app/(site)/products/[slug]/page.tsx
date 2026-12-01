import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AddToQuoteButton } from "@/components/AddToQuoteButton";
import { ItemImage } from "@/components/Cards";
import { CtaBand } from "@/components/Sections";
import { getProduct } from "@/lib/api";
import { whatsappLink } from "@/lib/site";
import { CATEGORY_LABELS, rupees } from "@/lib/types";

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  if (!p) return { title: "Product not found" };
  return { title: `${p.name} with logo – from ${rupees(p.startingPrice)}`, description: p.shortDescription };
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <>
      <Suspense fallback={<div className="mx-auto h-[28rem] max-w-6xl animate-pulse px-4 py-12" />}>
        <ProductDetail params={params} />
      </Suspense>
      <CtaBand />
    </>
  );
}

async function ProductDetail({ params }: { params: PageProps<"/products/[slug]">["params"] }) {
  const p = await getProduct((await params).slug);
  if (!p) notFound();
  return (
    <section className="mx-auto max-w-6xl px-4 pb-12 pt-3">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <li><Link href="/" className="text-brand hover:underline">Home</Link></li>
          <li aria-hidden>/</li>
          <li><Link href="/corporate-gifts" className="text-brand hover:underline">All Products</Link></li>
          <li aria-hidden>/</li>
          <li aria-current="page">{p.name}</li>
        </ol>
      </nav>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
      <ItemImage src={p.imageUrl} alt={p.name} label={CATEGORY_LABELS[p.category]} className="rounded-md border border-mist" />
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">{CATEGORY_LABELS[p.category]}</p>
        <h1 className="mt-2 font-display text-3xl font-bold">{p.name}</h1>
        <p className="mt-3 text-lg text-muted">{p.description ?? p.shortDescription}</p>
        <p className="mt-6">
          <span className="text-sm text-muted">Starting from </span>
          <span className="text-3xl font-bold">{rupees(p.startingPrice)}</span>
          <span className="text-sm text-muted"> per piece</span>
        </p>
        {p.customizationOptions.length > 0 && (
          <>
            <h2 className="mt-6 font-semibold">Customisation options</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {p.customizationOptions.map((o) => (
                <span key={o} className="rounded-full bg-accent/15 px-3 py-1 text-sm">{o}</span>
              ))}
            </div>
          </>
        )}
        <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-white p-4 text-sm shadow-sm">
          <div><dt className="text-muted">Minimum order</dt><dd className="font-semibold">{p.minOrderQty} pieces</dd></div>
          <div><dt className="text-muted">Production time</dt><dd className="font-semibold">~{p.leadTimeDays} working days</dd></div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <AddToQuoteButton item={{ type: "PRODUCT", slug: p.slug, name: p.name, minOrderQty: p.minOrderQty, startingPrice: p.startingPrice }} />
          <a href={whatsappLink(`Hi, I'm interested in the ${p.name}.`)} className="btn-outline">Ask on WhatsApp</a>
        </div>
      </div>
      </div>
    </section>
  );
}
