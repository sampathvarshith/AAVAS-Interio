import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { readDatabase } from "@/lib/db";
import { SectionHeadingReveal } from "@/components/animations/RevealText";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const dynamic = "force-dynamic";

export default async function DesignCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const db = await readDatabase();
  const category = db.categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const items = db.galleryItems
    .filter((g) => g.categorySlug === slug)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="pt-18">
      <section className="border-b border-[var(--border)] bg-[var(--bg-alt)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            href="/design-gallery"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--accent)] uppercase hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Design Archive
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeadingReveal
                text={category.name}
                className="font-display text-4xl font-normal text-[var(--ink)] sm:text-5xl"
              />
              <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                {category.description}
              </p>

              {category.materialFocus.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {category.materialFocus.map((mat) => (
                    <span
                      key={mat}
                      className="border border-[var(--border)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs text-[var(--ink)]"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={`/contact?interest=${encodeURIComponent(category.name)}`}
                  className="inline-flex items-center gap-2 bg-[var(--cta-bg)] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[var(--cta-text)] uppercase transition-colors hover:bg-[var(--accent)]"
                >
                  Request Custom Design <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/cost-estimator"
                  className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg-surface)] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[var(--ink)] uppercase hover:border-[var(--ink)]"
                >
                  Estimate Budget
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden bg-[var(--bg-dark)]">
                <img
                  src={category.coverImage}
                  alt={category.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <GalleryClient
            items={items}
            categories={db.categories}
            initialCategory={category.slug}
          />
        </div>
      </section>
    </div>
  );
}
