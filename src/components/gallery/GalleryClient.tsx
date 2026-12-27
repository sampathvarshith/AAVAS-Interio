"use client";

import { useState } from "react";
import Link from "next/link";
import { LightboxModal, type LightboxSlide } from "@/components/media/LightboxModal";
import type { Category, GalleryItem } from "@/lib/types";

interface GalleryClientProps {
  items: GalleryItem[];
  categories: Category[];
  initialCategory?: string;
}

export function GalleryClient({
  items,
  categories,
  initialCategory = "all",
}: GalleryClientProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === "all"
      ? items
      : items.filter((item) => item.categorySlug === selectedCategory);

  const slides: LightboxSlide[] = filtered.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: `${item.roomType} · ${item.materialNote}`,
    imageUrl: item.imageUrl,
    videoUrl: item.videoUrl,
  }));

  return (
    <div>
      {initialCategory === "all" && (
        <div className="mb-10 flex flex-wrap gap-6 border-b border-[var(--border)] pb-4 text-xs font-medium">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`border-b pb-2 transition-colors ${
              selectedCategory === "all"
                ? "border-[var(--ink)] text-[var(--ink)]"
                : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            All Spaces ({items.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`border-b pb-2 transition-colors ${
                selectedCategory === cat.slug
                  ? "border-[var(--ink)] text-[var(--ink)]"
                  : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group block text-left"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-dark)]">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              {item.videoUrl && (
                <span className="absolute left-3 top-3 bg-[var(--bg-dark)]/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-[var(--ink-light)] uppercase">
                  Walkthrough
                </span>
              )}
            </div>
            <div className="mt-3.5">
              <p className="text-[11px] font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
                {item.roomType}
              </p>
              <h3 className="font-display mt-1 text-2xl font-normal text-[var(--ink)] group-hover:text-[var(--accent)]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">{item.materialNote}</p>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="border border-[var(--border)] bg-[var(--bg-alt)] p-12 text-center">
          <p className="font-display text-2xl text-[var(--ink)]">
            No gallery items in this category yet.
          </p>
          <Link
            href="/design-gallery"
            className="mt-4 inline-block text-xs font-medium tracking-wider text-[var(--accent)] uppercase underline"
          >
            View all spaces
          </Link>
        </div>
      )}

      <LightboxModal
        slides={slides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
