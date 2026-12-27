# AAVASA Interio — Architectural Interior Design & Turnkey Execution

Full-stack web application and Studio CMS for **AAVASA Interio**, an architectural interior design and turnkey execution studio based in Visakhapatnam, Andhra Pradesh.

## Features

- **Editorial Brand Experience**: Derived from the AAVASA Interio mark—pairing warm alabaster (`#F8F6F1`), honed limestone (`#EFECE5`), deep graphite (`#181715`), charcoal umber (`#171614`), and patinated antique bronze (`#8B6D3B`) with `Cormorant Garamond` and `DM Sans` typography.
- **3D Visualization & Site Walkthroughs**: Full-bleed 3D living visualization hero, four categorised project walkthrough videos with custom playback controls, and a full-screen image/video lightbox.
- **Complete Public Routes**:
  - `/` — Editorial Homepage
  - `/design-gallery` & `/design-gallery/[category]` — Room-by-room archive with lightbox viewer
  - `/services` & `/services/[slug]` — Turnkey capabilities & specifications
  - `/modular-kitchens` & `/wardrobes` — Dedicated specialty pages
  - `/projects` & `/projects/[slug]` — Portfolio case studies & walkthrough films
  - `/how-it-works` — 5-stage execution methodology
  - `/cost-estimator` — Interactive INR budget calculator with lead capture
  - `/contact` — Consultation booking form & WhatsApp integration
  - `/about`, `/blog`, `/blog/[slug]`, `/faq`, `/privacy-policy`, `/terms-and-conditions`
- **Backend & Studio Admin CMS (`/admin`)**:
  - HMAC-SHA256 signed HTTP-only cookie authentication (`/admin/login`)
  - Enquiries tracking, status updates, studio notes, and CSV export (`/api/admin/enquiries?format=csv`)
  - Full CRUD for Projects, Categories, Services, Blog Posts, FAQs, Homepage Copy, Estimator Rates, and SEO Metadata
  - Direct image & video uploads (`/api/admin/upload`)
  - Persistent local JSON database (`data/aavasa-db.json`, auto-seeded on boot) with ready-to-connect Supabase PostgreSQL schema (`supabase/migrations/001_initial_schema.sql`).

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling**: Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Animations**: GSAP + ScrollTrigger, Framer Motion
- **Icons**: Lucide React
- **Database**: Local persistent JSON store + optional Supabase (`@supabase/supabase-js`)

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and set your credentials:
   ```env
   ADMIN_EMAIL=admin@aavasainterio.com
   ADMIN_PASSWORD=your-strong-password
   SESSION_SECRET=your-32-char-random-secret

   # Optional: Supabase PostgreSQL sync
   NEXT_PUBLIC_SUPABASE_URL=
   SUPABASE_SERVICE_ROLE_KEY=

   # Optional: Studio WhatsApp & Site URL
   NEXT_PUBLIC_WHATSAPP_NUMBER=919848000000
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

3. **Run in development**:
   ```bash
   npm run dev
   ```

4. **Build & run in production**:
   ```bash
   npm run build
   npm run start
   ```

## Admin Access

- URL: `/admin/login`
- Default development credentials (used only if `ADMIN_EMAIL` / `ADMIN_PASSWORD` are unset):
  - **Email**: `admin@aavasainterio.com`
  - **Password**: `AavasaAdmin@2026`

## Supabase Setup (Optional)

Run `supabase/migrations/001_initial_schema.sql` in your Supabase SQL Editor and populate `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`.
