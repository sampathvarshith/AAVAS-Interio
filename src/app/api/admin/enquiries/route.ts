import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { readDatabase, updateEnquiry } from "@/lib/db";
import type { EnquiryStatus } from "@/lib/types";

function escapeCsv(val: unknown): string {
  const str = String(val ?? "");
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET(req: Request) {
  try {
    await requireAdminSession();
    const db = await readDatabase();
    const { searchParams } = new URL(req.url);
    const format = searchParams.get("format");

    if (format === "csv") {
      const headers = [
        "ID",
        "Created At",
        "Name",
        "Phone",
        "Email",
        "City",
        "Property Type",
        "Service Interest",
        "Budget Range",
        "Est Min",
        "Est Max",
        "Source",
        "Status",
        "Notes",
        "Message",
      ];
      const rows = db.enquiries.map((e) =>
        [
          e.id,
          e.createdAt,
          e.name,
          e.phone,
          e.email,
          e.city,
          e.propertyType,
          e.serviceInterest,
          e.budgetRange,
          e.estimatedMin ?? "",
          e.estimatedMax ?? "",
          e.source,
          e.status,
          e.notes,
          e.message,
        ]
          .map(escapeCsv)
          .join(",")
      );
      const csv = [headers.join(","), ...rows].join("\n");
      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="aavasa-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
        },
      });
    }

    return NextResponse.json({ enquiries: db.enquiries });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function PATCH(req: Request) {
  try {
    await requireAdminSession();
    const body = await req.json();
    const id = String(body.id ?? "");
    const status = body.status as EnquiryStatus | undefined;
    const notes = typeof body.notes === "string" ? body.notes : undefined;

    if (!id) {
      return NextResponse.json({ error: "Enquiry ID is required" }, { status: 400 });
    }
    const updated = await updateEnquiry(id, { status, notes });
    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, enquiry: updated });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to update enquiry" }, { status: 500 });
  }
}
