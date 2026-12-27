"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import type { FAQItem } from "@/lib/types";

interface FAQAccordionProps {
  faqs: FAQItem[];
  showCategoryFilter?: boolean;
}

export function FAQAccordion({ faqs, showCategoryFilter = false }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(faqs.map((f) => f.category)))];
  const filtered =
    activeCategory === "All"
      ? faqs
      : faqs.filter((f) => f.category === activeCategory);

  return (
    <div className="space-y-6">
      {showCategoryFilter && categories.length > 2 && (
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                activeCategory === cat
                  ? "bg-[var(--cta-bg)] text-[var(--cta-text)]"
                  : "border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
        {filtered.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className="py-5">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-6 text-left"
              >
                <div>
                  <span className="mb-1 block text-[11px] font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
                    {faq.category}
                  </span>
                  <span className="font-display text-xl font-medium text-[var(--ink)] sm:text-2xl">
                    {faq.question}
                  </span>
                </div>
                <span className="mt-1 shrink-0 text-[var(--ink-muted)]">
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[65ch] pt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
