import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { SEED_DATABASE } from "./seed-data";
import { getSupabaseAdminClient, isSupabaseConfigured } from "./supabase/server";
import type {
  AavasaDatabase,
  BlogPost,
  Category,
  Enquiry,
  EnquiryStatus,
  EstimatorConfig,
  FAQItem,
  GalleryItem,
  HomepageContent,
  MediaAsset,
  Project,
  SEOMetadataItem,
  Service,
} from "./types";

const IS_SERVERLESS = Boolean(
  process.env.NETLIFY ||
    process.env.AWS_LAMBDA_FUNCTION_NAME ||
    process.env.VERCEL
);

const DATA_DIR = IS_SERVERLESS
  ? path.join(os.tmpdir(), "aavasa-data")
  : path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "aavasa-db.json");

let memoryFallback: AavasaDatabase | null = null;
let writeQueue: Promise<void> = Promise.resolve();

async function ensureDbFile(): Promise<boolean> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
      await fs.access(DB_FILE);
    } catch {
      await fs.writeFile(DB_FILE, JSON.stringify(SEED_DATABASE, null, 2), "utf8");
    }
    return true;
  } catch {
    return false;
  }
}

export async function readDatabase(): Promise<AavasaDatabase> {
  const ready = await ensureDbFile();
  if (!ready) {
    if (!memoryFallback) memoryFallback = structuredClone(SEED_DATABASE);
    return memoryFallback;
  }

  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<AavasaDatabase>;
    return {
      categories: parsed.categories ?? SEED_DATABASE.categories,
      projects: parsed.projects ?? SEED_DATABASE.projects,
      services: parsed.services ?? SEED_DATABASE.services,
      galleryItems: parsed.galleryItems ?? SEED_DATABASE.galleryItems,
      blogPosts: parsed.blogPosts ?? SEED_DATABASE.blogPosts,
      faqs: parsed.faqs ?? SEED_DATABASE.faqs,
      enquiries: parsed.enquiries ?? SEED_DATABASE.enquiries,
      estimatorConfig: parsed.estimatorConfig ?? SEED_DATABASE.estimatorConfig,
      homepageContent: parsed.homepageContent ?? SEED_DATABASE.homepageContent,
      seoMetadata: parsed.seoMetadata ?? SEED_DATABASE.seoMetadata,
      mediaAssets: parsed.mediaAssets ?? SEED_DATABASE.mediaAssets,
    };
  } catch {
    if (!memoryFallback) memoryFallback = structuredClone(SEED_DATABASE);
    return memoryFallback;
  }
}

export async function mutateDatabase<T>(
  mutator: (db: AavasaDatabase) => Promise<T> | T
): Promise<T> {
  const task = writeQueue.then(async () => {
    const db = await readDatabase();
    const result = await mutator(db);
    memoryFallback = db;
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      const tmpFile = `${DB_FILE}.tmp`;
      await fs.writeFile(tmpFile, JSON.stringify(db, null, 2), "utf8");
      await fs.rename(tmpFile, DB_FILE);
    } catch {
      // In read-only environments, keep updated state in memoryFallback
    }
    return result;
  });
  writeQueue = task.then(
    () => undefined,
    () => undefined
  );
  return task;
}

export function getDatabaseStatus() {
  return {
    mode: isSupabaseConfigured() ? "supabase+local-cache" : "local-persistent-json",
    supabaseConfigured: isSupabaseConfigured(),
    dbPath: "data/aavasa-db.json",
  };
}

// --- Public Read Helpers ---

export async function getHomepageData() {
  const db = await readDatabase();
  return {
    content: db.homepageContent,
    categories: [...db.categories].sort((a, b) => a.sortOrder - b.sortOrder),
    featuredProjects: db.projects
      .filter((p) => p.published && p.featured)
      .sort((a, b) => a.sortOrder - b.sortOrder),
    services: db.services
      .filter((s) => s.featured)
      .sort((a, b) => a.sortOrder - b.sortOrder),
    galleryPreview: db.galleryItems
      .filter((g) => g.featured)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .slice(0, 6),
    blogPosts: db.blogPosts.filter((b) => b.published).slice(0, 3),
    faqs: db.faqs
      .filter((f) => f.published)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .slice(0, 5),
    estimatorConfig: db.estimatorConfig,
  };
}

export async function getSeoForRoute(route: string): Promise<SEOMetadataItem | undefined> {
  const db = await readDatabase();
  return db.seoMetadata.find((item) => item.route === route);
}

// --- Enquiry Helpers ---

export async function createEnquiry(
  input: Omit<Enquiry, "id" | "status" | "notes" | "createdAt" | "updatedAt">
): Promise<Enquiry> {
  const now = new Date().toISOString();
  const enquiry: Enquiry = {
    ...input,
    id: `enq-${crypto.randomUUID().slice(0, 8)}`,
    status: "new",
    notes: "",
    createdAt: now,
    updatedAt: now,
  };

  await mutateDatabase((db) => {
    db.enquiries.unshift(enquiry);
  });

  // Also mirror to Supabase if configured
  const sb = getSupabaseAdminClient();
  if (sb) {
    await sb.from("enquiries").insert({
      name: enquiry.name,
      phone: enquiry.phone,
      email: enquiry.email,
      city: enquiry.city,
      property_type: enquiry.propertyType,
      service_interest: enquiry.serviceInterest,
      budget_range: enquiry.budgetRange,
      estimated_min: enquiry.estimatedMin ?? null,
      estimated_max: enquiry.estimatedMax ?? null,
      estimator_payload: enquiry.estimatorPayload ?? null,
      message: enquiry.message,
      source: enquiry.source,
      status: enquiry.status,
      notes: enquiry.notes,
    });
  }

  return enquiry;
}

export async function updateEnquiry(
  id: string,
  patch: { status?: EnquiryStatus; notes?: string }
): Promise<Enquiry | null> {
  return mutateDatabase((db) => {
    const target = db.enquiries.find((e) => e.id === id);
    if (!target) return null;
    if (patch.status) target.status = patch.status;
    if (typeof patch.notes === "string") target.notes = patch.notes;
    target.updatedAt = new Date().toISOString();
    return target;
  });
}

// --- Project CRUD ---

export async function upsertProject(
  input: Partial<Project> & { title: string; slug: string }
): Promise<Project> {
  return mutateDatabase((db) => {
    const existingIdx = input.id
      ? db.projects.findIndex((p) => p.id === input.id)
      : -1;
    const now = new Date().toISOString();

    if (existingIdx >= 0) {
      const updated: Project = {
        ...db.projects[existingIdx],
        ...input,
      };
      db.projects[existingIdx] = updated;
      return updated;
    }

    const created: Project = {
      id: `proj-${crypto.randomUUID().slice(0, 8)}`,
      slug: input.slug,
      title: input.title,
      subtitle: input.subtitle ?? "",
      category: input.category ?? "Turnkey Residence",
      location: input.location ?? "Visakhapatnam",
      areaSqft: input.areaSqft ?? "",
      timeline: input.timeline ?? "8 Weeks",
      scope: input.scope ?? "Turnkey Interior Execution",
      summary: input.summary ?? "",
      materials: input.materials ?? [],
      highlights: input.highlights ?? [],
      coverImage: input.coverImage ?? "/media/gallery/highlights-living-wall.jpg",
      videoUrl: input.videoUrl,
      videoPoster: input.videoPoster,
      is3dVisualization: Boolean(input.is3dVisualization),
      galleryImages: input.galleryImages ?? [],
      featured: input.featured ?? true,
      published: input.published ?? true,
      sortOrder: input.sortOrder ?? db.projects.length + 1,
      createdAt: now,
    };
    db.projects.unshift(created);
    return created;
  });
}

export async function deleteProject(id: string): Promise<boolean> {
  return mutateDatabase((db) => {
    const before = db.projects.length;
    db.projects = db.projects.filter((p) => p.id !== id);
    return db.projects.length < before;
  });
}

// --- Category CRUD ---

export async function upsertCategory(
  input: Partial<Category> & { name: string; slug: string }
): Promise<Category> {
  return mutateDatabase((db) => {
    const idx = input.id ? db.categories.findIndex((c) => c.id === input.id) : -1;
    if (idx >= 0) {
      db.categories[idx] = { ...db.categories[idx], ...input };
      return db.categories[idx];
    }
    const created: Category = {
      id: `cat-${crypto.randomUUID().slice(0, 8)}`,
      slug: input.slug,
      name: input.name,
      tagline: input.tagline ?? "",
      description: input.description ?? "",
      coverImage: input.coverImage ?? "/media/gallery/living-tv-console.jpg",
      materialFocus: input.materialFocus ?? [],
      sortOrder: input.sortOrder ?? db.categories.length + 1,
    };
    db.categories.push(created);
    return created;
  });
}

export async function deleteCategory(id: string): Promise<boolean> {
  return mutateDatabase((db) => {
    const before = db.categories.length;
    db.categories = db.categories.filter((c) => c.id !== id);
    return db.categories.length < before;
  });
}

// --- Service CRUD ---

export async function upsertService(
  input: Partial<Service> & { title: string; slug: string }
): Promise<Service> {
  return mutateDatabase((db) => {
    const idx = input.id ? db.services.findIndex((s) => s.id === input.id) : -1;
    if (idx >= 0) {
      db.services[idx] = { ...db.services[idx], ...input };
      return db.services[idx];
    }
    const created: Service = {
      id: `srv-${crypto.randomUUID().slice(0, 8)}`,
      slug: input.slug,
      title: input.title,
      shortTitle: input.shortTitle ?? input.title,
      tagline: input.tagline ?? "",
      description: input.description ?? "",
      deliverables: input.deliverables ?? [],
      materials: input.materials ?? [],
      timelineEstimate: input.timelineEstimate ?? "4 – 6 Weeks",
      startingNote: input.startingNote ?? "",
      coverImage: input.coverImage ?? "/media/gallery/highlights-living-wall.jpg",
      featured: input.featured ?? true,
      sortOrder: input.sortOrder ?? db.services.length + 1,
    };
    db.services.push(created);
    return created;
  });
}

export async function deleteService(id: string): Promise<boolean> {
  return mutateDatabase((db) => {
    const before = db.services.length;
    db.services = db.services.filter((s) => s.id !== id);
    return db.services.length < before;
  });
}

// --- Blog CRUD ---

export async function upsertBlogPost(
  input: Partial<BlogPost> & { title: string; slug: string }
): Promise<BlogPost> {
  return mutateDatabase((db) => {
    const idx = input.id ? db.blogPosts.findIndex((b) => b.id === input.id) : -1;
    if (idx >= 0) {
      db.blogPosts[idx] = { ...db.blogPosts[idx], ...input };
      return db.blogPosts[idx];
    }
    const created: BlogPost = {
      id: `blog-${crypto.randomUUID().slice(0, 8)}`,
      slug: input.slug,
      title: input.title,
      excerpt: input.excerpt ?? "",
      content: input.content ?? [],
      category: input.category ?? "Design Process",
      author: input.author ?? "AAVASA Design Studio",
      readTime: input.readTime ?? "4 min read",
      coverImage: input.coverImage ?? "/media/gallery/3d-living-hero.jpg",
      published: input.published ?? true,
      publishedAt: input.publishedAt ?? new Date().toISOString(),
    };
    db.blogPosts.unshift(created);
    return created;
  });
}

export async function deleteBlogPost(id: string): Promise<boolean> {
  return mutateDatabase((db) => {
    const before = db.blogPosts.length;
    db.blogPosts = db.blogPosts.filter((b) => b.id !== id);
    return db.blogPosts.length < before;
  });
}

// --- FAQ CRUD ---

export async function upsertFaq(
  input: Partial<FAQItem> & { question: string; answer: string }
): Promise<FAQItem> {
  return mutateDatabase((db) => {
    const idx = input.id ? db.faqs.findIndex((f) => f.id === input.id) : -1;
    if (idx >= 0) {
      db.faqs[idx] = { ...db.faqs[idx], ...input };
      return db.faqs[idx];
    }
    const created: FAQItem = {
      id: `faq-${crypto.randomUUID().slice(0, 8)}`,
      question: input.question,
      answer: input.answer,
      category: input.category ?? "General",
      sortOrder: input.sortOrder ?? db.faqs.length + 1,
      published: input.published ?? true,
    };
    db.faqs.push(created);
    return created;
  });
}

export async function deleteFaq(id: string): Promise<boolean> {
  return mutateDatabase((db) => {
    const before = db.faqs.length;
    db.faqs = db.faqs.filter((f) => f.id !== id);
    return db.faqs.length < before;
  });
}

// --- Gallery CRUD ---

export async function addGalleryItem(
  input: Omit<GalleryItem, "id">
): Promise<GalleryItem> {
  return mutateDatabase((db) => {
    const item: GalleryItem = {
      ...input,
      id: `gal-${crypto.randomUUID().slice(0, 8)}`,
    };
    db.galleryItems.unshift(item);
    return item;
  });
}

export async function deleteGalleryItem(id: string): Promise<boolean> {
  return mutateDatabase((db) => {
    const before = db.galleryItems.length;
    db.galleryItems = db.galleryItems.filter((g) => g.id !== id);
    return db.galleryItems.length < before;
  });
}

// --- Settings / CMS / Estimator / SEO / Media ---

export async function updateHomepageContent(
  patch: Partial<HomepageContent>
): Promise<HomepageContent> {
  return mutateDatabase((db) => {
    db.homepageContent = { ...db.homepageContent, ...patch };
    return db.homepageContent;
  });
}

export async function updateEstimatorConfig(
  config: EstimatorConfig
): Promise<EstimatorConfig> {
  return mutateDatabase((db) => {
    db.estimatorConfig = config;
    return db.estimatorConfig;
  });
}

export async function upsertSeoMetadata(
  item: SEOMetadataItem
): Promise<SEOMetadataItem[]> {
  return mutateDatabase((db) => {
    const idx = db.seoMetadata.findIndex((s) => s.route === item.route);
    if (idx >= 0) {
      db.seoMetadata[idx] = item;
    } else {
      db.seoMetadata.push(item);
    }
    return db.seoMetadata;
  });
}

export async function registerMediaAsset(
  asset: Omit<MediaAsset, "id" | "createdAt">
): Promise<MediaAsset> {
  return mutateDatabase((db) => {
    const created: MediaAsset = {
      ...asset,
      id: `med-${crypto.randomUUID().slice(0, 8)}`,
      createdAt: new Date().toISOString(),
    };
    db.mediaAssets.unshift(created);
    return created;
  });
}
