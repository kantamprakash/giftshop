import type { Metadata } from "next";
import { PageHeader } from "@/components/Sections";
import { QuoteForm } from "./QuoteForm";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: "Request a quotation for customised corporate gifts and welcome kits. Upload your logo, choose quantities and get a quote within one working day.",
};

export default function QuotePage() {
  return (
    <>
      <PageHeader crumb="Get a Quote" eyebrow="Free quote" title="Request a quotation">
        Tell us what you need. We&apos;ll reply within one working day with pricing and a design mock-up. No payment needed now.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-4 py-10">
        <QuoteForm />
      </section>
    </>
  );
}
