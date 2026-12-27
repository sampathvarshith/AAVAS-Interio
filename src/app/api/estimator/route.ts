import { NextResponse } from "next/server";
import { readDatabase } from "@/lib/db";
import { calculateEstimate } from "@/lib/estimator";

export async function GET() {
  const db = await readDatabase();
  return NextResponse.json({ config: db.estimatorConfig });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const db = await readDatabase();
    const breakdown = calculateEstimate(db.estimatorConfig, {
      propertyType: String(body.propertyType ?? "3BHK Apartment"),
      areaSqft: Number(body.areaSqft ?? db.estimatorConfig.defaultAreaSqft),
      tierId: body.tierId ?? "signature",
      kitchenIncluded: Boolean(body.kitchenIncluded ?? true),
      wardrobeCount: Number(body.wardrobeCount ?? 2),
      falseCeilingAreaPercent: Number(body.falseCeilingAreaPercent ?? 70),
      selectedAddOns: Array.isArray(body.selectedAddOns) ? body.selectedAddOns : [],
    });
    return NextResponse.json({ ok: true, breakdown });
  } catch {
    return NextResponse.json({ error: "Invalid estimator input" }, { status: 400 });
  }
}
