"use client";

import Link from "next/link";
import { useQuoteCart, type CartItem } from "./QuoteCart";

export function AddToQuoteButton({ item, size = "md" }: { item: Omit<CartItem, "quantity">; size?: "sm" | "md" }) {
  const { items, add, ready } = useQuoteCart();
  const added = items.some((i) => i.slug === item.slug && i.type === item.type);
  const cls = size === "sm" ? "!px-4 !py-2 !text-xs" : "";

  if (ready && added) {
    return (
      <Link href="/quote" className={`btn-outline ${cls}`}>
        ✓ Added – view quote
      </Link>
    );
  }
  return (
    <button type="button" className={`btn-primary ${cls}`} onClick={() => add(item)}>
      Add to quote
    </button>
  );
}
