import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readDatabase } from "@/lib/db";
import { SectionHeadingReveal } from "@/components/animations/RevealText";
import { FAQAccordion } from "@/components/home/FAQAccordion";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about AAVASA Interio’s turnkey packages, timelines, BWP plywood standards, warranties, and payments.",
};

export default async function FAQPage() {
  const db = await readDatabase();
  const faqs = db.faqs
    .filter((f) => f.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="pt-18">
      <section className="border-b border-[var(--border-dark)] bg-[var(--bg-dark)] py-16 text-[var(--ink-light)] sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
            Transparency & Process
          </p>
          <SectionHeadingReveal
            text="Frequently Asked Questions"
            className="font-display mt-3 text-4xl font-normal text-white sm:text-6xl"
          />
          <p className="mt-3 max-w-xl text-sm text-[var(--ink-light-muted)] sm:text-base">
            Everything you need to know about our design workflow, coastal-grade
            materials, timelines, and pricing.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <FAQAccordion faqs={faqs} showCategoryFilter />

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border border-[var(--border)] bg-[var(--bg-alt)] p-8">
            <div>
              <h2 className="font-display text-2xl font-normal text-[var(--ink)]">
                Still have a specific question about your floor plan?
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                Speak directly with our Visakhapatnam design studio.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[var(--cta-bg)] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[var(--cta-text)] uppercase hover:bg-[var(--accent)]"
            >
              Ask Our Studio <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
