import "server-only";
import type { GiftKit, KitType, Product, ProductCategory } from "./types";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:8080";

/** Uncached on purpose: edits in the admin panel show up immediately. */
async function get<T>(path: string): Promise<T | null> {
  const res = await fetch(`${BACKEND}${path}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Backend ${path} returned ${res.status}`);
  return res.json() as Promise<T>;
}

export async function getProducts(category?: ProductCategory) {
  return (await get<Product[]>(`/api/products${category ? `?category=${category}` : ""}`)) ?? [];
}

export const getProduct = (slug: string) => get<Product>(`/api/products/${encodeURIComponent(slug)}`);

export async function getKits(type?: KitType) {
  return (await get<GiftKit[]>(`/api/kits${type ? `?type=${type}` : ""}`)) ?? [];
}

export const getKit = (slug: string) => get<GiftKit>(`/api/kits/${encodeURIComponent(slug)}`);
