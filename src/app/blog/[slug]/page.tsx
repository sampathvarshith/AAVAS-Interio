import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { readDatabase } from "@/lib/db";
import { SectionHeadingReveal } from "@/components/animations/RevealText";

export const dynamic = "force-dynamic";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDatabase();
  const post = db.blogPosts.find((p) => p.slug === slug && p.published);
  if (!post) notFound();

  const related = db.blogPosts.filter((p) => p.published && p.id !== post.id).slice(0, 2);

  return (
    <div className="pt-18">
      <article className="bg-[var(--bg-primary)] py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--accent)] uppercase hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Journal
          </Link>

          <p className="mt-6 text-[11px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase">
            {post.category} · {post.readTime} · {post.author}
          </p>

          <SectionHeadingReveal
            text={post.title}
            as="h1"
            className="font-display mt-3 text-4xl font-normal leading-tight text-[var(--ink)] sm:text-5xl"
          />

          <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            {post.excerpt}
          </p>

          <div className="mt-8 aspect-[16/9] overflow-hidden bg-[var(--bg-dark)]">
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-6 text-base leading-relaxed text-[var(--ink)]">
            {post.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border border-[var(--border-dark)] bg-[var(--bg-dark)] p-8 text-[var(--ink-light)]">
            <div>
              <h2 className="font-display text-2xl font-normal text-white">
                Planning interiors for your home?
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-light-muted)]">
                Discuss materials, 3D renders, and budgets with AAVASA Interio.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[var(--accent)] px-6 py-3 text-xs font-medium tracking-[0.14em] text-white uppercase hover:bg-[var(--accent-light)]"
            >
              Book Consultation <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {related.length > 0 && (
            <div className="mt-16 border-t border-[var(--border)] pt-12">
              <h3 className="font-display text-2xl font-normal text-[var(--ink)]">
                Continue Reading
              </h3>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    href={`/blog/${r.slug}`}
                    className="border-t border-[var(--border)] pt-4 transition-colors hover:border-[var(--ink)]"
                  >
                    <span className="text-[11px] font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
                      {r.category}
                    </span>
                    <h4 className="font-display mt-1 text-xl font-normal text-[var(--ink)]">
                      {r.title}
                    </h4>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
