import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { readDatabase } from "@/lib/db";
import { SectionHeadingReveal } from "@/components/animations/RevealText";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

export const dynamic = "force-dynamic";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDatabase();
  const service = db.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = db.services.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="pt-18">
      <section className="border-b border-[var(--border)] bg-[var(--bg-alt)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--accent)] uppercase hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Services
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeadingReveal
                text={service.title}
                className="font-display text-4xl font-normal text-[var(--ink)] sm:text-5xl"
              />
              <p className="mt-3 text-base font-medium text-[var(--accent)]">
                {service.tagline}
              </p>
              <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                {service.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-6 border-t border-[var(--border)] pt-5 text-xs text-[var(--ink-muted)]">
                <span>
                  <strong className="text-[var(--ink)]">Timeline:</strong>{" "}
                  {service.timelineEstimate}
                </span>
                <span>
                  <strong className="text-[var(--ink)]">Scope:</strong>{" "}
                  {service.startingNote}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-dark)]">
                <img
                  src={service.coverImage}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-6">
              <div>
                <h2 className="font-display text-3xl font-normal text-[var(--ink)]">
                  Scope & Deliverables
                </h2>
                <ul className="mt-5 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3 py-3.5 text-sm text-[var(--ink-muted)]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-3xl font-normal text-[var(--ink)]">
                  Material Specifications
                </h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.materials.map((m) => (
                    <span
                      key={m}
                      className="border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-2 text-xs text-[var(--ink)]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border border-[var(--border-dark)] bg-[var(--bg-dark)] p-6 text-[var(--ink-light)] sm:p-8 lg:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
                Service Enquiry
              </p>
              <h3 className="font-display mt-2 text-3xl font-normal text-white">
                Book a Consultation for {service.shortTitle}
              </h3>
              <p className="mt-2 mb-6 text-sm text-[var(--ink-light-muted)]">
                Share your property details and our Visakhapatnam team will prepare a
                tailored scope and site measurement slot.
              </p>
              <ConsultationForm
                dark
                compact
                defaultService={service.title}
                defaultSource="consultation"
              />
            </div>
          </div>

          <div className="mt-20 border-t border-[var(--border)] pt-14">
            <h2 className="font-display text-3xl font-normal text-[var(--ink)]">
              Related Services
            </h2>
            <div className="mt-6 grid gap-8 md:grid-cols-3">
              {otherServices.map((s) => (
                <Link
                  key={s.id}
                  href={`/services/${s.slug}`}
                  className="group border-t border-[var(--border)] pt-5 transition-colors hover:border-[var(--ink)]"
                >
                  <h3 className="font-display text-2xl font-normal text-[var(--ink)] group-hover:text-[var(--accent)]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--ink-muted)]">{s.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] uppercase">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
