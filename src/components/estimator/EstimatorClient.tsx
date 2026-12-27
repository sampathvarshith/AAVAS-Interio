"use client";

import { useState } from "react";
import { Check, CheckCircle2, Loader2 } from "lucide-react";
import { calculateEstimate, formatINR } from "@/lib/estimator";
import type { EstimatorConfig } from "@/lib/types";

export function EstimatorClient({ config }: { config: EstimatorConfig }) {
  const [propertyType, setPropertyType] = useState("3BHK Apartment");
  const [areaSqft, setAreaSqft] = useState(config.defaultAreaSqft);
  const [tierId, setTierId] = useState<"essential" | "signature" | "bespoke">("signature");
  const [kitchenIncluded, setKitchenIncluded] = useState(true);
  const [wardrobeCount, setWardrobeCount] = useState(3);
  const [ceilingPercent, setCeilingPercent] = useState(75);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(["tv-feature-wall"]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Visakhapatnam");
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const breakdown = calculateEstimate(config, {
    propertyType,
    areaSqft,
    tierId,
    kitchenIncluded,
    wardrobeCount,
    falseCeilingAreaPercent: ceilingPercent,
    selectedAddOns,
  });

  const handleSaveEstimate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError("Please enter your name to receive the itemized quote.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    setSaving(true);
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
          serviceInterest: `${breakdown.tierName} Turnkey Estimate`,
          budgetRange: `${formatINR(breakdown.minEstimate)} – ${formatINR(breakdown.maxEstimate)}`,
          estimatedMin: breakdown.minEstimate,
          estimatedMax: breakdown.maxEstimate,
          estimatorPayload: {
            areaSqft,
            tierId,
            kitchenIncluded,
            wardrobeCount,
            ceilingPercent,
            selectedAddOns,
          },
          message: `Cost estimator submission: ${areaSqft} sq.ft ${propertyType}, ${wardrobeCount} wardrobes, kitchen=${kitchenIncluded ? "Yes" : "No"}, ceiling=${ceilingPercent}%.`,
          source: "estimator",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save estimate.");
      } else {
        setSavedId(data.enquiry?.id || "saved");
      }
    } catch {
      setError("Network error while saving estimate.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      {/* Left Configuration Controls */}
      <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)] lg:col-span-7">
        {/* 1. Property & Area */}
        <div className="py-8">
          <h2 className="font-display text-2xl font-normal text-[var(--ink)]">
            01. Property Type & Carpet Area
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {Object.keys(config.propertyMultipliers).map((prop) => (
              <button
                key={prop}
                type="button"
                onClick={() => setPropertyType(prop)}
                className={`border px-3 py-3 text-xs font-medium transition-colors ${
                  propertyType === prop
                    ? "border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-text)]"
                    : "border-[var(--border)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-[var(--ink)]"
                }`}
              >
                {prop}
              </button>
            ))}
          </div>

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-xs font-medium uppercase">
              <span className="text-[var(--ink-muted)]">Estimated Carpet Area</span>
              <span className="text-sm text-[var(--ink)]">{areaSqft} sq.ft</span>
            </div>
            <input
              type="range"
              min={config.minAreaSqft}
              max={config.maxAreaSqft}
              step={50}
              value={areaSqft}
              onChange={(e) => setAreaSqft(Number(e.target.value))}
              className="w-full cursor-pointer accent-[var(--accent)]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[var(--ink-muted)]">
              <span>{config.minAreaSqft} sq.ft</span>
              <span>{config.maxAreaSqft} sq.ft</span>
            </div>
          </div>
        </div>

        {/* 2. Finish Tier */}
        <div className="py-8">
          <h2 className="font-display text-2xl font-normal text-[var(--ink)]">
            02. Finish & Specification Tier
          </h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {config.tiers.map((tier) => {
              const active = tier.id === tierId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setTierId(tier.id)}
                  className={`flex flex-col justify-between border p-5 text-left transition-colors ${
                    active
                      ? "border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-text)]"
                      : "border-[var(--border)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-[var(--ink)]"
                  }`}
                >
                  <div>
                    <p className="font-display text-xl font-medium">{tier.name}</p>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        active ? "text-white/75" : "text-[var(--ink-muted)]"
                      }`}
                    >
                      {tier.subtitle}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-current/15 pt-3 text-[11px]">
                    Timeline: {tier.timelineWeeks}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Room Scope */}
        <div className="py-8">
          <h2 className="font-display text-2xl font-normal text-[var(--ink)]">
            03. Kitchen, Wardrobes & False Ceiling
          </h2>

          <div className="mt-5 space-y-4">
            <label className="flex cursor-pointer items-center justify-between border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-4">
              <div>
                <p className="text-sm font-medium text-[var(--ink)]">
                  Include Modular Kitchen
                </p>
                <p className="text-xs text-[var(--ink-muted)]">
                  BWP marine carcass, soft-close drawers & tall pantry unit
                </p>
              </div>
              <input
                type="checkbox"
                checked={kitchenIncluded}
                onChange={(e) => setKitchenIncluded(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-4">
              <div>
                <p className="text-sm font-medium text-[var(--ink)]">
                  Full-Height Wardrobes
                </p>
                <p className="text-xs text-[var(--ink-muted)]">
                  Sliding or hinged wardrobes with overhead lofts
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {[0, 1, 2, 3, 4, 5].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setWardrobeCount(count)}
                    className={`h-10 w-10 border text-xs font-medium transition-colors ${
                      wardrobeCount === count
                        ? "border-[var(--cta-bg)] bg-[var(--cta-bg)] text-white"
                        : "border-[var(--border)] bg-[var(--bg-primary)] text-[var(--ink)]"
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-[var(--border)] bg-[var(--bg-surface)] px-5 py-4">
              <div className="mb-2 flex justify-between text-xs font-medium uppercase">
                <span className="text-[var(--ink-muted)]">
                  False Ceiling & Profile Lighting Coverage
                </span>
                <span>{ceilingPercent}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={ceilingPercent}
                onChange={(e) => setCeilingPercent(Number(e.target.value))}
                className="w-full cursor-pointer accent-[var(--accent)]"
              />
            </div>
          </div>
        </div>

        {/* 4. Add-ons */}
        <div className="py-8">
          <h2 className="font-display text-2xl font-normal text-[var(--ink)]">
            04. Architectural Feature Add-Ons
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {config.addOns.map((addon) => {
              const checked = selectedAddOns.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddOn(addon.id)}
                  className={`flex items-start justify-between gap-3 border p-4 text-left transition-colors ${
                    checked
                      ? "border-[var(--ink)] bg-[var(--bg-alt)]"
                      : "border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--ink)]"
                  }`}
                >
                  <div>
                    <p className="text-sm font-medium text-[var(--ink)]">{addon.label}</p>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                      {addon.description}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[var(--accent)]">
                      + {formatINR(addon.cost)}
                    </p>
                  </div>
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${
                      checked
                        ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                        : "border-[var(--border)] bg-white"
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Sticky Summary */}
      <div className="lg:col-span-5">
        <div className="sticky top-24 space-y-6 border border-[var(--border-dark)] bg-[var(--bg-dark)] p-6 text-[var(--ink-light)] sm:p-8">
          <div className="border-b border-[var(--border-dark)] pb-4">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent-light)] uppercase">
              Budget Summary
            </p>
            <h3 className="font-display mt-1 text-3xl font-normal text-white">
              {breakdown.tierName}
            </h3>
          </div>

          <div className="border-b border-[var(--border-dark)] pb-5">
            <p className="text-xs text-[var(--ink-light-muted)] uppercase">
              Estimated Investment Range
            </p>
            <p className="font-display mt-1 text-3xl font-medium text-[var(--accent-light)] sm:text-4xl">
              {formatINR(breakdown.minEstimate)} – {formatINR(breakdown.maxEstimate)}
            </p>
            <p className="mt-1 text-xs text-[var(--ink-light-muted)]">
              Projected Timeline: {breakdown.timelineWeeks}
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between text-white/80">
              <span>Core Woodwork & Joinery</span>
              <span>{formatINR(breakdown.woodworkBase)}</span>
            </div>
            <div className="flex justify-between text-white/80">
              <span>Modular Kitchen</span>
              <span>{formatINR(breakdown.kitchenCost)}</span>
            </div>
            <div className="flex justify-between text-white/80">
              <span>Wardrobes ({wardrobeCount} units)</span>
              <span>{formatINR(breakdown.wardrobesCost)}</span>
            </div>
            <div className="flex justify-between text-white/80">
              <span>False Ceiling & Profile LEDs</span>
              <span>{formatINR(breakdown.ceilingCost)}</span>
            </div>
            <div className="flex justify-between text-white/80">
              <span>Feature Add-Ons</span>
              <span>{formatINR(breakdown.addOnsCost)}</span>
            </div>
          </div>

          <div className="border-t border-[var(--border-dark)] pt-5">
            {savedId ? (
              <div className="border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] p-5 text-center">
                <CheckCircle2 className="mx-auto h-7 w-7 text-[var(--accent-light)]" />
                <p className="font-display mt-2 text-xl text-white">Estimate Saved</p>
                <p className="mt-1 text-xs text-[var(--ink-light-muted)]">
                  Ref {savedId} — Our Visakhapatnam studio will follow up with a free
                  site measurement and itemized BOQ.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSaveEstimate} className="space-y-3">
                <p className="text-[11px] font-medium tracking-[0.14em] text-[var(--accent-light)] uppercase">
                  Save Estimate & Request Itemized BOQ
                </p>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Full Name *"
                  className="w-full border border-white/15 bg-transparent px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-white/40 focus:border-[var(--accent-light)] focus:outline-none"
                />
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone / WhatsApp *"
                    className="w-full border border-white/15 bg-transparent px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-white/40 focus:border-[var(--accent-light)] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full border border-white/15 bg-transparent px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-white/40 focus:border-[var(--accent-light)] focus:outline-none"
                  />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email (optional)"
                  className="w-full border border-white/15 bg-transparent px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-white/40 focus:border-[var(--accent-light)] focus:outline-none"
                />
                {error && <p className="text-xs text-red-400">{error}</p>}
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[var(--accent)] px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-[var(--accent-light)] disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Saving...
                    </>
                  ) : (
                    "Save Estimate & Request BOQ"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
