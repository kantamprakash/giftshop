import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getKits, getProducts } from "@/lib/api";
import { site } from "@/lib/site";

const STATIC = ["", "/welcome-kits", "/corporate-gifts", "/gift-hampers", "/year-round-gifting", "/about", "/contact", "/quote"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection(); // build at request time so new products appear immediately
  const [kits, products] = await Promise.all([getKits().catch(() => []), getProducts().catch(() => [])]);
  return [
    ...STATIC.map((p) => ({ url: `${site.url}${p}` })),
    ...kits.map((k) => ({ url: `${site.url}/kits/${k.slug}` })),
    ...products.map((p) => ({ url: `${site.url}/products/${p.slug}` })),
  ];
}
