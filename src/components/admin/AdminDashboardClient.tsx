"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Calculator,
  Download,
  ExternalLink,
  FileText,
  FolderKanban,
  HelpCircle,
  Home,
  Image as ImageIcon,
  Layers,
  LogOut,
  Mail,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import { formatINR } from "@/lib/estimator";
import type {
  AavasaDatabase,
  BlogPost,
  Category,
  EnquiryStatus,
  FAQItem,
  Project,
  SEOMetadataItem,
  Service,
} from "@/lib/types";

type TabId =
  | "overview"
  | "enquiries"
  | "projects"
  | "categories"
  | "services"
  | "blog"
  | "faqs"
  | "cms"
  | "estimator";

interface AdminDashboardClientProps {
  initialData: AavasaDatabase;
  adminEmail: string;
  dbStatus: { mode: string; supabaseConfigured: boolean; dbPath: string };
}

export function AdminDashboardClient({
  initialData,
  adminEmail,
  dbStatus,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [data, setData] = useState<AavasaDatabase>(initialData);
  const [tab, setTab] = useState<TabId>("overview");
  const [toast, setToast] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  // Forms
  const [newProject, setNewProject] = useState({
    title: "",
    slug: "",
    category: "Turnkey Residence",
    location: "Visakhapatnam",
    areaSqft: "1,500 sq.ft",
    timeline: "8 Weeks",
    summary: "",
    coverImage: "/media/gallery/highlights-living-wall.jpg",
    videoUrl: "",
    is3dVisualization: false,
  });

  const [newCategory, setNewCategory] = useState({
    name: "",
    slug: "",
    tagline: "",
    description: "",
    coverImage: "/media/gallery/living-tv-console.jpg",
  });

  const [newService, setNewService] = useState({
    title: "",
    slug: "",
    tagline: "",
    description: "",
    timelineEstimate: "4 – 6 Weeks",
    coverImage: "/media/gallery/highlights-crockery-unit.jpg",
  });

  const [newBlog, setNewBlog] = useState({
    title: "",
    slug: "",
    category: "Design Process",
    excerpt: "",
    contentText: "",
    coverImage: "/media/gallery/3d-living-hero.jpg",
  });

  const [newFaq, setNewFaq] = useState({
    question: "",
    answer: "",
    category: "General",
  });

  const [seoDraft, setSeoDraft] = useState<SEOMetadataItem>({
    route: "/",
    title: data.seoMetadata[0]?.title ?? "",
    description: data.seoMetadata[0]?.description ?? "",
    keywords: data.seoMetadata[0]?.keywords ?? "",
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const refreshOverview = async () => {
    const res = await fetch("/api/admin/overview");
    if (res.ok) {
      const json = await res.json();
      setData(json.data);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleUploadFile = async (
    file: File,
    onSuccess: (url: string, kind: "image" | "video") => void
  ) => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (res.ok && json.asset) {
        onSuccess(json.asset.url, json.asset.mediaKind);
        await refreshOverview();
        notify(`Uploaded ${json.asset.filename}`);
      } else {
        notify(json.error || "Upload failed");
      }
    } finally {
      setUploading(false);
    }
  };

  const saveCms = async (entity: string, payload: unknown, message: string) => {
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity, payload }),
    });
    if (res.ok) {
      await refreshOverview();
      notify(message);
    } else {
      notify("Save failed — check fields.");
    }
  };

  const deleteCms = async (entity: string, id: string, message: string) => {
    const res = await fetch(
      `/api/admin/cms?entity=${encodeURIComponent(entity)}&id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      await refreshOverview();
      notify(message);
    }
  };

  const updateEnquiryRow = async (
    id: string,
    status: EnquiryStatus,
    notes: string
  ) => {
    const res = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, notes }),
    });
    if (res.ok) {
      await refreshOverview();
      notify("Enquiry updated");
    }
  };

  const navItems: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "enquiries", label: `Enquiries (${data.enquiries.length})`, icon: Mail },
    { id: "projects", label: `Projects (${data.projects.length})`, icon: FolderKanban },
    { id: "categories", label: "Categories & Gallery", icon: ImageIcon },
    { id: "services", label: "Services", icon: Layers },
    { id: "blog", label: "Blog / Insights", icon: FileText },
    { id: "faqs", label: "FAQs", icon: HelpCircle },
    { id: "cms", label: "Homepage & SEO", icon: Home },
    { id: "estimator", label: "Estimator Config", icon: Calculator },
  ];

  return (
    <div className="min-h-screen bg-[var(--ivory)] text-[var(--ink)]">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--umber)] bg-[var(--obsidian)] text-white">
        <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-2 py-2.5 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <img src="/brand/logo.png" alt="AAVASA" className="h-9 w-auto" />
            <div>
              <p className="font-display text-lg font-semibold">AAVASA Studio CMS</p>
              <p className="text-[10px] tracking-wider text-[var(--brass-light)] uppercase">
                {adminEmail} · {dbStatus.mode}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-none border border-white/15 px-3.5 py-1.5 text-xs text-white/80 hover:border-[var(--brass)] hover:text-white"
            >
              View Site <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-none bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-red-500/80"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-none bg-[var(--obsidian)] px-5 py-3 text-xs font-semibold text-[var(--brass-light)] shadow-2xl">
          {toast}
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Tabs */}
        <div className="mb-8 flex gap-2 overflow-x-auto border-b border-[var(--linen)] pb-4 sm:flex-wrap">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-none px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-[var(--obsidian)] text-white"
                    : "border border-[var(--stone)] bg-white text-[var(--ink-muted)] hover:border-[var(--brass)] hover:text-[var(--ink)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Total Enquiries", value: data.enquiries.length },
                { label: "Published Projects", value: data.projects.length },
                { label: "Design Categories", value: data.categories.length },
                { label: "Uploaded Media Assets", value: data.mediaAssets.length },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-none border border-[var(--linen)] bg-white p-6"
                >
                  <p className="text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                    {stat.label}
                  </p>
                  <p className="font-mono mt-2 text-3xl font-semibold text-[var(--ink)]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-none border border-[var(--stone)] bg-[var(--sand)] p-6 text-sm">
              <p className="font-semibold text-[var(--ink)]">
                Database Status: <span className="font-mono">{dbStatus.mode}</span>
              </p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                {dbStatus.supabaseConfigured
                  ? "Connected to Supabase PostgreSQL + local cache."
                  : `Persisting locally to ${dbStatus.dbPath}. Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local to sync with Supabase.`}
              </p>
            </div>
          </div>
        )}

        {/* ENQUIRIES */}
        {tab === "enquiries" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-3xl font-medium">
                Client Enquiries & Estimates
              </h2>
              <a
                href="/api/admin/enquiries?format=csv"
                className="inline-flex items-center gap-2 rounded-none bg-[var(--obsidian)] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[var(--brass-deep)]"
              >
                <Download className="h-3.5 w-3.5" /> Export CSV
              </a>
            </div>

            <div className="space-y-4">
              {data.enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="rounded-none border border-[var(--linen)] bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl font-semibold">{enq.name}</h3>
                        <span className="rounded-none bg-[var(--sand)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--brass-deep)]">
                          {enq.source}
                        </span>
                        <span className="font-mono text-xs text-[var(--ink-muted)]">
                          {new Date(enq.createdAt).toLocaleDateString("en-IN")}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--ink-muted)]">
                        {enq.phone} {enq.email ? `· ${enq.email}` : ""} · {enq.city} ·{" "}
                        {enq.propertyType}
                      </p>
                      <p className="mt-2 text-sm text-[var(--ink)]">
                        <strong>{enq.serviceInterest}</strong> —{" "}
                        {enq.estimatedMin && enq.estimatedMax
                          ? `${formatINR(enq.estimatedMin)} – ${formatINR(enq.estimatedMax)}`
                          : enq.budgetRange}
                      </p>
                      {enq.message && (
                        <p className="mt-2 text-xs text-[var(--ink-muted)]">
                          “{enq.message}”
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-2 sm:w-64">
                      <select
                        value={enq.status}
                        onChange={(e) =>
                          updateEnquiryRow(
                            enq.id,
                            e.target.value as EnquiryStatus,
                            enq.notes
                          )
                        }
                        className="rounded-none border border-[var(--stone)] bg-[var(--ivory)] px-3 py-2 text-xs font-semibold"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="site_visit">Site Visit Scheduled</option>
                        <option value="quoted">BOQ / Quoted</option>
                        <option value="closed">Closed</option>
                      </select>
                      <input
                        type="text"
                        defaultValue={enq.notes}
                        placeholder="Internal studio notes (blur to save)"
                        onBlur={(e) =>
                          updateEnquiryRow(enq.id, enq.status, e.target.value)
                        }
                        className="rounded-none border border-[var(--linen)] px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS CRUD + UPLOAD */}
        {tab === "projects" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-none border border-[var(--linen)] bg-white p-6 lg:col-span-5">
              <h2 className="font-display text-2xl font-medium">Add New Project</h2>
              <div className="mt-4 space-y-3 text-sm">
                <input
                  type="text"
                  placeholder="Project Title *"
                  value={newProject.title}
                  onChange={(e) =>
                    setNewProject({
                      ...newProject,
                      title: e.target.value,
                      slug: e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/(^-|-$)/g, ""),
                    })
                  }
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <input
                  type="text"
                  placeholder="Slug"
                  value={newProject.slug}
                  onChange={(e) => setNewProject({ ...newProject, slug: e.target.value })}
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5 font-mono text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Category"
                    value={newProject.category}
                    onChange={(e) =>
                      setNewProject({ ...newProject, category: e.target.value })
                    }
                    className="rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                  />
                  <input
                    type="text"
                    placeholder="Area (e.g. 1,650 sq.ft)"
                    value={newProject.areaSqft}
                    onChange={(e) =>
                      setNewProject({ ...newProject, areaSqft: e.target.value })
                    }
                    className="rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                  />
                </div>
                <textarea
                  rows={3}
                  placeholder="Project Summary"
                  value={newProject.summary}
                  onChange={(e) =>
                    setNewProject({ ...newProject, summary: e.target.value })
                  }
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />

                <div className="rounded-none border border-dashed border-[var(--stone)] bg-[var(--ivory)] p-3 text-xs">
                  <label className="flex cursor-pointer items-center gap-2 font-semibold text-[var(--brass-deep)]">
                    <Upload className="h-4 w-4" />
                    {uploading ? "Uploading..." : "Upload Cover Image or Walkthrough Video"}
                    <input
                      type="file"
                      accept="image/*,video/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        void handleUploadFile(f, (url, kind) => {
                          if (kind === "video") {
                            setNewProject((p) => ({ ...p, videoUrl: url }));
                          } else {
                            setNewProject((p) => ({ ...p, coverImage: url }));
                          }
                        });
                      }}
                    />
                  </label>
                  <p className="mt-1 truncate font-mono text-[11px] text-[var(--ink-muted)]">
                    Cover: {newProject.coverImage}
                  </p>
                  {newProject.videoUrl && (
                    <p className="truncate font-mono text-[11px] text-[var(--ink-muted)]">
                      Video: {newProject.videoUrl}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (!newProject.title) return;
                    void saveCms("project", newProject, "Project saved");
                    setNewProject({
                      ...newProject,
                      title: "",
                      slug: "",
                      summary: "",
                      videoUrl: "",
                    });
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-[var(--obsidian)] px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[var(--brass-deep)]"
                >
                  <Plus className="h-4 w-4" /> Publish Project
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {data.projects.map((p: Project) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-4 rounded-none border border-[var(--linen)] bg-white p-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={p.videoPoster || p.coverImage}
                      alt={p.title}
                      className="h-16 w-20 rounded-none object-cover"
                    />
                    <div>
                      <p className="font-display text-lg font-semibold">{p.title}</p>
                      <p className="text-xs text-[var(--ink-muted)]">
                        {p.category} · {p.location} · {p.areaSqft}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void deleteCms("project", p.id, "Project deleted")}
                    className="rounded-none p-2 text-red-600 hover:bg-red-50"
                    aria-label={`Delete ${p.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CATEGORIES */}
        {tab === "categories" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-none border border-[var(--linen)] bg-white p-6 lg:col-span-5">
              <h2 className="font-display text-2xl font-medium">Add Category</h2>
              <div className="mt-4 space-y-3 text-sm">
                <input
                  type="text"
                  placeholder="Category Name *"
                  value={newCategory.name}
                  onChange={(e) =>
                    setNewCategory({
                      ...newCategory,
                      name: e.target.value,
                      slug: e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/(^-|-$)/g, ""),
                    })
                  }
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <input
                  type="text"
                  placeholder="Tagline"
                  value={newCategory.tagline}
                  onChange={(e) =>
                    setNewCategory({ ...newCategory, tagline: e.target.value })
                  }
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <textarea
                  rows={3}
                  placeholder="Description"
                  value={newCategory.description}
                  onChange={(e) =>
                    setNewCategory({ ...newCategory, description: e.target.value })
                  }
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newCategory.name) return;
                    void saveCms("category", newCategory, "Category saved");
                    setNewCategory({
                      ...newCategory,
                      name: "",
                      slug: "",
                      tagline: "",
                      description: "",
                    });
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-[var(--obsidian)] px-5 py-3 text-xs font-semibold text-white uppercase"
                >
                  <Plus className="h-4 w-4" /> Save Category
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {data.categories.map((c: Category) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between rounded-none border border-[var(--linen)] bg-white p-4"
                >
                  <div>
                    <p className="font-display text-lg font-semibold">{c.name}</p>
                    <p className="text-xs text-[var(--ink-muted)]">{c.tagline}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void deleteCms("category", c.id, "Category removed")}
                    className="rounded-none p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SERVICES */}
        {tab === "services" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-none border border-[var(--linen)] bg-white p-6 lg:col-span-5">
              <h2 className="font-display text-2xl font-medium">Add Service</h2>
              <div className="mt-4 space-y-3 text-sm">
                <input
                  type="text"
                  placeholder="Service Title *"
                  value={newService.title}
                  onChange={(e) =>
                    setNewService({
                      ...newService,
                      title: e.target.value,
                      slug: e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/(^-|-$)/g, ""),
                    })
                  }
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <input
                  type="text"
                  placeholder="Timeline Estimate"
                  value={newService.timelineEstimate}
                  onChange={(e) =>
                    setNewService({ ...newService, timelineEstimate: e.target.value })
                  }
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <textarea
                  rows={3}
                  placeholder="Description"
                  value={newService.description}
                  onChange={(e) =>
                    setNewService({ ...newService, description: e.target.value })
                  }
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newService.title) return;
                    void saveCms("service", newService, "Service added");
                    setNewService({ ...newService, title: "", slug: "", description: "" });
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-[var(--obsidian)] px-5 py-3 text-xs font-semibold text-white uppercase"
                >
                  <Plus className="h-4 w-4" /> Save Service
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {data.services.map((s: Service) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-none border border-[var(--linen)] bg-white p-4"
                >
                  <div>
                    <p className="font-display text-lg font-semibold">{s.title}</p>
                    <p className="text-xs text-[var(--ink-muted)]">
                      {s.timelineEstimate} · {s.tagline}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void deleteCms("service", s.id, "Service deleted")}
                    className="rounded-none p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BLOG */}
        {tab === "blog" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-none border border-[var(--linen)] bg-white p-6 lg:col-span-5">
              <h2 className="font-display text-2xl font-medium">Publish Insight Article</h2>
              <div className="mt-4 space-y-3 text-sm">
                <input
                  type="text"
                  placeholder="Article Title *"
                  value={newBlog.title}
                  onChange={(e) =>
                    setNewBlog({
                      ...newBlog,
                      title: e.target.value,
                      slug: e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/(^-|-$)/g, ""),
                    })
                  }
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <input
                  type="text"
                  placeholder="Category"
                  value={newBlog.category}
                  onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value })}
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <input
                  type="text"
                  placeholder="Short Excerpt"
                  value={newBlog.excerpt}
                  onChange={(e) => setNewBlog({ ...newBlog, excerpt: e.target.value })}
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <textarea
                  rows={4}
                  placeholder="Article paragraphs (separate with blank lines)"
                  value={newBlog.contentText}
                  onChange={(e) =>
                    setNewBlog({ ...newBlog, contentText: e.target.value })
                  }
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newBlog.title) return;
                    void saveCms(
                      "blog",
                      {
                        title: newBlog.title,
                        slug: newBlog.slug,
                        category: newBlog.category,
                        excerpt: newBlog.excerpt,
                        coverImage: newBlog.coverImage,
                        content: newBlog.contentText
                          .split(/\n\s*\n/)
                          .map((p) => p.trim())
                          .filter(Boolean),
                      },
                      "Article published"
                    );
                    setNewBlog({ ...newBlog, title: "", slug: "", excerpt: "", contentText: "" });
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-[var(--obsidian)] px-5 py-3 text-xs font-semibold text-white uppercase"
                >
                  <Plus className="h-4 w-4" /> Publish Article
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {data.blogPosts.map((b: BlogPost) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between rounded-none border border-[var(--linen)] bg-white p-4"
                >
                  <div>
                    <p className="font-display text-lg font-semibold">{b.title}</p>
                    <p className="text-xs text-[var(--ink-muted)]">
                      {b.category} · {b.readTime}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void deleteCms("blog", b.id, "Article deleted")}
                    className="rounded-none p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQS */}
        {tab === "faqs" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-none border border-[var(--linen)] bg-white p-6 lg:col-span-5">
              <h2 className="font-display text-2xl font-medium">Add FAQ</h2>
              <div className="mt-4 space-y-3 text-sm">
                <input
                  type="text"
                  placeholder="Question *"
                  value={newFaq.question}
                  onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <input
                  type="text"
                  placeholder="Category"
                  value={newFaq.category}
                  onChange={(e) => setNewFaq({ ...newFaq, category: e.target.value })}
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <textarea
                  rows={4}
                  placeholder="Answer *"
                  value={newFaq.answer}
                  onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newFaq.question || !newFaq.answer) return;
                    void saveCms("faq", newFaq, "FAQ saved");
                    setNewFaq({ question: "", answer: "", category: "General" });
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-[var(--obsidian)] px-5 py-3 text-xs font-semibold text-white uppercase"
                >
                  <Plus className="h-4 w-4" /> Add FAQ
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {data.faqs.map((f: FAQItem) => (
                <div
                  key={f.id}
                  className="flex items-start justify-between gap-4 rounded-none border border-[var(--linen)] bg-white p-4"
                >
                  <div>
                    <span className="text-[11px] font-semibold text-[var(--brass-deep)] uppercase">
                      {f.category}
                    </span>
                    <p className="font-display text-lg font-semibold">{f.question}</p>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">{f.answer}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void deleteCms("faq", f.id, "FAQ removed")}
                    className="rounded-none p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HOMEPAGE CMS & SEO */}
        {tab === "cms" && (
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-none border border-[var(--linen)] bg-white p-6">
              <h2 className="font-display text-2xl font-medium">Homepage Content</h2>
              <div className="mt-4 space-y-3 text-sm">
                <label className="block text-xs font-semibold uppercase">Hero Headline</label>
                <input
                  type="text"
                  value={data.homepageContent.heroTitle}
                  onChange={(e) =>
                    setData({
                      ...data,
                      homepageContent: { ...data.homepageContent, heroTitle: e.target.value },
                    })
                  }
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <label className="block text-xs font-semibold uppercase">Hero Subtitle</label>
                <textarea
                  rows={3}
                  value={data.homepageContent.heroSubtitle}
                  onChange={(e) =>
                    setData({
                      ...data,
                      homepageContent: {
                        ...data.homepageContent,
                        heroSubtitle: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <label className="block text-xs font-semibold uppercase">Studio Phone</label>
                <input
                  type="text"
                  value={data.homepageContent.studioPhone}
                  onChange={(e) =>
                    setData({
                      ...data,
                      homepageContent: {
                        ...data.homepageContent,
                        studioPhone: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <button
                  type="button"
                  onClick={() =>
                    void saveCms("homepage", data.homepageContent, "Homepage content saved")
                  }
                  className="inline-flex items-center gap-2 rounded-none bg-[var(--obsidian)] px-6 py-3 text-xs font-semibold text-white uppercase"
                >
                  <Save className="h-4 w-4" /> Save Homepage Copy
                </button>
              </div>
            </div>

            <div className="rounded-none border border-[var(--linen)] bg-white p-6">
              <h2 className="font-display text-2xl font-medium">SEO Metadata</h2>
              <div className="mt-4 space-y-3 text-sm">
                <input
                  type="text"
                  placeholder="Route (e.g. / or /projects)"
                  value={seoDraft.route}
                  onChange={(e) => setSeoDraft({ ...seoDraft, route: e.target.value })}
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5 font-mono text-xs"
                />
                <input
                  type="text"
                  placeholder="Meta Title"
                  value={seoDraft.title}
                  onChange={(e) => setSeoDraft({ ...seoDraft, title: e.target.value })}
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <textarea
                  rows={3}
                  placeholder="Meta Description"
                  value={seoDraft.description}
                  onChange={(e) =>
                    setSeoDraft({ ...seoDraft, description: e.target.value })
                  }
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <input
                  type="text"
                  placeholder="Keywords"
                  value={seoDraft.keywords}
                  onChange={(e) => setSeoDraft({ ...seoDraft, keywords: e.target.value })}
                  className="w-full rounded-none border border-[var(--stone)] px-3.5 py-2.5"
                />
                <button
                  type="button"
                  onClick={() =>
                    void saveCms("seo", seoDraft, `SEO saved for ${seoDraft.route}`)
                  }
                  className="inline-flex items-center gap-2 rounded-none bg-[var(--obsidian)] px-6 py-3 text-xs font-semibold text-white uppercase"
                >
                  <Save className="h-4 w-4" /> Save SEO Metadata
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ESTIMATOR CONFIG */}
        {tab === "estimator" && (
          <div className="rounded-none border border-[var(--linen)] bg-white p-6">
            <h2 className="font-display text-2xl font-medium">
              Estimator Pricing Configuration
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {data.estimatorConfig.tiers.map((tier, idx) => (
                <div
                  key={tier.id}
                  className="space-y-3 rounded-none border border-[var(--stone)] bg-[var(--ivory)] p-5 text-sm"
                >
                  <h3 className="font-display text-xl font-semibold">{tier.name}</h3>
                  <div>
                    <label className="text-xs font-semibold uppercase">
                      Rate / sq.ft (₹)
                    </label>
                    <input
                      type="number"
                      value={tier.ratePerSqft}
                      onChange={(e) => {
                        const next = structuredClone(data.estimatorConfig);
                        next.tiers[idx].ratePerSqft = Number(e.target.value);
                        setData({ ...data, estimatorConfig: next });
                      }}
                      className="mt-1 w-full rounded-none border border-[var(--stone)] bg-white px-3 py-2 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase">
                      Kitchen Base (₹)
                    </label>
                    <input
                      type="number"
                      value={tier.kitchenBase}
                      onChange={(e) => {
                        const next = structuredClone(data.estimatorConfig);
                        next.tiers[idx].kitchenBase = Number(e.target.value);
                        setData({ ...data, estimatorConfig: next });
                      }}
                      className="mt-1 w-full rounded-none border border-[var(--stone)] bg-white px-3 py-2 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase">
                      Wardrobe / Unit (₹)
                    </label>
                    <input
                      type="number"
                      value={tier.wardrobePerUnit}
                      onChange={(e) => {
                        const next = structuredClone(data.estimatorConfig);
                        next.tiers[idx].wardrobePerUnit = Number(e.target.value);
                        setData({ ...data, estimatorConfig: next });
                      }}
                      className="mt-1 w-full rounded-none border border-[var(--stone)] bg-white px-3 py-2 font-mono"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                void saveCms("estimator", data.estimatorConfig, "Estimator rates updated")
              }
              className="mt-6 inline-flex items-center gap-2 rounded-none bg-[var(--obsidian)] px-7 py-3 text-xs font-semibold text-white uppercase hover:bg-[var(--brass-deep)]"
            >
              <Save className="h-4 w-4" /> Save Estimator Rates
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
