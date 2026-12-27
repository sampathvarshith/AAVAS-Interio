import { readDatabase } from "@/lib/db";
import { SectionHeadingReveal } from "@/components/animations/RevealText";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Book Free Consultation & Contact",
  description:
    "Book a free interior design consultation and site visit with AAVASA Interio in Visakhapatnam.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  const { interest } = await searchParams;
  const db = await readDatabase();
  const content = db.homepageContent;
  const whatsappUrl = `https://wa.me/${content.whatsappNumber}?text=${encodeURIComponent(
    `Hello AAVASA Interio, I would like to book a consultation${
      interest ? ` regarding ${interest}` : ""
    }.`
  )}`;

  return (
    <div className="pt-18">
      <section className="border-b border-[var(--border-dark)] bg-[var(--bg-dark)] py-16 text-[var(--ink-light)] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
            Consultation & Site Audit
          </p>
          <SectionHeadingReveal
            text="Let’s Shape Your Residence Together"
            className="font-display mt-3 max-w-3xl text-4xl font-normal text-white sm:text-6xl"
          />
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-light-muted)] sm:text-base">
            Share your floor plan or possession timeline. Our senior design team in
            Visakhapatnam will connect within 24 hours.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-5">
              <div className="border border-[var(--border)] bg-[var(--bg-alt)] p-8">
                <h2 className="font-display text-3xl font-normal text-[var(--ink)]">
                  Visakhapatnam Studio
                </h2>
                <div className="mt-6 space-y-4 text-sm text-[var(--ink-muted)]">
                  <p>
                    <strong className="block text-xs text-[var(--ink)] uppercase">Address</strong>
                    {content.studioLocation}
                  </p>
                  <p>
                    <strong className="block text-xs text-[var(--ink)] uppercase">Phone</strong>
                    <a href={`tel:${content.studioPhone}`} className="hover:text-[var(--ink)]">
                      {content.studioPhone}
                    </a>
                  </p>
                  <p>
                    <strong className="block text-xs text-[var(--ink)] uppercase">Email</strong>
                    <a href={`mailto:${content.studioEmail}`} className="hover:text-[var(--ink)]">
                      {content.studioEmail}
                    </a>
                  </p>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-full items-center justify-center bg-[var(--cta-bg)] px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-[var(--cta-text)] uppercase transition-colors hover:bg-[var(--accent)]"
                >
                  Chat Directly on WhatsApp
                </a>
              </div>

              <div className="border-t border-[var(--border)] pt-6 text-xs leading-relaxed text-[var(--ink-muted)]">
                <p className="font-medium text-[var(--ink)] uppercase">Studio Hours</p>
                <p className="mt-1">Monday – Saturday: 10:00 AM – 7:30 PM</p>
                <p>Sunday: By prior site-visit appointment</p>
              </div>
            </div>

            <div className="border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-10 lg:col-span-7">
              <h2 className="font-display mb-6 text-3xl font-normal text-[var(--ink)]">
                Request a Consultation
              </h2>
              <ConsultationForm
                defaultService={interest || "Complete Turnkey Home Interiors"}
                defaultSource="contact"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
