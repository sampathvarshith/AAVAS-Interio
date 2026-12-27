"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

interface ConsultationFormProps {
  defaultService?: string;
  defaultSource?: "consultation" | "contact" | "project";
  compact?: boolean;
  dark?: boolean;
}

export function ConsultationForm({
  defaultService = "Complete Turnkey Home Interiors",
  defaultSource = "consultation",
  compact = false,
  dark = false,
}: ConsultationFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Visakhapatnam");
  const [propertyType, setPropertyType] = useState("3BHK Apartment");
  const [serviceInterest, setServiceInterest] = useState(defaultService);
  const [budgetRange, setBudgetRange] = useState("₹10L – ₹16L");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          city,
          propertyType,
          serviceInterest,
          budgetRange,
          message,
          source: defaultSource,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setSubmittedId(data.enquiry?.id || "confirmed");
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setError("Network error while submitting your enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <div
        className={`border p-8 ${
          dark
            ? "border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] text-[var(--ink-light)]"
            : "border-[var(--border)] bg-[var(--bg-alt)] text-[var(--ink)]"
        }`}
      >
        <CheckCircle2 className="h-8 w-8 text-[var(--accent)]" />
        <h3 className="font-display mt-4 text-2xl font-medium">
          Consultation Request Received
        </h3>
        <p className={`mt-2 text-sm ${dark ? "text-[var(--ink-light-muted)]" : "text-[var(--ink-muted)]"}`}>
          Reference <span className="font-medium">{submittedId}</span> — Our
          Visakhapatnam studio will reach out within 24 hours to coordinate your
          consultation or site visit.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedId(null)}
          className="mt-6 border border-[var(--accent)] px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition hover:bg-[var(--accent)] hover:text-white"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  const inputBase = dark
    ? "w-full border border-white/15 bg-transparent px-3.5 py-3 text-base sm:text-sm text-white placeholder:text-white/35 focus:border-[var(--accent-light)] focus:outline-none"
    : "w-full border border-[var(--border)] bg-[var(--bg-surface)] px-3.5 py-3 text-base sm:text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/55 focus:border-[var(--ink)] focus:outline-none";

  const labelBase = dark
    ? "mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[var(--ink-light-muted)] uppercase"
    : "mb-1.5 block text-[11px] font-medium tracking-[0.12em] text-[var(--ink-muted)] uppercase";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelBase} htmlFor="enq-name">
            Full Name *
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputBase}
          />
        </div>
        <div>
          <label className={labelBase} htmlFor="enq-phone">
            Phone / WhatsApp *
          </label>
          <input
            id="enq-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98480 00000"
            className={inputBase}
          />
        </div>
      </div>

      {!compact && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelBase} htmlFor="enq-email">
              Email Address
            </label>
            <input
              id="enq-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputBase}
            />
          </div>
          <div>
            <label className={labelBase} htmlFor="enq-city">
              City / Locality
            </label>
            <input
              id="enq-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Visakhapatnam"
              className={inputBase}
            />
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className={labelBase} htmlFor="enq-prop">
            Property Type
          </label>
          <select
            id="enq-prop"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className={inputBase}
          >
            <option value="2BHK Apartment" className="text-black">2BHK Apartment</option>
            <option value="3BHK Apartment" className="text-black">3BHK Apartment</option>
            <option value="4BHK / Penthouse" className="text-black">4BHK / Penthouse</option>
            <option value="Independent Villa" className="text-black">Independent Villa</option>
            <option value="Commercial / Studio" className="text-black">Commercial / Studio</option>
          </select>
        </div>

        <div>
          <label className={labelBase} htmlFor="enq-service">
            Scope
          </label>
          <select
            id="enq-service"
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            className={inputBase}
          >
            <option value="Complete Turnkey Home Interiors" className="text-black">Turnkey Interiors</option>
            <option value="Modular Kitchens & Utility" className="text-black">Modular Kitchen</option>
            <option value="Bespoke Wardrobes & Storage" className="text-black">Wardrobes & Storage</option>
            <option value="Living Rooms, TV Units & Foyers" className="text-black">Living & TV Units</option>
            <option value="False Ceilings & Architectural Lighting" className="text-black">False Ceilings</option>
            <option value="3D Architectural Visualization" className="text-black">3D Visualization</option>
          </select>
        </div>

        <div>
          <label className={labelBase} htmlFor="enq-budget">
            Budget
          </label>
          <select
            id="enq-budget"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className={inputBase}
          >
            <option value="₹5L – ₹10L" className="text-black">₹5L – ₹10L</option>
            <option value="₹10L – ₹16L" className="text-black">₹10L – ₹16L</option>
            <option value="₹16L – ₹25L" className="text-black">₹16L – ₹25L</option>
            <option value="₹25L+" className="text-black">₹25L+</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelBase} htmlFor="enq-msg">
          Project Notes & Possession Timeline
        </label>
        <textarea
          id="enq-msg"
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your residence, location, or possession date..."
          className={inputBase}
        />
      </div>

      {error && (
        <p role="alert" className="border border-red-400/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-600 dark:text-red-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className={`inline-flex w-full items-center justify-center gap-2 px-6 py-4 text-xs font-medium tracking-[0.14em] uppercase transition-colors disabled:opacity-60 ${
          dark
            ? "bg-[var(--accent)] text-white hover:bg-[var(--accent-light)]"
            : "bg-[var(--cta-bg)] text-[var(--cta-text)] hover:bg-[var(--accent)]"
        }`}
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          "Request Studio Consultation"
        )}
      </button>
    </form>
  );
}
