import { readDatabase } from "@/lib/db";
import { SectionHeadingReveal } from "@/components/animations/RevealText";
import { EstimatorClient } from "@/components/estimator/EstimatorClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Interior Cost Estimator",
  description:
    "Calculate an instant, transparent interior design budget for your 2BHK, 3BHK, or villa in Visakhapatnam.",
};

export default async function CostEstimatorPage() {
  const db = await readDatabase();

  return (
    <div className="pt-18">
      <section className="border-b border-[var(--border-dark)] bg-[var(--bg-dark)] py-16 text-[var(--ink-light)] sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
            Transparent Budgeting
          </p>
          <SectionHeadingReveal
            text="Interior Cost Estimator"
            className="font-display mt-3 text-4xl font-normal text-white sm:text-6xl"
          />
          <p className="mt-3 max-w-xl text-sm text-[var(--ink-light-muted)] sm:text-base">
            Configure your carpet area, finish tier, modular kitchen, wardrobes, and
            false ceiling scope for a realistic turnkey investment range.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <EstimatorClient config={db.estimatorConfig} />
        </div>
      </section>
    </div>
  );
}
