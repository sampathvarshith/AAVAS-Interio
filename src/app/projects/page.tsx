import { readDatabase } from "@/lib/db";
import { SectionHeadingReveal } from "@/components/animations/RevealText";
import { ProjectsClient } from "@/components/projects/ProjectsClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Executed Projects & Walkthroughs",
  description:
    "Explore completed residential interiors and 3D architectural visualizations by AAVASA Interio across Visakhapatnam.",
};

export default async function ProjectsPage() {
  const db = await readDatabase();
  const projects = db.projects
    .filter((p) => p.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="pt-18">
      <section className="border-b border-[var(--border-dark)] bg-[var(--bg-dark)] py-16 text-[var(--ink-light)] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
            Portfolio
          </p>
          <SectionHeadingReveal
            text="Executed Residences & 3D Studies"
            className="font-display mt-3 max-w-3xl text-4xl font-normal text-white sm:text-6xl"
          />
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-light-muted)] sm:text-base">
            Genuine AAVASA Interio site executions and pre-execution 3D visualizations,
            documented with material specifications and walkthrough films.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ProjectsClient projects={projects} />
        </div>
      </section>
    </div>
  );
}
