import Link from "next/link";
import { whatsappLink } from "@/lib/site";

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="kolam-dots border-b border-ink/10">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-widest text-marigold-dark">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-lg text-muted">{children}</div>}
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
      <h2 className="font-display text-3xl font-semibold">How it works</h2>
      <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="rounded-2xl bg-white p-5 shadow-sm">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-marigold font-bold">{i + 1}</span>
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
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-ink px-8 py-10 text-white sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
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
    <p className="rounded-xl bg-sand p-6 text-center text-muted">
      Our catalogue is temporarily unavailable. Please <a className="underline" href={whatsappLink()}>message us on WhatsApp</a> and we&apos;ll share it directly.
    </p>
  );
}
