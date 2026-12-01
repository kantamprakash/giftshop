import Link from "next/link";
import { whatsappLink } from "@/lib/site";

export function PageHeader({ crumb, eyebrow, title, children }: { crumb: string; eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="border-b border-mist bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-3">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-muted">
            <li><Link href="/" className="text-brand hover:underline">Home</Link></li>
            <li aria-hidden>/</li>
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>
        <div className="mx-auto mt-6 max-w-3xl text-center">
          {eyebrow && <p className="text-xs font-bold uppercase tracking-widest text-accent-dark">{eyebrow}</p>}
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>
          {children && <div className="mt-3 text-base text-muted">{children}</div>}
          <Link href="/quote" className="mt-3 inline-block border-b border-brand text-sm font-semibold text-brand">Bulk Quote</Link>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { title: "Share your requirement", text: "Pick kits or products, upload your logo and tell us quantity, budget and date." },
  { title: "Get a quote & mock-up", text: "We send a quotation and a design mock-up within one working day." },
  { title: "Approve a sample", text: "See a physical sample with your branding before we produce in bulk." },
  { title: "We deliver", text: "Packed, personalised and delivered to your office anywhere in Chennai." },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center font-display text-2xl font-bold sm:text-3xl">How it works</h2>
      <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="rounded-md border border-mist bg-white p-5 text-center">
            <span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
            <h3 className="mt-3 font-semibold">{s.title}</h3>
            <p className="mt-1 text-sm text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CtaBand({ title = "Planning onboarding, an event or festive gifting?" }: { title?: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4">
      <div className="flex flex-col items-start justify-between gap-6 rounded-xl bg-brand px-8 py-10 text-white sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{title}</h2>
          <p className="mt-2 text-white/75">Tell us your quantity and budget, and get a free quote and mock-up within one working day.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/quote" className="btn-accent">Request a quote</Link>
          <a href={whatsappLink()} className="btn border border-white/30 text-white hover:bg-white/10">WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}

export function LoadError() {
  return (
    <p className="rounded-xl bg-mist p-6 text-center text-muted">
      Our catalogue is temporarily unavailable. Please <a className="underline" href={whatsappLink()}>message us on WhatsApp</a> and we&apos;ll share it directly.
    </p>
  );
}
