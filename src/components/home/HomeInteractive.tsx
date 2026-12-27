"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import {
  BlockReveal,
  HeroReveal,
  ParallaxFrame,
  SectionHeadingReveal,
} from "@/components/animations/RevealText";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { FAQAccordion } from "@/components/home/FAQAccordion";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { calculateEstimate, formatINR } from "@/lib/estimator";
import type {
  BlogPost,
  Category,
  EstimatorConfig,
  FAQItem,
  HomepageContent,
  Project,
  Service,
} from "@/lib/types";

interface HomeInteractiveProps {
  content: HomepageContent;
  categories: Category[];
  projects: Project[];
  services: Service[];
  blogPosts: BlogPost[];
  faqs: FAQItem[];
  estimatorConfig: EstimatorConfig;
}

export function HomeInteractive({
  content,
  categories,
  projects,
  services,
  blogPosts,
  faqs,
  estimatorConfig,
}: HomeInteractiveProps) {
  const [activeServiceId, setActiveServiceId] = useState(services[0]?.id ?? "");
  const [activeProjectFilter, setActiveProjectFilter] = useState<string>("All");
  const [quickArea, setQuickArea] = useState(estimatorConfig.defaultAreaSqft);
  const [quickTier, setQuickTier] = useState<"essential" | "signature" | "bespoke">(
    "signature"
  );

  const activeService =
    services.find((s) => s.id === activeServiceId) ?? services[0];

  const projectCategories = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];

  const filteredProjects =
    activeProjectFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeProjectFilter);

  const quickEstimate = calculateEstimate(estimatorConfig, {
    propertyType: "3BHK Apartment",
    areaSqft: quickArea,
    tierId: quickTier,
    kitchenIncluded: true,
    wardrobeCount: 2,
    falseCeilingAreaPercent: 70,
    selectedAddOns: [],
  });

  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO — Full-bleed 3D Visualization */}
      <section className="relative flex min-h-[82dvh] items-end bg-[var(--bg-dark)] pb-12 pt-24 text-[var(--ink-light)] sm:min-h-[90vh] sm:pb-20 sm:pt-28">
        <div className="absolute inset-0 overflow-hidden">
          <video
            src="/media/videos/3d-living-visualization.mp4"
            poster="/media/posters/3d-living-visualization.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)]/92 via-[var(--bg-dark)]/40 to-[var(--bg-dark)]/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-3 text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase sm:mb-4"
            >
              {content.heroEyebrow}
            </motion.p>

            <HeroReveal
              text={content.heroTitle}
              className="font-display text-[2.125rem] font-normal leading-[1.08] text-white sm:text-5xl lg:text-[4.25rem]"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--ink-light-muted)] sm:mt-5 sm:text-base"
            >
              {content.heroSubtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2.5 bg-[var(--accent)] px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[var(--accent-light)] sm:w-auto"
              >
                {content.heroPrimaryCta}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/cost-estimator"
                className="inline-flex w-full items-center justify-center gap-2 border border-white/30 px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
              >
                {content.heroSecondaryCta}
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. STUDIO PHILOSOPHY — Editorial Asymmetric Spread */}
      <section className="border-b border-[var(--border)] bg-[var(--bg-primary)] py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <ParallaxFrame>
                <img
                  data-parallax-media
                  src="/media/gallery/3d-living-warmth.jpg"
                  alt="AAVASA Interio 3D Living Room Material Study"
                  className="aspect-[16/10] w-full object-cover"
                />
              </ParallaxFrame>
              <div className="mt-3 flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span>01 — 3D Daylight & Walnut Material Study</span>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                >
                  About the Studio <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent)] uppercase">
                {content.philosophyEyebrow}
              </p>
              <SectionHeadingReveal
                text={content.philosophyTitle}
                className="font-display mt-3 text-3xl font-normal leading-[1.14] text-[var(--ink)] sm:text-4xl"
              />
              <BlockReveal delay={0.1}>
                <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {content.philosophyBody}
                </p>
              </BlockReveal>

              <div className="mt-10 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                <div className="py-4">
                  <h3 className="text-sm font-medium text-[var(--ink)]">
                    3D-Validated Spatial Clarity
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    Lighting Kelvin, fluted joinery, and circulation clearances tested digitally before site work.
                  </p>
                </div>
                <div className="py-4">
                  <h3 className="text-sm font-medium text-[var(--ink)]">
                    Coastal-Grade Material Discipline
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    IS:710 BWP marine plywood and PUR edge-banding specified for Visakhapatnam’s humidity.
                  </p>
                </div>
                <div className="py-4">
                  <h3 className="text-sm font-medium text-[var(--ink)]">
                    Single-Point Turnkey Execution
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    Carpentry, gypsum ceilings, electricals, and final handover managed by one studio team.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CURATED SPACES — Borderless Photographic Plates */}
      <section className="bg-[var(--bg-alt)] py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent)] uppercase">
                Curated Spaces
              </p>
              <SectionHeadingReveal
                text="Interiors by Room & Craft"
                className="font-display mt-2 text-3xl font-normal text-[var(--ink)] sm:text-5xl"
              />
            </div>
            <Link
              href="/design-gallery"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--ink)] uppercase hover:text-[var(--accent)]"
            >
              View Full Archive <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, idx) => (
              <BlockReveal key={cat.id} delay={idx * 0.04}>
                <Link href={`/design-gallery/${cat.slug}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden bg-[var(--bg-dark)]">
                    <img
                      src={cat.coverImage}
                      alt={cat.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-normal text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                      {cat.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {cat.tagline}
                  </p>
                </Link>
              </BlockReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EXECUTED WALKTHROUGHS — Dark Architectural Portfolio */}
      <section className="bg-[var(--bg-dark)] py-14 text-[var(--ink-light)] sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-dark)] pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
                Selected Works
              </p>
              <SectionHeadingReveal
                text="Executed Residences & 3D Studies"
                className="font-display mt-2 text-3xl font-normal text-white sm:text-5xl"
              />
            </div>

            <div className="flex flex-wrap gap-5 text-xs font-medium">
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveProjectFilter(cat)}
                  className={`border-b pb-1.5 transition-colors ${
                    activeProjectFilter === cat
                      ? "border-[var(--accent-light)] text-white"
                      : "border-transparent text-[var(--ink-light-muted)] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <div key={project.id} className="flex flex-col">
                {project.videoUrl ? (
                  <VideoPlayer
                    src={project.videoUrl}
                    poster={project.videoPoster || project.coverImage}
                    title={project.title}
                    badge={project.is3dVisualization ? "3D Study" : project.category}
                    aspectClass={
                      project.is3dVisualization
                        ? "aspect-video"
                        : "aspect-[3/4] sm:aspect-[9/14]"
                    }
                  />
                ) : (
                  <div className="aspect-[3/4] overflow-hidden bg-[var(--bg-dark-elevated)] sm:aspect-[9/14]">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] tracking-wider text-[var(--accent-light)] uppercase">
                      <span>{project.location}</span>
                      <span>{project.areaSqft}</span>
                    </div>
                    <h3 className="font-display mt-1.5 text-2xl font-normal text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-[var(--ink-light-muted)]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border-dark)] pt-3 text-xs">
                    <span className="text-[var(--ink-light-muted)]">{project.timeline}</span>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 font-medium text-[var(--accent-light)] hover:underline"
                    >
                      Case Study <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 border-t border-[var(--border-dark)] pt-8 text-right">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--accent-light)] uppercase hover:text-white"
            >
              Explore All Executed Projects <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. SERVICES — Editorial Split Index */}
      <section className="bg-[var(--bg-primary)] py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent)] uppercase">
              Capabilities
            </p>
            <SectionHeadingReveal
              text="Turnkey Services, Built End-to-End"
              className="font-display mt-2 text-3xl font-normal text-[var(--ink)] sm:text-5xl"
            />
          </div>

          <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)] lg:col-span-5">
              {services.map((srv, idx) => {
                const active = srv.id === activeService?.id;
                return (
                  <div key={srv.id}>
                    <button
                      type="button"
                      onClick={() => setActiveServiceId(srv.id)}
                      aria-expanded={active}
                      className={`flex w-full items-center justify-between py-4 text-left transition-colors ${
                        active ? "text-[var(--ink)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="text-xs text-[var(--accent)]">0{idx + 1}</span>
                        <span
                          className={`font-display text-xl sm:text-2xl ${
                            active ? "font-medium" : "font-normal"
                          }`}
                        >
                          {srv.title}
                        </span>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          active ? "rotate-90 text-[var(--accent)] lg:rotate-0 lg:translate-x-1" : "opacity-35"
                        }`}
                      />
                    </button>

                    {/* Mobile Inline Detail */}
                    {active && (
                      <div className="pb-6 lg:hidden">
                        <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-dark)]">
                          <img
                            src={srv.coverImage}
                            alt={srv.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="mt-3 text-xs text-[var(--accent)] uppercase">
                          Timeline: {srv.timelineEstimate}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                          {srv.description}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-4">
                          <Link
                            href={`/services/${srv.slug}`}
                            className="bg-[var(--cta-bg)] px-5 py-2.5 text-xs font-medium tracking-[0.12em] text-[var(--cta-text)] uppercase"
                          >
                            Specifications
                          </Link>
                          <Link
                            href="/services"
                            className="text-xs font-medium tracking-[0.12em] text-[var(--ink)] uppercase"
                          >
                            All Services →
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {activeService && (
              <div className="hidden lg:col-span-7 lg:block">
                <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-dark)]">
                  <img
                    src={activeService.coverImage}
                    alt={activeService.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-7">
                    <p className="text-xs text-[var(--accent)] uppercase">
                      Timeline: {activeService.timelineEstimate}
                    </p>
                    <h3 className="font-display mt-1 text-3xl font-normal text-[var(--ink)]">
                      {activeService.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {activeService.description}
                    </p>
                  </div>
                  <div className="sm:col-span-5">
                    <p className="text-xs font-medium tracking-wider text-[var(--ink)] uppercase">
                      Deliverables
                    </p>
                    <ul className="mt-3 space-y-2 text-xs text-[var(--ink-muted)]">
                      {activeService.deliverables.slice(0, 4).map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex items-center gap-5">
                      <Link
                        href={`/services/${activeService.slug}`}
                        className="bg-[var(--cta-bg)] px-5 py-2.5 text-xs font-medium tracking-[0.12em] text-[var(--cta-text)] uppercase transition-colors hover:bg-[var(--accent)]"
                      >
                        Specifications
                      </Link>
                      <Link
                        href="/services"
                        className="text-xs font-medium tracking-[0.12em] text-[var(--ink)] uppercase hover:text-[var(--accent)]"
                      >
                        All Services →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. PROCESS & LIVE ESTIMATOR — Honed Limestone */}
      <section className="border-t border-b border-[var(--border)] bg-[var(--bg-alt)] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent)] uppercase">
                Methodology
              </p>
              <SectionHeadingReveal
                text="Four Stages from Brief to Handover"
                className="font-display mt-2 text-3xl font-normal text-[var(--ink)] sm:text-4xl"
              />

              <div className="mt-8 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                {[
                  {
                    step: "01",
                    title: "Laser Site Audit & Brief",
                    desc: "Millimeter site measurements in Visakhapatnam and room-by-room storage planning.",
                  },
                  {
                    step: "02",
                    title: "3D Visualization & Material Board",
                    desc: "Photorealistic renders, lighting mood studies, and physical laminate/plywood sign-off.",
                  },
                  {
                    step: "03",
                    title: "Factory Precision & Gypsum Ceilings",
                    desc: "Machine-pressed edge-banded cabinetry alongside electrical and ceiling execution.",
                  },
                  {
                    step: "04",
                    title: "Quality Audit & Key Handover",
                    desc: "Multi-point hardware calibration, deep-clean finishing, and warranty dossier.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-5 py-5">
                    <span className="text-xs font-medium text-[var(--accent)]">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium text-[var(--ink)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--ink-muted)]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/how-it-works"
                className="mt-6 inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--ink)] uppercase hover:text-[var(--accent)]"
              >
                Detailed 5-Stage Timeline <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="border border-[var(--border)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent)] uppercase">
                Budget Preview
              </p>
              <h3 className="font-display mt-2 text-3xl font-normal text-[var(--ink)]">
                Turnkey Home Estimator
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                Indicative 3BHK range including woodwork, kitchen, 2 wardrobes & false ceiling.
              </p>

              <div className="mt-6 space-y-6">
                <div>
                  <div className="mb-2 flex justify-between text-xs font-medium uppercase">
                    <span className="text-[var(--ink-muted)]">Carpet Area</span>
                    <span>{quickArea} sq.ft</span>
                  </div>
                  <input
                    type="range"
                    min={estimatorConfig.minAreaSqft}
                    max={estimatorConfig.maxAreaSqft}
                    step={50}
                    value={quickArea}
                    onChange={(e) => setQuickArea(Number(e.target.value))}
                    className="w-full cursor-pointer accent-[var(--accent)]"
                  />
                </div>

                <div>
                  <span className="mb-2 block text-xs font-medium text-[var(--ink-muted)] uppercase">
                    Specification Tier
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {estimatorConfig.tiers.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setQuickTier(t.id)}
                        className={`border px-3 py-2.5 text-xs font-medium transition-colors ${
                          quickTier === t.id
                            ? "border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-text)]"
                            : "border-[var(--border)] bg-[var(--bg-primary)] text-[var(--ink)] hover:border-[var(--ink)]"
                        }`}
                      >
                        {t.name.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-b border-[var(--border)] py-5">
                  <p className="text-xs text-[var(--ink-muted)] uppercase">
                    Estimated Range ({quickEstimate.tierName})
                  </p>
                  <p className="font-display mt-1 text-3xl font-medium text-[var(--ink)]">
                    {formatINR(quickEstimate.minEstimate)} –{" "}
                    {formatINR(quickEstimate.maxEstimate)}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    Projected timeline: {quickEstimate.timelineWeeks}
                  </p>
                </div>

                <Link
                  href="/cost-estimator"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[var(--cta-bg)] px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-[var(--cta-text)] uppercase transition-colors hover:bg-[var(--accent)]"
                >
                  Customize Room-by-Room Estimate
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. JOURNAL & FAQS — Warm Alabaster */}
      <section className="bg-[var(--bg-primary)] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent)] uppercase">
                Studio Journal
              </p>
              <SectionHeadingReveal
                text="Material Guides & Design Notes"
                className="font-display mt-2 text-3xl font-normal text-[var(--ink)] sm:text-4xl"
              />
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--ink)] uppercase hover:text-[var(--accent)]"
            >
              All Articles <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {blogPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
                <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-dark)]">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4">
                  <p className="text-[11px] font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-normal leading-snug text-[var(--ink)] group-hover:text-[var(--accent)]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-[var(--ink-muted)]">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* FAQ Split */}
          <div className="mt-24 grid gap-12 border-t border-[var(--border)] pt-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent)] uppercase">
                Questions
              </p>
              <SectionHeadingReveal
                text="Clarity Before You Commit"
                className="font-display mt-2 text-3xl font-normal text-[var(--ink)] sm:text-4xl"
              />
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                Direct answers on timelines, marine-grade plywood, warranties, and
                milestone-linked payments.
              </p>
              <Link
                href="/faq"
                className="mt-5 inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--ink)] uppercase hover:text-[var(--accent)]"
              >
                All FAQs <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion faqs={faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONSULTATION — Charcoal Umber */}
      <section className="bg-[var(--bg-dark)] py-20 text-[var(--ink-light)] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
                Consultation
              </p>
              <SectionHeadingReveal
                text={content.ctaTitle}
                className="font-display mt-2 text-3xl font-normal text-white sm:text-5xl"
              />
              <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[var(--ink-light-muted)] sm:text-base">
                {content.ctaSubtitle}
              </p>
              <div className="mt-8 space-y-2 border-t border-[var(--border-dark)] pt-6 text-sm text-[var(--ink-light-muted)]">
                <p>
                  <span className="text-white">Studio:</span> {content.studioLocation}
                </p>
                <p>
                  <span className="text-white">Phone:</span> {content.studioPhone}
                </p>
                <p>
                  <span className="text-white">Email:</span> {content.studioEmail}
                </p>
              </div>
            </div>

            <div className="border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] p-6 sm:p-8 lg:col-span-7">
              <ConsultationForm dark compact defaultSource="consultation" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
