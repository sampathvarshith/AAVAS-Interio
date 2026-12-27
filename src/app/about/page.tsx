import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readDatabase } from "@/lib/db";
import { ParallaxFrame, SectionHeadingReveal } from "@/components/animations/RevealText";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About AAVASA Interio",
  description:
    "Discover AAVASA Interio — Visakhapatnam’s architectural interior design and turnkey execution studio.",
};

export default async function AboutPage() {
  const db = await readDatabase();
  const content = db.homepageContent;

  return (
    <div className="pt-18">
      <section className="border-b border-[var(--border-dark)] bg-[var(--bg-dark)] py-16 text-[var(--ink-light)] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
            About the Studio
          </p>
          <SectionHeadingReveal
            text="Designing Calm, Enduring Homes for Coastal Andhra"
            className="font-display mt-3 max-w-3xl text-4xl font-normal text-white sm:text-6xl"
          />
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-light-muted)] sm:text-base">
            {content.philosophyBody}
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <ParallaxFrame>
                <img
                  data-parallax-media
                  src="/media/gallery/3d-living-hero.jpg"
                  alt="AAVASA Interio Studio Aesthetic"
                  className="aspect-[16/11] w-full object-cover"
                />
              </ParallaxFrame>
            </div>

            <div className="space-y-8 lg:col-span-6">
              <div>
                <h2 className="font-display text-3xl font-normal text-[var(--ink)] sm:text-4xl">
                  Why Homeowners Trust AAVASA
                </h2>
                <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  Too often, homeowners are forced to coordinate between an independent
                  architect, unverified carpenters, ceiling contractors, and hardware
                  vendors. AAVASA Interio unifies architectural visualization and
                  precision execution under a single accountable studio.
                </p>
              </div>

              <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                {[
                  {
                    title: "3D-Validated Decisions",
                    desc: "Review daylight, textures, and furniture clearances before site work starts.",
                  },
                  {
                    title: "Honest Material BOQ",
                    desc: "Transparent plywood grades (IS:710 BWP / BWR), laminates, and hardware brands.",
                  },
                  {
                    title: "Dedicated Site Supervision",
                    desc: "Consistent weekly progress tracking from civil prep to final clean handover.",
                  },
                  {
                    title: "Coastal Longevity",
                    desc: "Moisture-sealed edge banding and rust-resistant hardware built for Vizag.",
                  },
                ].map((pillar) => (
                  <div key={pillar.title} className="py-4">
                    <h3 className="text-sm font-medium text-[var(--ink)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[var(--cta-bg)] px-7 py-3.5 text-xs font-medium tracking-[0.14em] text-[var(--cta-text)] uppercase transition-colors hover:bg-[var(--accent)]"
                >
                  Schedule a Studio Visit <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
