"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@aavasainterio.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg-dark)] px-4 text-[var(--ink-light)]">
      <div className="w-full max-w-md border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] p-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-[var(--ink-light-muted)] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Website
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <img src="/brand/logo.png" alt="AAVASA Interio" className="h-9 w-auto" />
          <div>
            <h1 className="font-display text-2xl font-medium text-white">Studio Admin</h1>
            <p className="text-[11px] tracking-wider text-[var(--accent-light)] uppercase">
              AAVASA Interio CMS
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[var(--ink-light-muted)] uppercase"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-white/15 bg-transparent px-3.5 py-3 text-sm text-white focus:border-[var(--accent-light)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[var(--ink-light-muted)] uppercase"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full border border-white/15 bg-transparent px-3.5 py-3 text-sm text-white focus:border-[var(--accent-light)] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="border border-red-400/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 bg-[var(--accent)] px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[var(--accent-light)] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Signing In...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" /> Sign In
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
