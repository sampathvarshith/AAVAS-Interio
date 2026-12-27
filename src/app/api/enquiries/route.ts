import { NextResponse } from "next/server";
import { createEnquiry } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const city = String(body.city ?? "Visakhapatnam").trim();
    const propertyType = String(body.propertyType ?? "").trim();
    const serviceInterest = String(body.serviceInterest ?? "").trim();
    const budgetRange = String(body.budgetRange ?? "").trim();
    const message = String(body.message ?? "").trim();
    const source = (["consultation", "estimator", "contact", "project"].includes(body.source)
      ? body.source
      : "consultation") as "consultation" | "estimator" | "contact" | "project";

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    const cleanDigits = phone.replace(/\D/g, "");
    if (cleanDigits.length < 10) {
      return NextResponse.json({ error: "Please enter a valid 10-digit phone number." }, { status: 400 });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const enquiry = await createEnquiry({
      name,
      phone,
      email,
      city: city || "Visakhapatnam",
      propertyType,
      serviceInterest,
      budgetRange,
      estimatedMin: typeof body.estimatedMin === "number" ? body.estimatedMin : undefined,
      estimatedMax: typeof body.estimatedMax === "number" ? body.estimatedMax : undefined,
      estimatorPayload: body.estimatorPayload && typeof body.estimatorPayload === "object"
        ? body.estimatorPayload
        : undefined,
      message,
      source,
    });

    return NextResponse.json({ ok: true, enquiry }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
