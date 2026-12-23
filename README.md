# MG Entertainment — Dynamic Business Website & Client CMS

Production-ready **Next.js (App Router)** + **TypeScript** + **Tailwind CSS** + **Supabase** website with a lightweight `/admin` CMS dashboard for **MG Entertainment** (Vijayanagar, Bengaluru · Est. 1985).

## Brand Palette
- **Obsidian Stage Black** (`#09090B` / `#101014`)
- **Warm Titanium** (`#EAE8E3`)
- **Stage Vermilion** (`#E5383B`)

## Quick Start (Local)
```bash
npm install
cp .env.example .env.local
npm run dev
```

The public site runs immediately with verified MG Entertainment contact details and clearly labeled placeholder media even before Supabase is connected.

## Connecting Supabase (Live CMS & Database)
1. Create a new project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run `supabase/migrations/001_initial_schema.sql`.
   - Creates `admin_users`, `site_settings`, `homepage_content`, `services`, `portfolio`, `enquiries`, `testimonials`.
   - Enables **Row Level Security (RLS)** on every table with `is_admin()`.
   - Creates the public-read/admin-write `media` Storage bucket (5 MB hard cap).
   - Seeds your verified Vijayanagar address, phone (`098452 07421`), and core service categories.
3. In **Authentication → Users**, create your client's admin user (email + password).
4. Grant `/admin` authorization in **SQL Editor**:
   ```sql
   insert into public.admin_users (user_id, email, role)
   values ('<AUTH_USER_UUID>', '<ADMIN_EMAIL>', 'admin');
   ```
5. Fill `.env.local` with your project credentials:
   ```env
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
6. Restart `npm run dev` and sign in at `/admin/login`.

## Egress Optimization (FotoIndia Lessons)
- **Browser-side WebP conversion** (`src/lib/image-optimizer.ts`): Automatically resizes oversized uploads (`1600px` max, `1920px` hero, `600px` logo) and converts to WebP (`quality: 0.80`) *before* uploading to Supabase Storage.
- **Immutable cache headers**: Uploaded assets set `cacheControl: '31536000'` with unique filenames.
- **Lazy-loaded paginated gallery**: Initial load shows 6 portfolio items with `loading="lazy"` and a **Load More** button.
- **YouTube video embeds**: Portfolio reels embed via YouTube instead of hosting heavy MP4 files in Supabase Storage.

## Vercel Deployment
1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Add `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Project Settings → Environment Variables.
4. Deploy. Never add a `SUPABASE_SERVICE_ROLE_KEY` with a `NEXT_PUBLIC_` prefix.

## Verified Client Details (Update Anytime in `/admin/settings`)
- **Company**: MG Entertainment
- **Address**: 1134, 3rd Main Road, 2nd Cross Rd, near Karnataka Bank ATM, Vijayanagar, Bengaluru, Karnataka 560040
- **Phone**: 098452 07421
- **Established**: 1985
