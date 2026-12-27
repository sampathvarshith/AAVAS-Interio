import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import {
  addGalleryItem,
  deleteBlogPost,
  deleteCategory,
  deleteFaq,
  deleteGalleryItem,
  deleteProject,
  deleteService,
  updateEstimatorConfig,
  updateHomepageContent,
  upsertBlogPost,
  upsertCategory,
  upsertFaq,
  upsertProject,
  upsertSeoMetadata,
  upsertService,
} from "@/lib/db";

export async function POST(req: Request) {
  try {
    await requireAdminSession();
    const body = await req.json();
    const entity = String(body.entity ?? "");
    const payload = body.payload ?? {};

    switch (entity) {
      case "project": {
        const result = await upsertProject(payload);
        return NextResponse.json({ ok: true, item: result });
      }
      case "category": {
        const result = await upsertCategory(payload);
        return NextResponse.json({ ok: true, item: result });
      }
      case "service": {
        const result = await upsertService(payload);
        return NextResponse.json({ ok: true, item: result });
      }
      case "blog": {
        const result = await upsertBlogPost(payload);
        return NextResponse.json({ ok: true, item: result });
      }
      case "faq": {
        const result = await upsertFaq(payload);
        return NextResponse.json({ ok: true, item: result });
      }
      case "gallery": {
        const result = await addGalleryItem(payload);
        return NextResponse.json({ ok: true, item: result });
      }
      case "homepage": {
        const result = await updateHomepageContent(payload);
        return NextResponse.json({ ok: true, item: result });
      }
      case "estimator": {
        const result = await updateEstimatorConfig(payload);
        return NextResponse.json({ ok: true, item: result });
      }
      case "seo": {
        const result = await upsertSeoMetadata(payload);
        return NextResponse.json({ ok: true, items: result });
      }
      default:
        return NextResponse.json({ error: "Unknown entity type" }, { status: 400 });
    }
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to save content" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    await requireAdminSession();
    const { searchParams } = new URL(req.url);
    const entity = searchParams.get("entity") ?? "";
    const id = searchParams.get("id") ?? "";
    if (!entity || !id) {
      return NextResponse.json({ error: "entity and id are required" }, { status: 400 });
    }

    let removed = false;
    switch (entity) {
      case "project":
        removed = await deleteProject(id);
        break;
      case "category":
        removed = await deleteCategory(id);
        break;
      case "service":
        removed = await deleteService(id);
        break;
      case "blog":
        removed = await deleteBlogPost(id);
        break;
      case "faq":
        removed = await deleteFaq(id);
        break;
      case "gallery":
        removed = await deleteGalleryItem(id);
        break;
      default:
        return NextResponse.json({ error: "Unknown entity" }, { status: 400 });
    }

    return NextResponse.json({ ok: removed });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to delete item" }, { status: 500 });
  }
}
