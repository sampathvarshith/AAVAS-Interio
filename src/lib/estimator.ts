import type { EstimatorConfig } from "./types";

export interface EstimateInput {
  propertyType: string;
  areaSqft: number;
  tierId: "essential" | "signature" | "bespoke";
  kitchenIncluded: boolean;
  wardrobeCount: number;
  falseCeilingAreaPercent: number;
  selectedAddOns: string[];
}

export interface EstimateBreakdown {
  tierName: string;
  timelineWeeks: string;
  woodworkBase: number;
  kitchenCost: number;
  wardrobesCost: number;
  ceilingCost: number;
  addOnsCost: number;
  subtotal: number;
  minEstimate: number;
  maxEstimate: number;
  finishes: string[];
}

export function calculateEstimate(
  config: EstimatorConfig,
  input: EstimateInput
): EstimateBreakdown {
  const tier =
    config.tiers.find((t) => t.id === input.tierId) ?? config.tiers[1] ?? config.tiers[0];
  const area = Math.min(
    config.maxAreaSqft,
    Math.max(config.minAreaSqft, Number(input.areaSqft) || config.defaultAreaSqft)
  );
  const multiplier = config.propertyMultipliers[input.propertyType] ?? 1.0;

  const woodworkBase = Math.round(area * tier.ratePerSqft * 0.42 * multiplier);
  const kitchenCost = input.kitchenIncluded ? Math.round(tier.kitchenBase * multiplier) : 0;
  const wardrobesCost = Math.max(0, input.wardrobeCount) * tier.wardrobePerUnit;
  const ceilingSqft = Math.round(area * (Math.min(100, Math.max(0, input.falseCeilingAreaPercent)) / 100));
  const ceilingCost = ceilingSqft * tier.ceilingPerSqft;

  const addOnsCost = config.addOns
    .filter((a) => input.selectedAddOns.includes(a.id))
    .reduce((sum, a) => sum + a.cost, 0);

  const subtotal = woodworkBase + kitchenCost + wardrobesCost + ceilingCost + addOnsCost;
  const variance = (config.variancePercent ?? 8) / 100;
  const minEstimate = Math.round((subtotal * (1 - variance)) / 1000) * 1000;
  const maxEstimate = Math.round((subtotal * (1 + variance)) / 1000) * 1000;

  return {
    tierName: tier.name,
    timelineWeeks: tier.timelineWeeks,
    woodworkBase,
    kitchenCost,
    wardrobesCost,
    ceilingCost,
    addOnsCost,
    subtotal,
    minEstimate,
    maxEstimate,
    finishes: tier.finishes,
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
