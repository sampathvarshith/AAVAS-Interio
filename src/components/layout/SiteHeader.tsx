"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";

const GALLERY_LINKS = [
  { href: "/design-gallery", label: "All Curated Spaces" },
  { href: "/design-gallery/living-rooms", label: "Living & Foyers" },
  { href: "/design-gallery/modular-kitchens", label: "Modular Kitchens" },
  { href: "/design-gallery/bedrooms-wardrobes", label: "Bedrooms & Wardrobes" },
  { href: "/design-gallery/kids-rooms", label: "Kids Rooms" },
  { href: "/design-gallery/false-ceilings", label: "False Ceilings" },
  { href: "/design-gallery/3d-visualizations", label: "3D Visualizations" },
];

const SERVICE_LINKS = [
  { href: "/services", label: "All Turnkey Services" },
  { href: "/services/turnkey-home-interiors", label: "Complete Turnkey Interiors" },
  { href: "/services/modular-kitchens", label: "Modular Kitchens & Utility" },
  { href: "/services/wardrobes-and-storage", label: "Bespoke Wardrobes" },
  { href: "/services/living-and-tv-units", label: "Living Rooms & TV Units" },
  { href: "/services/false-ceilings-and-lighting", label: "False Ceilings & Lighting" },
  { href: "/services/3d-visualization-and-design", label: "3D Visualization" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"gallery" | "services" | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<"gallery" | "services" | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (name: "gallery" | "services") => {
    clearCloseTimer();
    setOpenDropdown(name);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setMobileExpanded(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const isHomeTop = pathname === "/" && !scrolled;

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        isHomeTop
          ? "bg-gradient-to-b from-[var(--bg-dark)]/75 to-transparent text-[var(--ink-light)]"
          : "border-b border-[var(--border)] bg-[var(--bg-primary)]/95 text-[var(--ink)] backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/brand/logo.png"
            alt="AAVASA Interio"
            className="h-9 w-auto object-contain"
          />
          <div className="hidden sm:block">
            <span className="font-display block text-lg font-medium tracking-[0.06em]">
              AAVASA
            </span>
            <span
              className={`block text-[10px] tracking-[0.18em] uppercase ${
                isHomeTop ? "text-[var(--accent-light)]" : "text-[var(--ink-muted)]"
              }`}
            >
              Interio
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {/* Gallery Dropdown */}
          <div
            className="relative py-2"
            onMouseEnter={() => openMenu("gallery")}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              aria-expanded={openDropdown === "gallery"}
              aria-haspopup="menu"
              onClick={() => {
                clearCloseTimer();
                setOpenDropdown(openDropdown === "gallery" ? null : "gallery");
              }}
              className="nav-link-underline flex items-center gap-1 text-[13px] font-medium tracking-wide"
              data-active={pathname?.startsWith("/design-gallery")}
            >
              Gallery
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === "gallery" ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence>
              {openDropdown === "gallery" && (
                <div
                  className="absolute left-0 top-full z-50 pt-1.5"
                  onMouseEnter={clearCloseTimer}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    role="menu"
                    className="w-56 border border-[var(--border)] bg-[var(--bg-surface)] py-1.5 text-[var(--ink)] shadow-lg"
                  >
                    {GALLERY_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className="block px-4 py-2 text-[13px] transition-colors hover:bg-[var(--bg-alt)] hover:text-[var(--accent)]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Services Dropdown */}
          <div
            className="relative py-2"
            onMouseEnter={() => openMenu("services")}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              aria-expanded={openDropdown === "services"}
              aria-haspopup="menu"
              onClick={() => {
                clearCloseTimer();
                setOpenDropdown(openDropdown === "services" ? null : "services");
              }}
              className="nav-link-underline flex items-center gap-1 text-[13px] font-medium tracking-wide"
              data-active={pathname?.startsWith("/services")}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === "services" ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence>
              {openDropdown === "services" && (
                <div
                  className="absolute left-0 top-full z-50 pt-1.5"
                  onMouseEnter={clearCloseTimer}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    role="menu"
                    className="w-60 border border-[var(--border)] bg-[var(--bg-surface)] py-1.5 text-[var(--ink)] shadow-lg"
                  >
                    {SERVICE_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                        className="block px-4 py-2 text-[13px] transition-colors hover:bg-[var(--bg-alt)] hover:text-[var(--accent)]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/projects"
            data-active={pathname?.startsWith("/projects")}
            className="nav-link-underline text-[13px] font-medium tracking-wide"
          >
            Projects
          </Link>
          <Link
            href="/how-it-works"
            data-active={pathname === "/how-it-works"}
            className="nav-link-underline text-[13px] font-medium tracking-wide"
          >
            Process
          </Link>
          <Link
            href="/cost-estimator"
            data-active={pathname === "/cost-estimator"}
            className="nav-link-underline text-[13px] font-medium tracking-wide"
          >
            Estimator
          </Link>
          <Link
            href="/about"
            data-active={pathname === "/about"}
            className="nav-link-underline text-[13px] font-medium tracking-wide"
          >
            Studio
          </Link>
          <Link
            href="/blog"
            data-active={pathname?.startsWith("/blog")}
            className="nav-link-underline text-[13px] font-medium tracking-wide"
          >
            Journal
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className={`hidden px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors sm:inline-flex ${
              isHomeTop
                ? "border border-[var(--ink-light)]/40 bg-[var(--bg-dark)]/40 text-[var(--ink-light)] hover:border-[var(--accent-light)] hover:bg-[var(--accent)] hover:text-white"
                : "bg-[var(--cta-bg)] text-[var(--cta-text)] hover:bg-[var(--accent)]"
            }`}
          >
            Book Consultation
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center border border-current/25 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-[var(--border)] bg-[var(--bg-primary)] text-[var(--ink)] lg:hidden"
          >
            <div className="mx-auto max-w-7xl divide-y divide-[var(--border)] px-5 py-4">
              {/* Mobile Gallery Accordion */}
              <div className="py-3">
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded(mobileExpanded === "gallery" ? null : "gallery")
                  }
                  aria-expanded={mobileExpanded === "gallery"}
                  className="flex w-full items-center justify-between text-sm font-medium"
                >
                  <span>Gallery</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      mobileExpanded === "gallery" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileExpanded === "gallery" && (
                  <div className="mt-2 space-y-1 pl-3">
                    {GALLERY_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 text-sm text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Services Accordion */}
              <div className="py-3">
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded(mobileExpanded === "services" ? null : "services")
                  }
                  aria-expanded={mobileExpanded === "services"}
                  className="flex w-full items-center justify-between text-sm font-medium"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      mobileExpanded === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileExpanded === "services" && (
                  <div className="mt-2 space-y-1 pl-3">
                    {SERVICE_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 text-sm text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-y-2 py-3 text-sm font-medium">
                <Link href="/projects" onClick={() => setMobileOpen(false)} className="py-2">
                  Projects
                </Link>
                <Link href="/cost-estimator" onClick={() => setMobileOpen(false)} className="py-2">
                  Cost Estimator
                </Link>
                <Link href="/how-it-works" onClick={() => setMobileOpen(false)} className="py-2">
                  Process
                </Link>
                <Link href="/about" onClick={() => setMobileOpen(false)} className="py-2">
                  Studio
                </Link>
                <Link href="/blog" onClick={() => setMobileOpen(false)} className="py-2">
                  Journal
                </Link>
                <Link href="/faq" onClick={() => setMobileOpen(false)} className="py-2">
                  FAQs
                </Link>
              </div>

              <div className="pt-4">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center bg-[var(--cta-bg)] px-5 py-3.5 text-xs font-medium tracking-[0.14em] text-[var(--cta-text)] uppercase"
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
