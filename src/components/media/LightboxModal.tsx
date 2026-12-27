"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";

export interface LightboxSlide {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  videoUrl?: string;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChangeIndex((activeIndex + 1) % slides.length);
      if (e.key === "ArrowLeft")
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, slides.length, onClose, onChangeIndex]);

  if (activeIndex === null || !slides[activeIndex]) return null;
  const current = slides[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex flex-col bg-[var(--bg-dark)]/95 text-[var(--ink-light)] backdrop-blur-sm"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[var(--border-dark)] px-6 py-4">
        <div>
          <p className="text-[11px] tracking-[0.18em] text-[var(--accent-light)] uppercase">
            {activeIndex + 1} / {slides.length}
          </p>
          <h3 className="font-display text-xl font-medium text-white">
            {current.title}
          </h3>
          {current.subtitle && (
            <p className="text-xs text-[var(--ink-light-muted)]">{current.subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2.5">
          {!current.videoUrl && (
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="flex h-9 w-9 items-center justify-center border border-white/20 text-white transition hover:border-[var(--accent-light)]"
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
            >
              {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
            </button>
          )}
          <Link
            href={`/contact?interest=${encodeURIComponent(current.title)}`}
            onClick={onClose}
            className="hidden bg-[var(--accent)] px-4 py-2 text-xs font-medium tracking-wider text-white uppercase transition hover:bg-[var(--accent-light)] sm:inline-flex"
          >
            Request Similar Design
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="flex h-9 w-9 items-center justify-center border border-white/20 text-white transition hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Canvas */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-10">
        {slides.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onChangeIndex((activeIndex - 1 + slides.length) % slides.length)
            }
            aria-label="Previous item"
            className="absolute left-4 z-10 flex h-10 w-10 items-center justify-center border border-white/20 bg-black/50 text-white transition hover:border-[var(--accent-light)]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="flex max-h-[78vh] max-w-5xl items-center justify-center overflow-auto">
          {current.videoUrl ? (
            <video
              src={current.videoUrl}
              poster={current.imageUrl}
              controls
              autoPlay
              playsInline
              className="max-h-[76vh] w-auto shadow-2xl"
            />
          ) : (
            <img
              src={current.imageUrl}
              alt={current.title}
              className={`max-h-[76vh] w-auto object-contain shadow-2xl transition-transform duration-300 ${
                zoomed ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in"
              }`}
              onClick={() => setZoomed((z) => !z)}
            />
          )}
        </div>

        {slides.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
            aria-label="Next item"
            className="absolute right-4 z-10 flex h-10 w-10 items-center justify-center border border-white/20 bg-black/50 text-white transition hover:border-[var(--accent-light)]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
}
