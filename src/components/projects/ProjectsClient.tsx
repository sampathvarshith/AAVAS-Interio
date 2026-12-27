"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/types";

export function ProjectsClient({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-6 border-b border-[var(--border)] pb-4 text-xs font-medium">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`border-b pb-2 transition-colors ${
              filter === cat
                ? "border-[var(--ink)] text-[var(--ink)]"
                : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.slug}`}
            className="group flex flex-col"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-dark)]">
              <img
                src={project.videoPoster || project.coverImage}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute left-3 top-3 bg-[var(--bg-dark)]/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-[var(--ink-light)] uppercase">
                {project.is3dVisualization ? "3D Study" : project.category}
              </span>
            </div>

            <div className="mt-4 flex flex-1 flex-col justify-between">
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
                  {project.location}
                </p>
                <h2 className="font-display mt-1 text-2xl font-normal text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {project.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-sm text-[var(--ink-muted)]">
                  {project.summary}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs">
                <span className="text-[var(--ink-muted)]">
                  {project.areaSqft} · {project.timeline}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                  Case Study <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
