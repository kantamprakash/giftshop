"use client";

import { useCallback, useEffect, useState } from "react";
import { CATEGORY_LABELS, KIT_TYPE_LABELS, rupees, type GiftKit, type KitType, type Product, type ProductCategory } from "@/lib/types";
import { AuthError, adminFetch } from "./adminApi";

type Kind = "products" | "kits";
type Item = Product | GiftKit;

const EMPTY_PRODUCT: Omit<Product, "id"> = {
  slug: "", name: "", category: "DRINKWARE", shortDescription: "", description: "", startingPrice: 0, minOrderQty: 25,
  leadTimeDays: 7, customizationOptions: ["Logo"], imageUrl: null, featured: false, active: true, sortOrder: 100,
};
const EMPTY_KIT: Omit<GiftKit, "id"> = {
  slug: "", name: "", kitType: "WELCOME_KIT", shortDescription: "", description: "", contents: [], startingPrice: 0,
  minOrderQty: 25, leadTimeDays: 10, imageUrl: null, active: true, sortOrder: 100,
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function CatalogPanel({ kind, onAuthError }: { kind: Kind; onAuthError: () => void }) {
  const [items, setItems] = useState<Item[] | null>(null);
  const [editing, setEditing] = useState<Partial<Item> | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handle = useCallback((e: unknown) => {
    if (e instanceof AuthError) onAuthError();
    else setError(e instanceof Error ? e.message : String(e));
  }, [onAuthError]);

  const load = useCallback(() => adminFetch<Item[]>(`/${kind}`).then(setItems, handle), [kind, handle]);
  useEffect(() => { load(); }, [load]);

  async function remove(item: Item) {
    if (!confirm(`Delete "${item.name}"? To hide it temporarily, untick "Visible on site" instead.`)) return;
    try {
      await adminFetch(`/${kind}/${item.id}`, { method: "DELETE" });
      load();
    } catch (e) { handle(e); }
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-semibold capitalize">{kind}</h1>
        <button className="btn-accent" onClick={() => { setError(null); setEditing(kind === "kits" ? { ...EMPTY_KIT } : { ...EMPTY_PRODUCT }); }}>
          + Add {kind === "kits" ? "kit" : "product"}
        </button>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}

      {editing && (
        <Editor
          kind={kind}
          initial={editing}
          onCancel={() => setEditing(null)}
          onSaved={() => { setEditing(null); load(); }}
          onError={handle}
        />
      )}

      <div className="mt-4 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-sand text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">{kind === "kits" ? "Type" : "Category"}</th>
              <th className="p-3">From</th>
              <th className="p-3">Min qty</th>
              <th className="p-3">Visible</th>
              <th className="p-3" />
            </tr>
          </thead>
          <tbody>
            {items?.map((i) => (
              <tr key={i.id} className="border-t border-ink/5">
                <td className="p-3 font-medium">{i.name}</td>
                <td className="p-3">{"kitType" in i ? KIT_TYPE_LABELS[i.kitType] : CATEGORY_LABELS[i.category]}</td>
                <td className="p-3">{rupees(i.startingPrice)}</td>
                <td className="p-3">{i.minOrderQty}</td>
                <td className="p-3">{i.active ? "Yes" : "Hidden"}</td>
                <td className="p-3 text-right">
                  <button className="mr-3 underline" onClick={() => { setError(null); setEditing(i); }}>Edit</button>
                  <button className="text-red-700 underline" onClick={() => remove(i)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {items === null && <p className="p-4 text-muted">Loading…</p>}
      </div>
    </div>
  );
}

function Editor({ kind, initial, onCancel, onSaved, onError }: {
  kind: Kind; initial: Partial<Item>; onCancel: () => void; onSaved: () => void; onError: (e: unknown) => void;
}) {
  const [v, setV] = useState<Record<string, unknown>>(initial as Record<string, unknown>);
  const [listText, setListText] = useState(
    ((kind === "kits" ? (initial as GiftKit).contents : (initial as Product).customizationOptions) ?? []).join("\n"),
  );
  const [busy, setBusy] = useState(false);
  const isNew = !initial.id;
  const set = (k: string, val: unknown) => setV((prev) => ({ ...prev, [k]: val }));

  async function upload(file: File) {
    const body = new FormData();
    body.append("file", file);
    try {
      const { url } = await adminFetch<{ url: string }>("/images", { method: "POST", body });
      set("imageUrl", url);
    } catch (e) { onError(e); }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const list = listText.split("\n").map((s) => s.trim()).filter(Boolean);
    const payload = { ...v, slug: (v.slug as string) || slugify(String(v.name)), ...(kind === "kits" ? { contents: list } : { customizationOptions: list }) };
    setBusy(true);
    try {
      await adminFetch(isNew ? `/${kind}` : `/${kind}/${initial.id}`, { method: isNew ? "POST" : "PUT", body: JSON.stringify(payload) });
      onSaved();
    } catch (err) { onError(err); } finally { setBusy(false); }
  }

  const text = (k: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label className="label" htmlFor={k}>{label}</label>
      <input id={k} className="field" value={String(v[k] ?? "")} onChange={(e) => set(k, props.type === "number" ? Number(e.target.value) : e.target.value)} {...props} />
    </div>
  );

  return (
    <form onSubmit={save} className="mt-4 grid gap-4 rounded-2xl border-2 border-marigold bg-white p-6 sm:grid-cols-2">
      <h2 className="font-display text-xl font-semibold sm:col-span-2">{isNew ? "New" : "Edit"} {kind === "kits" ? "kit" : "product"}</h2>
      {text("name", "Name *", { required: true })}
      {text("slug", "URL slug (auto from name if empty)", { pattern: "[a-z0-9]+(-[a-z0-9]+)*" })}
      <div>
        <label className="label" htmlFor="cat">{kind === "kits" ? "Type" : "Category"}</label>
        {kind === "kits" ? (
          <select id="cat" className="field" value={String(v.kitType)} onChange={(e) => set("kitType", e.target.value as KitType)}>
            {Object.entries(KIT_TYPE_LABELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
        ) : (
          <select id="cat" className="field" value={String(v.category)} onChange={(e) => set("category", e.target.value as ProductCategory)}>
            {Object.entries(CATEGORY_LABELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
        )}
      </div>
      {text("startingPrice", "Starting price (₹) *", { type: "number", min: 0, required: true })}
      {text("minOrderQty", "Minimum order qty *", { type: "number", min: 1, required: true })}
      {text("leadTimeDays", "Lead time (working days) *", { type: "number", min: 1, required: true })}
      <div className="sm:col-span-2">{text("shortDescription", "Short description (shown on cards) *", { required: true, maxLength: 300 })}</div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="description">Full description</label>
        <textarea id="description" rows={3} className="field" value={String(v.description ?? "")} onChange={(e) => set("description", e.target.value)} />
      </div>
      <div>
        <label className="label" htmlFor="list">{kind === "kits" ? "What's inside (one per line) *" : "Customisation options (one per line)"}</label>
        <textarea id="list" rows={5} className="field" value={listText} onChange={(e) => setListText(e.target.value)} required={kind === "kits"} />
      </div>
      <div>
        <label className="label" htmlFor="img">Photo</label>
        {typeof v.imageUrl === "string" && v.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={v.imageUrl} alt="" className="mb-2 h-28 rounded-lg object-cover" />
        )}
        <input id="img" type="file" accept=".png,.jpg,.jpeg,.webp" className="field" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        {typeof v.imageUrl === "string" && v.imageUrl && (
          <button type="button" className="mt-1 text-xs underline" onClick={() => set("imageUrl", null)}>Remove photo</button>
        )}
        <div className="mt-4">{text("sortOrder", "Sort order (lower shows first)", { type: "number" })}</div>
      </div>
      <div className="flex flex-wrap gap-6 sm:col-span-2">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(v.active)} onChange={(e) => set("active", e.target.checked)} /> Visible on site</label>
        {kind === "products" && (
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(v.featured)} onChange={(e) => set("featured", e.target.checked)} /> Featured on home page</label>
        )}
      </div>
      <div className="flex gap-3 sm:col-span-2">
        <button className="btn-primary" disabled={busy}>{busy ? "Saving…" : "Save"}</button>
        <button type="button" className="btn-outline" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
