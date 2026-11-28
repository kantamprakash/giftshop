"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export interface CartItem {
  type: "PRODUCT" | "KIT";
  slug: string;
  name: string;
  quantity: number;
  minOrderQty: number;
  startingPrice: number;
}

interface QuoteCart {
  items: CartItem[];
  ready: boolean;
  add: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  setQuantity: (slug: string, type: CartItem["type"], quantity: number) => void;
  remove: (slug: string, type: CartItem["type"]) => void;
  clear: () => void;
}

const KEY = "quote-cart-v1";
const Ctx = createContext<QuoteCart | null>(null);

export function QuoteCartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from localStorage once on mount
      if (saved) setItems(JSON.parse(saved));
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  const add = useCallback<QuoteCart["add"]>((item, quantity) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === item.slug && i.type === item.type);
      if (existing) return prev;
      return [...prev, { ...item, quantity: quantity ?? item.minOrderQty }];
    });
  }, []);

  const setQuantity = useCallback<QuoteCart["setQuantity"]>((slug, type, quantity) => {
    setItems((prev) => prev.map((i) => (i.slug === slug && i.type === type ? { ...i, quantity } : i)));
  }, []);

  const remove = useCallback<QuoteCart["remove"]>((slug, type) => {
    setItems((prev) => prev.filter((i) => !(i.slug === slug && i.type === type)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(() => ({ items, ready, add, setQuantity, remove, clear }), [items, ready, add, setQuantity, remove, clear]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useQuoteCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useQuoteCart must be used inside QuoteCartProvider");
  return ctx;
}
