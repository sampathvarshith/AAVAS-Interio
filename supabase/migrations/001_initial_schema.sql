-- AAVASA INTERIO — Complete Supabase PostgreSQL Schema
-- Run this migration in Supabase SQL Editor or via `supabase db push`.

create extension if not exists "pgcrypto";

-- 1. Design & Project Categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text not null default '',
  description text not null default '',
  cover_image text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Projects (Executed Interiors + 3D Visualizations)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text not null default '',
  category text not null,
  location text not null default 'Visakhapatnam',
  area_sqft text not null default '',
  timeline text not null default '',
  scope text not null default 'Turnkey Interior Execution',
  summary text not null default '',
  materials text[] not null default '{}',
  highlights text[] not null default '{}',
  cover_image text not null default '',
  video_url text,
  video_poster text,
  is_3d_visualization boolean not null default false,
  gallery_images text[] not null default '{}',
  featured boolean not null default false,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  short_title text not null default '',
  tagline text not null default '',
  description text not null default '',
  deliverables text[] not null default '{}',
  materials text[] not null default '{}',
  timeline_estimate text not null default '',
  starting_note text not null default '',
  cover_image text not null default '',
  featured boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Design Gallery Items
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category_slug text not null,
  room_type text not null default '',
  material_note text not null default '',
  image_url text not null,
  video_url text,
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 5. Blog / Insights
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text not null default '',
  content text[] not null default '{}',
  category text not null default 'Architecture & Materials',
  author text not null default 'AAVASA Design Studio',
  read_time text not null default '5 min read',
  cover_image text not null default '',
  published boolean not null default true,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- 6. FAQs
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  category text not null default 'General',
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 7. Enquiries (Consultation, Estimator, Contact)
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null default '',
  city text not null default 'Visakhapatnam',
  property_type text not null default '',
  service_interest text not null default '',
  budget_range text not null default '',
  estimated_min numeric,
  estimated_max numeric,
  estimator_payload jsonb,
  message text not null default '',
  source text not null default 'consultation',
  status text not null default 'new',
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. Singleton Site Content & Estimator Config & SEO Metadata
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- 9. Media Assets Library
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  filename text not null,
  url text not null,
  mime_type text not null,
  media_kind text not null default 'image',
  size_bytes bigint not null default 0,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.categories enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.gallery_items enable row level security;
alter table public.blog_posts enable row level security;
alter table public.faqs enable row level security;
alter table public.enquiries enable row level security;
alter table public.site_settings enable row level security;
alter table public.media_assets enable row level security;

-- Public read policies for published/public content
create policy "Public read categories" on public.categories for select using (true);
create policy "Public read published projects" on public.projects for select using (published = true);
create policy "Public read services" on public.services for select using (true);
create policy "Public read gallery" on public.gallery_items for select using (true);
create policy "Public read published posts" on public.blog_posts for select using (published = true);
create policy "Public read published faqs" on public.faqs for select using (published = true);
create policy "Public read site settings" on public.site_settings for select using (true);

-- Public insert policy for enquiries (contact / consultation / estimator)
create policy "Public insert enquiries" on public.enquiries for insert with check (true);
