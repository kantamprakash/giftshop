import Link from "next/link";
import { CATEGORY_LABELS, KIT_TYPE_LABELS, rupees, type GiftKit, type Product } from "@/lib/types";
import { AddToQuoteButton } from "./AddToQuoteButton";

export function ItemImage({ src, alt, label, className = "" }: { src: string | null; alt: string; label: string; className?: string }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element -- images are served by our own API
    return <img src={src} alt={alt} className={`aspect-[4/3] w-full object-cover ${className}`} loading="lazy" />;
  }
  return (
    <div className={`dots-bg grid aspect-[4/3] w-full place-items-center ${className}`} role="img" aria-label={alt}>
      <span className="rounded bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand">{label}</span>
    </div>
  );
}

/** Image with a "view details" overlay that fades in on hover. */
function CardImage({ href, src, alt, label }: { href: string; src: string | null; alt: string; label: string }) {
  return (
    <Link href={href} className="group/img relative block overflow-hidden" tabIndex={-1}>
      <ItemImage src={src} alt={alt} label={label} className="transition-transform duration-300 group-hover/img:scale-105" />
      <span className="absolute inset-0 grid place-items-center bg-black/10 opacity-0 backdrop-blur-[1px] transition-opacity group-hover/img:opacity-100">
        <span className="btn-primary pointer-events-none !px-4 !py-2 !text-xs uppercase tracking-wider">View details</span>
      </span>
    </Link>
  );
}

export function KitCard({ kit }: { kit: GiftKit }) {
  const href = `/kits/${kit.slug}`;
  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-mist bg-white transition-shadow hover:shadow-md">
      <CardImage href={href} src={kit.imageUrl} alt={kit.name} label={KIT_TYPE_LABELS[kit.kitType]} />
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-center font-display text-base font-semibold">
          <Link href={href} className="hover:text-brand">{kit.name}</Link>
        </h3>
        <p className="mt-1 text-center text-sm text-muted">{kit.shortDescription}</p>
        <ul className="mt-3 space-y-1 text-sm">
          {kit.contents.map((c) => (
            <li key={c} className="flex gap-2"><span className="text-brand">✓</span>{c}</li>
          ))}
        </ul>
        <p className="mt-auto pt-4 text-center text-sm">
          <span className="font-bold">{rupees(kit.startingPrice)}</span>
          <span className="ml-1">per kit · min. {kit.minOrderQty}</span>
        </p>
        <p className="mt-0.5 text-center text-xs text-muted">Ready in ~{kit.leadTimeDays} working days</p>
        <div className="mt-3 grid">
          <AddToQuoteButton
            size="sm"
            item={{ type: "KIT", slug: kit.slug, name: kit.name, minOrderQty: kit.minOrderQty, startingPrice: kit.startingPrice }}
          />
        </div>
      </div>
    </article>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const href = `/products/${product.slug}`;
  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-mist bg-white transition-shadow hover:shadow-md">
      <CardImage href={href} src={product.imageUrl} alt={product.name} label={CATEGORY_LABELS[product.category]} />
      <div className="flex flex-1 flex-col p-3 text-center">
        <h3 className="text-sm font-semibold leading-snug">
          <Link href={href} className="hover:text-brand">{product.name}</Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-xs text-muted">{product.shortDescription}</p>
        <p className="mt-auto pt-2 text-sm">
          <span className="font-bold">{rupees(product.startingPrice)}</span>
          <span className="ml-1">each · min. {product.minOrderQty}</span>
        </p>
        <div className="mt-3 grid">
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
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-busy="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-72 animate-pulse rounded-md bg-mist" />
      ))}
    </div>
  );
}
