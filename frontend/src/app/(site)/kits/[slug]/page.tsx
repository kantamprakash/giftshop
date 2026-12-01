import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AddToQuoteButton } from "@/components/AddToQuoteButton";
import { ItemImage } from "@/components/Cards";
import { CtaBand, HowItWorks } from "@/components/Sections";
import { getKit } from "@/lib/api";
import { whatsappLink } from "@/lib/site";
import { KIT_TYPE_LABELS, rupees } from "@/lib/types";

export async function generateMetadata({ params }: PageProps<"/kits/[slug]">): Promise<Metadata> {
  const kit = await getKit((await params).slug);
  if (!kit) return { title: "Kit not found" };
  return { title: `${kit.name} – from ${rupees(kit.startingPrice)}`, description: kit.shortDescription };
}

export default function KitPage({ params }: PageProps<"/kits/[slug]">) {
  return (
    <>
      <Suspense fallback={<div className="mx-auto h-[28rem] max-w-6xl animate-pulse px-4 py-12" />}>
        <KitDetail params={params} />
      </Suspense>
      <HowItWorks />
      <CtaBand />
    </>
  );
}

async function KitDetail({ params }: { params: PageProps<"/kits/[slug]">["params"] }) {
  const kit = await getKit((await params).slug);
  if (!kit) notFound();
  return (
    <section className="mx-auto max-w-6xl px-4 pb-12 pt-3">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <li><Link href="/" className="text-brand hover:underline">Home</Link></li>
          <li aria-hidden>/</li>
          <li><Link href="/welcome-kits" className="text-brand hover:underline">Welcome Kits</Link></li>
          <li aria-hidden>/</li>
          <li aria-current="page">{kit.name}</li>
        </ol>
      </nav>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
      <ItemImage src={kit.imageUrl} alt={kit.name} label={KIT_TYPE_LABELS[kit.kitType]} className="rounded-md border border-mist" />
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">{KIT_TYPE_LABELS[kit.kitType]}</p>
        <h1 className="mt-2 font-display text-3xl font-bold">{kit.name}</h1>
        <p className="mt-3 text-lg text-muted">{kit.description ?? kit.shortDescription}</p>
        <p className="mt-6">
          <span className="text-sm text-muted">Starting from </span>
          <span className="text-3xl font-bold">{rupees(kit.startingPrice)}</span>
          <span className="text-sm text-muted"> per kit</span>
        </p>
        <h2 className="mt-6 font-semibold">What&apos;s inside</h2>
        <ul className="mt-2 space-y-2">
          {kit.contents.map((c) => <li key={c} className="flex gap-2"><span className="text-brand">✓</span>{c}</li>)}
        </ul>
        <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-white p-4 text-sm shadow-sm">
          <div><dt className="text-muted">Minimum order</dt><dd className="font-semibold">{kit.minOrderQty} kits</dd></div>
          <div><dt className="text-muted">Production time</dt><dd className="font-semibold">~{kit.leadTimeDays} working days</dd></div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <AddToQuoteButton item={{ type: "KIT", slug: kit.slug, name: kit.name, minOrderQty: kit.minOrderQty, startingPrice: kit.startingPrice }} />
          <a href={whatsappLink(`Hi, I'm interested in the ${kit.name}.`)} className="btn-outline">Ask on WhatsApp</a>
        </div>
      </div>
      </div>
    </section>
  );
}
