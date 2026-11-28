import Link from "next/link";
import { CATEGORY_LABELS, KIT_TYPE_LABELS, rupees, type GiftKit, type Product } from "@/lib/types";
import { AddToQuoteButton } from "./AddToQuoteButton";

export function ItemImage({ src, alt, label }: { src: string | null; alt: string; label: string }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element -- images are served by our own API
    return <img src={src} alt={alt} className="aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" />;
  }
  return (
    <div className="kolam-dots grid aspect-[4/3] w-full place-items-center rounded-xl bg-sand" role="img" aria-label={alt}>
      <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink-soft">{label}</span>
    </div>
  );
}

export function KitCard({ kit }: { kit: GiftKit }) {
  return (
    <article className="flex flex-col rounded-2xl border border-ink/10 bg-white p-4 shadow-sm">
      <Link href={`/kits/${kit.slug}`}>
        <ItemImage src={kit.imageUrl} alt={kit.name} label={KIT_TYPE_LABELS[kit.kitType]} />
      </Link>
      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="font-display text-xl font-semibold">
          <Link href={`/kits/${kit.slug}`} className="hover:text-marigold-dark">{kit.name}</Link>
        </h3>
        <p className="mt-1 text-sm text-muted">{kit.shortDescription}</p>
        <ul className="mt-3 space-y-1 text-sm">
          {kit.contents.map((c) => (
            <li key={c} className="flex gap-2"><span className="text-marigold-dark">✓</span>{c}</li>
          ))}
        </ul>
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <p>
            <span className="block text-xs text-muted">Starting from</span>
            <span className="text-2xl font-bold">{rupees(kit.startingPrice)}</span>
            <span className="text-xs text-muted"> / kit</span>
          </p>
          <AddToQuoteButton
            size="sm"
            item={{ type: "KIT", slug: kit.slug, name: kit.name, minOrderQty: kit.minOrderQty, startingPrice: kit.startingPrice }}
          />
        </div>
        <p className="mt-2 text-xs text-muted">Min. {kit.minOrderQty} kits · ready in ~{kit.leadTimeDays} working days</p>
      </div>
    </article>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex flex-col rounded-2xl border border-ink/10 bg-white p-3 shadow-sm">
      <Link href={`/products/${product.slug}`}>
        <ItemImage src={product.imageUrl} alt={product.name} label={CATEGORY_LABELS[product.category]} />
      </Link>
      <div className="mt-3 flex flex-1 flex-col">
        <h3 className="font-semibold leading-snug">
          <Link href={`/products/${product.slug}`} className="hover:text-marigold-dark">{product.name}</Link>
        </h3>
        <p className="mt-1 text-sm text-muted">{product.shortDescription}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <p className="text-sm">
            <span className="text-muted">from </span>
            <span className="text-lg font-bold">{rupees(product.startingPrice)}</span>
          </p>
          <AddToQuoteButton
            size="sm"
            item={{ type: "PRODUCT", slug: product.slug, name: product.name, minOrderQty: product.minOrderQty, startingPrice: product.startingPrice }}
          />
        </div>
      </div>
    </article>
  );
}

export function GridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-80 animate-pulse rounded-2xl bg-sand" />
      ))}
    </div>
  );
}
