import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeadingReveal } from "@/components/animations/RevealText";

export const metadata = {
  title: "How It Works",
  description:
    "AAVASA Interio’s 5-stage turnkey interior design and execution process in Visakhapatnam.",
};

const STAGES = [
  {
    num: "01",
    title: "Discovery Consultation & Laser Site Audit",
    duration: "Week 1",
    desc: "We meet at our studio or your residence in Visakhapatnam to understand your family’s routines, storage needs, and budget—followed by millimeter-accurate laser measurements.",
    deliverables: ["Site Measurement Drawings", "Budget & Scope Alignment", "Initial Spatial Zoning"],
  },
  {
    num: "02",
    title: "2D Layouts & Photorealistic 3D Visualization",
    duration: "Weeks 2 – 3",
    desc: "Our designers craft complete 3D room-by-room visualizations so you experience lighting warmth, fluted panelling, wardrobe proportions, and colour harmony before execution.",
    deliverables: ["2D Furniture & Electrical Plans", "3D Walkthrough Renders", "Lighting Kelvin Mapping"],
  },
  {
    num: "03",
    title: "Material Board Sign-Off & Fixed BOQ",
    duration: "Week 4",
    desc: "Touch and compare actual BWP plywood cores, matte laminates, acrylic shutters, brass profiles, and Hettich/Blum hardware—locked into a transparent fixed-price Bill of Quantities.",
    deliverables: ["Physical Material Palette", "Line-by-Line BOQ", "Milestone Payment Schedule"],
  },
  {
    num: "04",
    title: "False Ceilings, Electricals & Factory Fabrication",
    duration: "Weeks 5 – 9",
    desc: "While Saint-Gobain gypsum ceilings and concealed wiring progress on site, your modular kitchen and wardrobes are precision-cut and edge-banded in factory conditions.",
    deliverables: ["Gypsum & Linear LED Installation", "Factory-Pressed Cabinetry", "Weekly Site Photo Updates"],
  },
  {
    num: "05",
    title: "Site Assembly, Quality Audit & Handover",
    duration: "Weeks 10 – 12",
    desc: "Hardware is calibrated for soft-close precision, final coats are finished, and we conduct a joint multi-point quality walkthrough before handing over your keys.",
    deliverables: ["Joint Quality Checklist", "Deep-Clean Handover", "Warranty & Care Dossier"],
  },
];

export default function HowItWorksPage() {
  return (
    <div className="pt-18">
      <section className="border-b border-[var(--border-dark)] bg-[var(--bg-dark)] py-16 text-[var(--ink-light)] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
            Execution Methodology
          </p>
          <SectionHeadingReveal
            text="A Disciplined 5-Stage Journey to Handover"
            className="font-display mt-3 max-w-3xl text-4xl font-normal text-white sm:text-6xl"
          />
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-light-muted)] sm:text-base">
            No guesswork, no hidden contractor markups, and no mid-site surprises. Every
            milestone is documented and signed off with you.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
            {STAGES.map((stage) => (
              <div key={stage.num} className="grid gap-6 py-10 sm:grid-cols-12">
                <div className="sm:col-span-3">
                  <span className="text-xs font-medium text-[var(--accent)]">
                    Stage {stage.num}
                  </span>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">{stage.duration}</p>
                </div>

                <div className="sm:col-span-9">
                  <h2 className="font-display text-2xl font-normal text-[var(--ink)] sm:text-3xl">
                    {stage.title}
                  </h2>
                  <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                    {stage.desc}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                    {stage.deliverables.map((d) => (
                      <span
                        key={d}
                        className="inline-flex items-center gap-1.5 text-xs text-[var(--ink)]"
                      >
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border border-[var(--border)] bg-[var(--bg-alt)] p-8">
            <div>
              <h3 className="font-display text-3xl font-normal text-[var(--ink)]">
                Ready to start Stage 01?
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                Book your complimentary consultation and site measurement today.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[var(--cta-bg)] px-7 py-3.5 text-xs font-medium tracking-[0.14em] text-[var(--cta-text)] uppercase transition-colors hover:bg-[var(--accent)]"
            >
              Book Consultation <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
