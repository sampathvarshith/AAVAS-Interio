import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { readDatabase } from "@/lib/db";
import { SectionHeadingReveal } from "@/components/animations/RevealText";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Modular Kitchens",
  description:
    "Coastal-resilient BWP marine-grade modular kitchens in Visakhapatnam by AAVASA Interio.",
};

export default async function ModularKitchensPage() {
  const db = await readDatabase();
  const kitchenService = db.services.find((s) => s.slug === "modular-kitchens");

  return (
    <div className="pt-18">
      <section className="bg-[var(--bg-dark)] py-16 text-[var(--ink-light)] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
                Modular Kitchens · Visakhapatnam
              </p>
              <SectionHeadingReveal
                text="Engineered for Coastal Humidity & Indian Cooking"
                className="font-display mt-3 text-4xl font-normal text-white sm:text-5xl"
              />
              <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-[var(--ink-light-muted)] sm:text-base">
                {kitchenService?.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/cost-estimator"
                  className="inline-flex items-center gap-2 bg-[var(--accent)] px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-white uppercase hover:bg-[var(--accent-light)]"
                >
                  Estimate Kitchen Budget <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact?interest=Modular%20Kitchen"
                  className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-white uppercase hover:border-white"
                >
                  Book Kitchen Audit
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden bg-[var(--bg-dark-elevated)]">
                <img
                  src="/media/gallery/highlights-crockery-unit.jpg"
                  alt="AAVASA Modular Kitchen and Crockery Unit"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-normal text-[var(--ink)]">
                Kitchen Configurations
              </h2>
              <ul className="mt-5 divide-y divide-[var(--border)] border-t border-b border-[var(--border)] text-sm text-[var(--ink-muted)]">
                {[
                  "L-Shaped & Parallel Coastal Apartment Kitchens",
                  "U-Shaped High-Storage Family Kitchens",
                  "Island & Breakfast-Counter Open Kitchens",
                  "Integrated Tall Pantry, Built-in Oven & Crockery Units",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 py-3.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-[var(--border)] bg-[var(--bg-alt)] p-8">
              <h2 className="font-display text-3xl font-normal text-[var(--ink)]">
                Core Material Standards
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {(kitchenService?.materials ?? []).map((m) => (
                  <span
                    key={m}
                    className="border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-2 text-xs text-[var(--ink)]"
                  >
                    {m}
                  </span>
                ))}
              </div>
              <Link
                href="/design-gallery/modular-kitchens"
                className="mt-8 inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--ink)] uppercase hover:text-[var(--accent)]"
              >
                View Kitchen Gallery <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
