"use client";

import { useCallback, useEffect, useState } from "react";
import { QUOTE_STATUSES, type Quote, type QuoteStatus } from "@/lib/types";
import { AuthError, adminFetch, downloadFile } from "./adminApi";

const STATUS_STYLE: Record<QuoteStatus, string> = {
  NEW: "bg-marigold text-ink",
  CONTACTED: "bg-sky-100 text-sky-900",
  QUOTED: "bg-indigo-100 text-indigo-900",
  SAMPLE_SENT: "bg-purple-100 text-purple-900",
  ADVANCE_PAID: "bg-emerald-100 text-emerald-900",
  IN_PRODUCTION: "bg-teal-100 text-teal-900",
  DELIVERED: "bg-green-600 text-white",
  LOST: "bg-gray-200 text-gray-700",
};

export const statusLabel = (s: QuoteStatus) => s.replaceAll("_", " ").toLowerCase().replace(/^\w/, (c) => c.toUpperCase());

export function QuotesPanel({ onAuthError }: { onAuthError: () => void }) {
  const [quotes, setQuotes] = useState<Quote[] | null>(null);
  const [filter, setFilter] = useState<QuoteStatus | "">("");
  const [selected, setSelected] = useState<Quote | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handle = useCallback((e: unknown) => {
    if (e instanceof AuthError) onAuthError();
    else setError(e instanceof Error ? e.message : String(e));
  }, [onAuthError]);

  useEffect(() => {
    adminFetch<Quote[]>(`/quotes${filter ? `?status=${filter}` : ""}`).then(setQuotes, handle);
  }, [filter, handle]);

  function updated(q: Quote) {
    setQuotes((list) => list?.map((x) => (x.id === q.id ? q : x)) ?? null);
    setSelected(q);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <section>
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-display text-2xl font-semibold">Quote requests</h1>
          <select className="field !w-auto" value={filter} onChange={(e) => setFilter(e.target.value as QuoteStatus | "")}>
            <option value="">All statuses</option>
            {QUOTE_STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
          </select>
        </div>
        {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
        {quotes === null ? (
          <p className="mt-6 text-muted">Loading…</p>
        ) : quotes.length === 0 ? (
          <p className="mt-6 text-muted">No quote requests yet.</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {quotes.map((q) => (
              <li key={q.id}>
                <button
                  onClick={() => setSelected(q)}
                  className={`w-full rounded-xl bg-white p-4 text-left shadow-sm hover:ring-2 hover:ring-marigold ${selected?.id === q.id ? "ring-2 ring-ink" : ""}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold">{q.companyName}</p>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLE[q.status]}`}>{statusLabel(q.status)}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {q.contactName} · {q.totalQuantity} units · {new Date(q.createdAt).toLocaleDateString("en-IN")} · {q.reference}
                  </p>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section>{selected ? <QuoteDetail key={selected.id} quote={selected} onUpdated={updated} onError={handle} /> : <p className="text-muted lg:mt-14">Select a request to see details.</p>}</section>
    </div>
  );
}

function QuoteDetail({ quote: q, onUpdated, onError }: { quote: Quote; onUpdated: (q: Quote) => void; onError: (e: unknown) => void }) {
  const [status, setStatus] = useState(q.status);
  const [notes, setNotes] = useState(q.adminNotes ?? "");
  const [saving, setSaving] = useState(false);
  const phoneDigits = q.phone.replace(/\D/g, "");
  const wa = phoneDigits.length === 10 ? "91" + phoneDigits : phoneDigits;

  async function save() {
    setSaving(true);
    try {
      onUpdated(await adminFetch<Quote>(`/quotes/${q.id}`, { method: "PATCH", body: JSON.stringify({ status, adminNotes: notes }) }));
    } catch (e) {
      onError(e);
    } finally {
      setSaving(false);
    }
  }

  const rows: [string, string | null][] = [
    ["Contact", `${q.contactName}${q.designation ? ` (${q.designation})` : ""}`],
    ["Email", q.email],
    ["Phone", q.phone],
    ["Budget / person", q.budgetPerUnit],
    ["Needed by", q.deliveryDate],
    ["Deliver to", q.deliveryLocation],
    ["Brand colours", q.brandColours],
    ["Personalisation", q.personalization],
    ["Message", q.message],
  ];

  return (
    <article className="rounded-2xl bg-white p-6 shadow-sm lg:sticky lg:top-6">
      <p className="text-sm text-muted">{q.reference} · received {new Date(q.createdAt).toLocaleString("en-IN")}</p>
      <h2 className="mt-1 font-display text-2xl font-semibold">{q.companyName}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        <a className="btn-accent !py-1.5" href={`https://wa.me/${wa}?text=${encodeURIComponent(`Hi ${q.contactName}, thank you for your gifting enquiry (${q.reference}).`)}`} target="_blank" rel="noreferrer">WhatsApp</a>
        <a className="btn-outline !py-1.5" href={`mailto:${q.email}?subject=${encodeURIComponent(`Your quotation ${q.reference}`)}`}>Email</a>
        <a className="btn-outline !py-1.5" href={`tel:${q.phone}`}>Call</a>
      </div>

      <h3 className="mt-6 font-semibold">Items</h3>
      {q.items.length === 0 ? <p className="text-sm text-muted">None (see message)</p> : (
        <table className="mt-2 w-full text-sm">
          <tbody>
            {q.items.map((i) => (
              <tr key={i.type + i.slug} className="border-b border-ink/5">
                <td className="py-1.5">{i.name} <span className="text-xs text-muted">({i.type.toLowerCase()})</span></td>
                <td className="py-1.5 text-right font-semibold">× {i.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <dl className="mt-6 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-[9rem_1fr]">
        {rows.filter(([, v]) => v).map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-muted">{k}</dt>
            <dd className="whitespace-pre-wrap">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex flex-wrap gap-2">
        {q.logoOriginalName && (
          <button className="btn-outline !py-1.5" onClick={() => downloadFile(`/quotes/${q.id}/files/logo`, q.logoOriginalName!).catch(onError)}>
            ⬇ Logo ({q.logoOriginalName})
          </button>
        )}
        {q.namesOriginalName && (
          <button className="btn-outline !py-1.5" onClick={() => downloadFile(`/quotes/${q.id}/files/names`, q.namesOriginalName!).catch(onError)}>
            ⬇ Names ({q.namesOriginalName})
          </button>
        )}
      </div>

      <div className="mt-6 grid gap-3 border-t border-ink/10 pt-6">
        <label className="label" htmlFor="status">Status</label>
        <select id="status" className="field" value={status} onChange={(e) => setStatus(e.target.value as QuoteStatus)}>
          {QUOTE_STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
        </select>
        <label className="label" htmlFor="notes">Internal notes</label>
        <textarea id="notes" rows={4} className="field" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Quoted ₹950/kit, sample on Friday, advance 50%…" />
        <button className="btn-primary justify-self-start" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save"}</button>
      </div>
    </article>
  );
}
