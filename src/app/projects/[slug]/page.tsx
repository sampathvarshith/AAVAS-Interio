import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { readDatabase } from "@/lib/db";
import { SectionHeadingReveal } from "@/components/animations/RevealText";
import { VideoPlayer } from "@/components/media/VideoPlayer";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDatabase();
  const project = db.projects.find((p) => p.slug === slug && p.published);
  if (!project) notFound();

  const related = db.projects
    .filter((p) => p.published && p.id !== project.id)
    .slice(0, 3);

  return (
    <div className="pt-18">
      <section className="bg-[var(--bg-dark)] py-16 text-[var(--ink-light)] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--accent-light)] uppercase hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Portfolio
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
                {project.is3dVisualization ? "3D Architectural Study" : project.category}
              </p>
              <SectionHeadingReveal
                text={project.title}
                as="h1"
                className="font-display mt-3 text-4xl font-normal leading-tight text-white sm:text-5xl"
              />
              <p className="mt-4 text-base text-[var(--ink-light-muted)] sm:text-lg">
                {project.subtitle}
              </p>
              <p className="mt-5 max-w-[56ch] text-sm leading-relaxed text-white/75">
                {project.summary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[var(--border-dark)] pt-6 text-xs sm:grid-cols-3 sm:gap-6">
                <div>
                  <span className="block text-[var(--ink-light-muted)] uppercase">Location</span>
                  <p className="mt-1 text-sm text-white">{project.location}</p>
                </div>
                <div>
                  <span className="block text-[var(--ink-light-muted)] uppercase">Area</span>
                  <p className="mt-1 text-sm text-white">{project.areaSqft}</p>
                </div>
                <div>
                  <span className="block text-[var(--ink-light-muted)] uppercase">Timeline</span>
                  <p className="mt-1 text-sm text-white">{project.timeline}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              {project.videoUrl ? (
                <VideoPlayer
                  src={project.videoUrl}
                  poster={project.videoPoster || project.coverImage}
                  title={project.title}
                  badge={project.is3dVisualization ? "3D Study" : "Walkthrough"}
                  aspectClass={project.is3dVisualization ? "aspect-video" : "aspect-[9/14]"}
                />
              ) : (
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 border-b border-[var(--border)] pb-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-normal text-[var(--ink)]">
                Execution Highlights
              </h2>
              <ul className="mt-6 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 py-4 text-sm text-[var(--ink-muted)]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[var(--border)] bg-[var(--bg-alt)] p-8 lg:col-span-5">
              <p className="text-[11px] font-medium tracking-[0.18em] text-[var(--accent)] uppercase">
                Material Specification
              </p>
              <h2 className="font-display mt-2 text-3xl font-normal text-[var(--ink)]">
                Finishes & Hardware
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.materials.map((m) => (
                  <span
                    key={m}
                    className="border border-[var(--border)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs text-[var(--ink)]"
                  >
                    {m}
                  </span>
                ))}
              </div>
              <div className="mt-8 border-t border-[var(--border)] pt-6">
                <p className="text-xs text-[var(--ink-muted)]">
                  Planning a similar residence in Visakhapatnam?
                </p>
                <Link
                  href={`/contact?interest=${encodeURIComponent(project.title)}`}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 bg-[var(--cta-bg)] px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-[var(--cta-text)] uppercase transition-colors hover:bg-[var(--accent)]"
                >
                  Book Similar Execution <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {project.galleryImages.length > 0 && (
            <div className="mt-16">
              <h2 className="font-display text-3xl font-normal text-[var(--ink)]">
                Frame Archive
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {project.galleryImages.map((img, i) => (
                  <div key={`${img}-${i}`} className="aspect-[4/3] overflow-hidden bg-[var(--bg-dark)]">
                    <img
                      src={img}
                      alt={`${project.title} detail ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {related.length > 0 && (
            <div className="mt-20 border-t border-[var(--border)] pt-14">
              <h2 className="font-display text-3xl font-normal text-[var(--ink)]">
                More Executed Spaces
              </h2>
              <div className="mt-6 grid gap-8 md:grid-cols-3">
                {related.map((r) => (
                  <Link key={r.id} href={`/projects/${r.slug}`} className="group block">
                    <div className="aspect-[4/3] overflow-hidden bg-[var(--bg-dark)]">
                      <img
                        src={r.videoPoster || r.coverImage}
                        alt={r.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-3 text-[11px] font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
                      {r.category}
                    </p>
                    <h3 className="font-display mt-1 text-xl font-normal text-[var(--ink)] group-hover:text-[var(--accent)]">
                      {r.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
