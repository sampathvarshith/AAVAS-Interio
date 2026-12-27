"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="border-t border-[var(--border-dark)] bg-[var(--bg-dark)] text-[var(--ink-light)]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/brand/logo.png"
                alt="AAVASA Interio"
                className="h-10 w-auto object-contain"
              />
              <div>
                <p className="font-display text-xl font-medium tracking-[0.06em]">
                  AAVASA INTERIO
                </p>
                <p className="text-[10px] tracking-[0.2em] text-[var(--accent-light)] uppercase">
                  Complete Interior Solutions
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--ink-light-muted)]">
              Architectural interior design, 3D visualization, and turnkey residential
              execution across Visakhapatnam and coastal Andhra Pradesh.
            </p>
            <div className="mt-6 space-y-1.5 text-sm text-[var(--ink-light-muted)]">
              <p>Seethammadhara & MVP Colony, Visakhapatnam</p>
              <p>
                <a href="tel:+919848000000" className="hover:text-white">
                  +91 98480 00000
                </a>{" "}
                ·{" "}
                <a href="mailto:studio@aavasainterio.com" className="hover:text-white">
                  studio@aavasainterio.com
                </a>
              </p>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-[11px] font-medium tracking-[0.18em] text-[var(--accent-light)] uppercase">
                Practice
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-light-muted)]">
                <li><Link href="/design-gallery" className="hover:text-white">Design Gallery</Link></li>
                <li><Link href="/projects" className="hover:text-white">Executed Projects</Link></li>
                <li><Link href="/services" className="hover:text-white">Services</Link></li>
                <li><Link href="/how-it-works" className="hover:text-white">Process</Link></li>
                <li><Link href="/cost-estimator" className="hover:text-white">Cost Estimator</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-medium tracking-[0.18em] text-[var(--accent-light)] uppercase">
                Specialties
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-light-muted)]">
                <li><Link href="/modular-kitchens" className="hover:text-white">Modular Kitchens</Link></li>
                <li><Link href="/wardrobes" className="hover:text-white">Wardrobes</Link></li>
                <li><Link href="/design-gallery/living-rooms" className="hover:text-white">Living & Foyers</Link></li>
                <li><Link href="/design-gallery/kids-rooms" className="hover:text-white">Kids Suites</Link></li>
                <li><Link href="/design-gallery/3d-visualizations" className="hover:text-white">3D Visualization</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-medium tracking-[0.18em] text-[var(--accent-light)] uppercase">
                Studio
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-light-muted)]">
                <li><Link href="/about" className="hover:text-white">About AAVASA</Link></li>
                <li><Link href="/blog" className="hover:text-white">Journal</Link></li>
                <li><Link href="/faq" className="hover:text-white">FAQs</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="/terms-and-conditions" className="hover:text-white">Terms</Link></li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1 text-[var(--accent-light)] hover:underline"
                  >
                    Studio Admin <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-dark)] pt-8 text-xs text-[var(--ink-light-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} AAVASA Interio. All rights reserved.</p>
          <p>Visakhapatnam · Architectural Interiors & Turnkey Execution</p>
        </div>
      </div>
    </footer>
  );
}
