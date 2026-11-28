"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useQuoteCart } from "@/components/QuoteCart";
import { whatsappLink } from "@/lib/site";
import { rupees } from "@/lib/types";

const BUDGETS = ["Under ₹500", "₹500 – ₹1,000", "₹1,000 – ₹2,000", "₹2,000 – ₹5,000", "Above ₹5,000", "Not sure yet"];
const MAX_FILE = 10 * 1024 * 1024;

type State = { kind: "idle" } | { kind: "sending" } | { kind: "error"; message: string } | { kind: "done"; reference: string };

export function QuoteForm() {
  const { items, ready, setQuantity, remove, clear } = useQuoteCart();
  const [state, setState] = useState<State>({ kind: "idle" });
  const [today, setToday] = useState<string | undefined>();
  // eslint-disable-next-line react-hooks/set-state-in-effect -- date is only known in the browser, not at prerender
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (k: string) => {
      const v = String(form.get(k) ?? "").trim();
      return v === "" ? null : v;
    };

    if (items.length === 0 && !text("message")) {
      setState({ kind: "error", message: "Add a kit or product from the catalogue, or describe what you need in the message box." });
      return;
    }
    for (const key of ["logo", "names"]) {
      const f = form.get(key);
      if (f instanceof File && f.size > MAX_FILE) {
        setState({ kind: "error", message: `${f.name} is larger than 10 MB. Please send a smaller file or share it on WhatsApp.` });
        return;
      }
    }

    const quote = {
      companyName: text("companyName"),
      contactName: text("contactName"),
      designation: text("designation"),
      email: text("email"),
      phone: text("phone"),
      budgetPerUnit: text("budgetPerUnit"),
      deliveryDate: text("deliveryDate"),
      deliveryLocation: text("deliveryLocation"),
      personalization: text("personalization"),
      brandColours: text("brandColours"),
      message: text("message"),
      website: text("website"),
      items: items.map((i) => ({ type: i.type, slug: i.slug, quantity: i.quantity })),
    };

    const body = new FormData();
    body.append("quote", new Blob([JSON.stringify(quote)], { type: "application/json" }));
    for (const key of ["logo", "names"]) {
      const f = form.get(key);
      if (f instanceof File && f.size > 0) body.append(key, f);
    }

    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/quotes", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try again or WhatsApp us.");
      clear();
      setState({ kind: "done", reference: data.reference });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setState({ kind: "error", message: err instanceof Error ? err.message : String(err) });
    }
  }

  if (state.kind === "done") {
    return (
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center shadow-sm">
        <p className="text-4xl" aria-hidden>🎁</p>
        <h2 className="mt-3 font-display text-3xl font-semibold">Thank you! We&apos;ve got your request.</h2>
        <p className="mt-3 text-muted">
          Your reference is <strong className="text-ink">{state.reference}</strong>. We&apos;ll send your quotation within one
          working day. A confirmation email is on its way.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={whatsappLink(`Hi, I just sent quote request ${state.reference}.`)} className="btn-accent">
            Speed it up on WhatsApp
          </a>
          <Link href="/corporate-gifts" className="btn-outline">Keep browsing</Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
      {/* Items */}
      <div className="rounded-2xl bg-white p-6 shadow-sm lg:sticky lg:top-24 lg:self-start">
        <h2 className="font-display text-xl font-semibold">Your selection</h2>
        {!ready ? null : items.length === 0 ? (
          <p className="mt-3 text-sm text-muted">
            Nothing added yet. Browse <Link href="/welcome-kits" className="underline">welcome kits</Link> or the{" "}
            <Link href="/corporate-gifts" className="underline">catalogue</Link> and click &ldquo;Add to quote&rdquo;, or
            just describe your requirement in the form.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-ink/10">
            {items.map((i) => (
              <li key={`${i.type}-${i.slug}`} className="py-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{i.name}</p>
                    <p className="text-xs text-muted">from {rupees(i.startingPrice)} · min {i.minOrderQty}</p>
                  </div>
                  <button type="button" onClick={() => remove(i.slug, i.type)} className="text-xs text-muted underline">
                    Remove
                  </button>
                </div>
                <label className="mt-2 flex items-center gap-2 text-sm">
                  Quantity
                  <input
                    type="number"
                    min={1}
                    max={100000}
                    required
                    value={i.quantity}
                    onChange={(e) => setQuantity(i.slug, i.type, Math.max(1, Number(e.target.value) || 1))}
                    className="field !w-28"
                  />
                </label>
                {i.quantity < i.minOrderQty && (
                  <p className="mt-1 text-xs text-marigold-dark">Below our usual minimum of {i.minOrderQty}. We&apos;ll check what&apos;s possible.</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Details */}
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-2 font-display text-xl font-semibold">Your details</legend>
          <Field label="Company name *" name="companyName" required autoComplete="organization" />
          <Field label="Your name *" name="contactName" required autoComplete="name" />
          <Field label="Designation" name="designation" placeholder="e.g. HR Manager" autoComplete="organization-title" />
          <Field label="Work email *" name="email" type="email" required autoComplete="email" />
          <Field label="Phone / WhatsApp *" name="phone" type="tel" required pattern="[+0-9 ()\-]{8,20}" autoComplete="tel" />
          <div>
            <label className="label" htmlFor="budgetPerUnit">Budget per person</label>
            <select id="budgetPerUnit" name="budgetPerUnit" className="field" defaultValue="">
              <option value="">Select…</option>
              {BUDGETS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
        </fieldset>

        <fieldset className="mt-8 grid gap-4 sm:grid-cols-2">
          <legend className="mb-2 font-display text-xl font-semibold">Customisation & delivery</legend>
          <div>
            <label className="label" htmlFor="logo">Company logo</label>
            <input id="logo" name="logo" type="file" accept=".png,.jpg,.jpeg,.webp,.svg,.pdf,.ai,.eps,.cdr" className="field file:mr-3 file:rounded-full file:border-0 file:bg-sand file:px-3 file:py-1" />
            <p className="mt-1 text-xs text-muted">PNG, SVG, PDF or AI. Max 10 MB.</p>
          </div>
          <div>
            <label className="label" htmlFor="names">Employee names list</label>
            <input id="names" name="names" type="file" accept=".csv,.xlsx,.xls,.txt,.pdf,.docx" className="field file:mr-3 file:rounded-full file:border-0 file:bg-sand file:px-3 file:py-1" />
            <p className="mt-1 text-xs text-muted">Excel or CSV, if each gift gets a name.</p>
          </div>
          <Field label="Brand colours" name="brandColours" placeholder="e.g. Navy #13293D, Orange" />
          <Field label="Needed by" name="deliveryDate" type="date" min={today} />
          <div className="sm:col-span-2">
            <Field label="Delivery location" name="deliveryLocation" placeholder="e.g. Sholinganallur, OMR" />
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="personalization">Personalisation details</label>
            <textarea id="personalization" name="personalization" rows={3} className="field" placeholder="Names on bottles, a message on the welcome card, special packaging…" />
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="message">Anything else?</label>
            <textarea id="message" name="message" rows={3} className="field" placeholder="Occasion, event details, or a product you didn't find on the site" />
          </div>
        </fieldset>

        {/* Honeypot: hidden from people, bots fill it in */}
        <div className="hidden" aria-hidden>
          <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>

        {state.kind === "error" && (
          <p role="alert" className="mt-6 rounded-lg bg-red-50 p-3 text-sm text-red-800">{state.message}</p>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button type="submit" className="btn-accent !px-8 !py-3 !text-base" disabled={state.kind === "sending"}>
            {state.kind === "sending" ? "Sending…" : "Send quote request"}
          </button>
          <p className="text-xs text-muted">We reply within one working day. Your details are only used to prepare your quote.</p>
        </div>
      </div>
    </form>
  );
}

function Field({ label, name, ...rest }: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <input id={name} name={name} className="field" {...rest} />
    </div>
  );
}
