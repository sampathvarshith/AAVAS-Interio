import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readDatabase } from "@/lib/db";
import { SectionHeadingReveal } from "@/components/animations/RevealText";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Insights & Design Journal",
  description:
    "Architectural notes, coastal plywood guides, and interior planning insights from AAVASA Interio.",
};

export default async function BlogIndexPage() {
  const db = await readDatabase();
  const posts = db.blogPosts.filter((p) => p.published);

  return (
    <div className="pt-18">
      <section className="border-b border-[var(--border-dark)] bg-[var(--bg-dark)] py-16 text-[var(--ink-light)] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
            AAVASA Journal
          </p>
          <SectionHeadingReveal
            text="Design Notes & Material Engineering"
            className="font-display mt-3 max-w-3xl text-4xl font-normal text-white sm:text-6xl"
          />
          <p className="mt-4 max-w-xl text-sm text-[var(--ink-light-muted)] sm:text-base">
            Practical architectural guidance for homeowners planning modular kitchens,
            wardrobes, and turnkey residences in Visakhapatnam.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-primary)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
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
                  <h2 className="font-display mt-1.5 text-2xl font-normal leading-snug text-[var(--ink)] group-hover:text-[var(--accent)]">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink)] uppercase group-hover:text-[var(--accent)]">
                    Read Article <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
