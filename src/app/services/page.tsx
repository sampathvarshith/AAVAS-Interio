import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { readDatabase } from "@/lib/db";
import { SectionHeadingReveal } from "@/components/animations/RevealText";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Turnkey Interior Services",
  description:
    "Complete interior solutions in Visakhapatnam — turnkey execution, modular kitchens, wardrobes, living rooms, false ceilings, and 3D visualization.",
};

export default async function ServicesPage() {
  const db = await readDatabase();
  const services = [...db.services].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="pt-18">
      <section className="border-b border-[var(--border-dark)] bg-[var(--bg-dark)] py-16 text-[var(--ink-light)] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
            Capabilities & Execution
          </p>
          <SectionHeadingReveal
            text="End-to-End Interior Architecture"
            className="font-display mt-3 max-w-3xl text-4xl font-normal text-white sm:text-6xl"
          />
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-light-muted)] sm:text-base">
            Whether you need a complete 3BHK turnkey residence or precision modular
            kitchen and wardrobe execution, AAVASA unites design, material sourcing, and
            site supervision under one roof.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl divide-y divide-[var(--border)] px-5 sm:px-8">
          {services.map((srv, idx) => (
            <div
              key={srv.id}
              className="grid gap-10 py-14 first:pt-0 last:pb-0 lg:grid-cols-12 lg:items-center"
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="aspect-[4/3] overflow-hidden bg-[var(--bg-dark)]">
                  <img
                    src={srv.coverImage}
                    alt={srv.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-[11px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase">
                  0{idx + 1} · {srv.timelineEstimate}
                </p>

                <h2 className="font-display mt-2 text-3xl font-normal text-[var(--ink)] sm:text-4xl">
                  {srv.title}
                </h2>
                <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {srv.description}
                </p>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {srv.deliverables.map((d) => (
                    <div key={d} className="flex items-start gap-2 text-xs text-[var(--ink)]">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/services/${srv.slug}`}
                    className="inline-flex items-center gap-2 bg-[var(--cta-bg)] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[var(--cta-text)] uppercase transition-colors hover:bg-[var(--accent)]"
                  >
                    Specifications <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/contact?interest=${encodeURIComponent(srv.title)}`}
                    className="text-xs font-medium tracking-[0.14em] text-[var(--ink)] uppercase hover:text-[var(--accent)]"
                  >
                    Book Consultation →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
