import Link from "next/link";
import { readDatabase } from "@/lib/db";
import { SectionHeadingReveal } from "@/components/animations/RevealText";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Design Gallery",
  description:
    "Explore curated living rooms, modular kitchens, wardrobes, kids suites, and 3D visualizations crafted by AAVASA Interio.",
};

export default async function DesignGalleryPage() {
  const db = await readDatabase();
  const categories = [...db.categories].sort((a, b) => a.sortOrder - b.sortOrder);
  const items = [...db.galleryItems].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="pt-18">
      <section className="border-b border-[var(--border-dark)] bg-[var(--bg-dark)] py-16 text-[var(--ink-light)] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
            Design Archive
          </p>
          <SectionHeadingReveal
            text="Spaces Crafted with Restraint"
            className="font-display mt-3 max-w-3xl text-4xl font-normal text-white sm:text-6xl"
          />
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-light-muted)] sm:text-base">
            Executed interiors and 3D architectural visualizations across
            Visakhapatnam residences. Select any plate to inspect in full screen.
          </p>

          <div className="mt-8 flex flex-wrap gap-5 text-xs">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/design-gallery/${c.slug}`}
                className="border-b border-white/20 pb-1 text-white/80 transition-colors hover:border-[var(--accent-light)] hover:text-white"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <GalleryClient items={items} categories={categories} />
        </div>
      </section>
    </div>
  );
}
