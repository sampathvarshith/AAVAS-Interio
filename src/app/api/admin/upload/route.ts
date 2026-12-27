import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { requireAdminSession } from "@/lib/auth";
import { registerMediaAsset } from "@/lib/db";

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const ALLOWED_VIDEO_TYPES = new Set(["video/mp4", "video/webm", "video/quicktime"]);

export async function POST(req: Request) {
  try {
    await requireAdminSession();
    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const mime = file.type || "application/octet-stream";
    const isImage = ALLOWED_IMAGE_TYPES.has(mime);
    const isVideo = ALLOWED_VIDEO_TYPES.has(mime);

    if (!isImage && !isVideo) {
      return NextResponse.json(
        { error: "Unsupported file type. Upload JPG, PNG, WebP, MP4, WebM, or MOV." },
        { status: 400 }
      );
    }

    const safeBase = file.name
      .replace(/[^a-zA-Z0-9._-]/g, "-")
      .replace(/-+/g, "-")
      .toLowerCase();
    const filename = `${Date.now()}-${safeBase}`;
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    const buffer = Buffer.from(await file.arrayBuffer());
    let url = `/uploads/${filename}`;
    try {
      await fs.mkdir(uploadsDir, { recursive: true });
      await fs.writeFile(path.join(uploadsDir, filename), buffer);
    } catch {
      // Serverless / read-only filesystem fallback (e.g. Netlify Functions)
      if (isImage && buffer.length <= 2 * 1024 * 1024) {
        url = `data:${mime};base64,${buffer.toString("base64")}`;
      } else {
        return NextResponse.json(
          {
            error:
              "File upload to local disk is unavailable in serverless mode. Configure Supabase Storage or upload assets under 2MB.",
          },
          { status: 501 }
        );
      }
    }
    const asset = await registerMediaAsset({
      filename,
      url,
      mimeType: mime,
      mediaKind: isVideo ? "video" : "image",
      sizeBytes: buffer.length,
    });

    return NextResponse.json({ ok: true, asset }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
