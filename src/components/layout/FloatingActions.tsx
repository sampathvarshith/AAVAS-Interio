"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp, MessageCircle } from "lucide-react";

export function FloatingActions() {
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  const whatsappNum = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919848000000";
  const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(
    "Hello AAVASA Interio, I would like to discuss an interior design consultation."
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--ink)] shadow-sm transition-colors hover:bg-[var(--ink)] hover:text-white"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with AAVASA Interio on WhatsApp"
        className="flex items-center gap-2 border border-[var(--border-dark)] bg-[var(--bg-dark)] px-4 py-2.5 text-xs font-medium tracking-wider text-[var(--ink-light)] uppercase shadow-md transition-colors hover:bg-[var(--accent)] hover:text-white"
      >
        <MessageCircle className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
