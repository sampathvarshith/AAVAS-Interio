import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { getDatabaseStatus, readDatabase } from "@/lib/db";

export async function GET() {
  try {
    const session = await requireAdminSession();
    const db = await readDatabase();
    return NextResponse.json({
      session: { email: session.email },
      status: getDatabaseStatus(),
      data: db,
    });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
