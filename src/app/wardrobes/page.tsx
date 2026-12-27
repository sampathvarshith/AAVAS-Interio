import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { readDatabase } from "@/lib/db";
import { SectionHeadingReveal } from "@/components/animations/RevealText";
import { VideoPlayer } from "@/components/media/VideoPlayer";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Bespoke Wardrobes & Storage",
  description:
    "Sliding, hinged, and walk-in wardrobes with integrated lofts crafted in Visakhapatnam by AAVASA Interio.",
};

export default async function WardrobesPage() {
  const db = await readDatabase();
  const wardrobeService = db.services.find((s) => s.slug === "wardrobes-and-storage");

  return (
    <div className="pt-18">
      <section className="bg-[var(--bg-dark)] py-16 text-[var(--ink-light)] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
                Wardrobes & Storage Architecture
              </p>
              <SectionHeadingReveal
                text="Floor-to-Ceiling Calm, Tailored to Every Inch"
                className="font-display mt-3 text-4xl font-normal text-white sm:text-5xl"
              />
              <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[var(--ink-light-muted)] sm:text-base">
                {wardrobeService?.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact?interest=Bespoke%20Wardrobes"
                  className="inline-flex items-center gap-2 bg-[var(--accent)] px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-white uppercase hover:bg-[var(--accent-light)]"
                >
                  Book Wardrobe Consultation <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/design-gallery/bedrooms-wardrobes"
                  className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-white uppercase hover:border-white"
                >
                  Explore Bedroom Gallery
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <VideoPlayer
                src="/media/videos/bedroom-wardrobe.mp4"
                poster="/media/posters/bedroom-wardrobe.jpg"
                title="Madhurawada Master Bedroom Sliding Wardrobe"
                badge="Walkthrough"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-normal text-[var(--ink)]">
                Wardrobe Configurations
              </h2>
              <ul className="mt-5 divide-y divide-[var(--border)] border-t border-b border-[var(--border)] text-sm text-[var(--ink-muted)]">
                {(wardrobeService?.deliverables ?? []).map((d) => (
                  <li key={d} className="flex items-start gap-2.5 py-3.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[var(--border)] bg-[var(--bg-alt)] p-8">
              <h2 className="font-display text-3xl font-normal text-[var(--ink)]">
                Finishes & Hardware
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {(wardrobeService?.materials ?? []).map((m) => (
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
        </div>
      </section>
    </div>
  );
}
