-- =====================================================================
-- MG Entertainment — Initial Supabase Schema & RLS Migration
-- Run this script in your Supabase Dashboard → SQL Editor
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- 1. Helper Trigger: updated_at
-- ---------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- 2. Admin Authorization Table & Security Definer Helper
-- ---------------------------------------------------------------------
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  email text not null unique,
  role text not null default 'admin' check (role in ('admin')),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

create policy "Admins can view own admin record"
  on public.admin_users for select
  using (auth.uid() = user_id);

-- ---------------------------------------------------------------------
-- 3. Site Settings (single row managed via CMS)
-- ---------------------------------------------------------------------
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  company_name text not null default 'MG Entertainment',
  tagline text not null default 'Stage, Visuals & Live Event Production',
  phone text not null default '098452 07421',
  whatsapp text not null default '919845207421',
  email text not null default '',
  address text not null default '1134, 3rd Main Road, 2nd Cross Rd, near Karnataka Bank ATM, Vijayanagar, Bengaluru, Karnataka 560040',
  business_hours text not null default 'Mon – Sun: 8:00 AM – 10:00 PM',
  map_embed_url text not null default '',
  logo_url text not null default '',
  social_links jsonb not null default '{"instagram":"","facebook":"","youtube":""}'::jsonb,
  footer_text text not null default '© MG Entertainment, Vijayanagar, Bengaluru. All rights reserved.',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.handle_updated_at();

create policy "Public can read site settings"
  on public.site_settings for select
  using (true);

create policy "Admins can manage site settings"
  on public.site_settings for all
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------
-- 4. Homepage Content (single row managed via CMS)
-- ---------------------------------------------------------------------
create table if not exists public.homepage_content (
  id uuid primary key default gen_random_uuid(),
  hero_eyebrow text not null default 'Vijayanagar, Bengaluru · Est. 1985',
  hero_heading text not null default 'We engineer stages that command every eye.',
  hero_subheading text not null default 'LED walls, concert sound systems, projection mapping, and multi-camera live streaming crafted for memorable events across Bengaluru and Karnataka.',
  hero_media_type text not null default 'image' check (hero_media_type in ('image', 'video')),
  hero_media_url text not null default '',
  hero_poster_url text not null default '',
  primary_cta_text text not null default 'Request a Quote',
  primary_cta_link text not null default '/contact',
  secondary_cta_text text not null default 'Explore Portfolio',
  secondary_cta_link text not null default '/portfolio',
  about_heading text not null default 'Four decades of live production reliability.',
  about_intro text not null default 'Founded in 1985 in Vijayanagar, Bengaluru, MG Entertainment delivers dependable LED display systems, crisp sound reinforcement, dynamic visual jockeying, and broadcast-grade live streaming for corporate gatherings, concerts, and celebrations.',
  why_choose_us jsonb not null default '[
    {"title":"Est. 1985 Experience","description":"Over four decades supporting live events, concerts, and stage productions across Bengaluru."},
    {"title":"End-to-End AV & Visuals","description":"LED walls, sound systems, projection mapping, and live streaming coordinated by one crew."},
    {"title":"Broadcast-Grade Reliability","description":"Tested rigs, on-site technicians, and backup planning so your event runs without interruption."},
    {"title":"Responsive Local Support","description":"Based right in Vijayanagar with direct phone and WhatsApp coordination for quick turnaround."}
  ]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.homepage_content enable row level security;

create trigger trg_homepage_content_updated_at
  before update on public.homepage_content
  for each row execute function public.handle_updated_at();

create policy "Public can read homepage content"
  on public.homepage_content for select
  using (true);

create policy "Admins can manage homepage content"
  on public.homepage_content for all
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------
-- 5. Services
-- ---------------------------------------------------------------------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  short_description text not null default '',
  description text not null default '',
  featured_image_url text not null default '',
  gallery_images jsonb not null default '[]'::jsonb,
  display_order integer not null default 0,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_services_published_order
  on public.services (is_published, display_order);

alter table public.services enable row level security;

create trigger trg_services_updated_at
  before update on public.services
  for each row execute function public.handle_updated_at();

create policy "Public can read published services"
  on public.services for select
  using (is_published = true or public.is_admin());

create policy "Admins can manage services"
  on public.services for all
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------
-- 6. Portfolio / Gallery
-- ---------------------------------------------------------------------
create table if not exists public.portfolio (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null default 'LED Walls',
  description text not null default '',
  media_type text not null default 'image' check (media_type in ('image', 'video')),
  image_url text not null default '',
  video_url text not null default '',
  thumbnail_url text not null default '',
  event_date date,
  display_order integer not null default 0,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_portfolio_published_order
  on public.portfolio (is_published, display_order, created_at desc);

alter table public.portfolio enable row level security;

create trigger trg_portfolio_updated_at
  before update on public.portfolio
  for each row execute function public.handle_updated_at();

create policy "Public can read published portfolio items"
  on public.portfolio for select
  using (is_published = true or public.is_admin());

create policy "Admins can manage portfolio items"
  on public.portfolio for all
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------
-- 7. Enquiries (Public INSERT only; Admin SELECT/UPDATE/DELETE)
-- ---------------------------------------------------------------------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null default '',
  service_interest text not null default '',
  event_date date,
  message text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'completed', 'cancelled')),
  internal_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_enquiries_status_created
  on public.enquiries (status, created_at desc);

alter table public.enquiries enable row level security;

create trigger trg_enquiries_updated_at
  before update on public.enquiries
  for each row execute function public.handle_updated_at();

create policy "Anyone can submit an enquiry"
  on public.enquiries for insert
  with check (true);

create policy "Admins can manage enquiries"
  on public.enquiries for select
  using (public.is_admin());

create policy "Admins can update enquiries"
  on public.enquiries for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete enquiries"
  on public.enquiries for delete
  using (public.is_admin());

-- ---------------------------------------------------------------------
-- 8. Testimonials (optional client-approved quotes)
-- ---------------------------------------------------------------------
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  role_or_event text not null default '',
  quote text not null,
  rating integer not null default 5 check (rating >= 1 and rating <= 5),
  display_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.testimonials enable row level security;

create trigger trg_testimonials_updated_at
  before update on public.testimonials
  for each row execute function public.handle_updated_at();

create policy "Public can read published testimonials"
  on public.testimonials for select
  using (is_published = true or public.is_admin());

create policy "Admins can manage testimonials"
  on public.testimonials for all
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------
-- 9. Seed Initial Singletons (Verified MG Entertainment Details)
-- ---------------------------------------------------------------------
insert into public.site_settings (company_name, phone, whatsapp, address, business_hours)
select
  'MG Entertainment',
  '098452 07421',
  '919845207421',
  '1134, 3rd Main Road, 2nd Cross Rd, near Karnataka Bank ATM, Vijayanagar, Bengaluru, Karnataka 560040',
  'Mon – Sun: 8:00 AM – 10:00 PM'
where not exists (select 1 from public.site_settings);

insert into public.homepage_content (hero_eyebrow)
select 'Vijayanagar, Bengaluru · Est. 1985'
where not exists (select 1 from public.homepage_content);

-- Seed core confirmed service categories (replace descriptions/images in /admin)
insert into public.services (title, slug, short_description, description, display_order, is_featured, is_published)
values
  ('LED Walls & Visual Displays', 'led-walls-visual-displays', 'Indoor & outdoor LED walls, display boards, and LED cubes tailored to any stage scale.', 'High-brightness indoor and outdoor LED video walls, modular LED cubes, and stage display boards designed for conferences, concerts, weddings, and brand activations.', 1, true, true),
  ('Live Streaming & Broadcast', 'live-streaming-broadcast', 'Multi-camera event live streaming, online video delivery, and live broadcast production.', 'End-to-end streaming video production and live broadcast solutions connecting remote audiences to your event with reliable encoding and clean switching.', 2, true, true),
  ('Sound & PA Systems', 'sound-pa-systems', 'Concert-grade sound reinforcement, audio systems, and public address rentals.', 'Clear, balanced sound systems and PA rigs sized for intimate gatherings, corporate halls, outdoor festivals, and high-energy live performances.', 3, true, true),
  ('Visual Jockey & Projection Mapping', 'vj-projection-mapping', 'Dynamic live visuals, projection mapping, and multimedia performance support.', 'Custom stage visuals, real-time VJ direction, concert visuals management, and projection mapping engineered to elevate live performances.', 4, true, true),
  ('Event Production & Equipment', 'event-production-equipment', 'Conference systems, projector screens, and stage support equipment rentals.', 'Dependable event production support including video conference systems, projector screens, and special-effect stage accessories.', 5, false, true)
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------
-- 10. Supabase Storage Bucket: "media"
-- Public read for website images; Admin-only upload/update/delete
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  5242880, -- 5 MB hard cap (browser optimizer targets < 250 KB WebP)
  array['image/webp', 'image/jpeg', 'image/png', 'video/mp4']
)
on conflict (id) do nothing;

create policy "Public read access for media bucket"
  on storage.objects for select
  using (bucket_id = 'media');

create policy "Admins can upload media"
  on storage.objects for insert
  with check (bucket_id = 'media' and public.is_admin());

create policy "Admins can update media"
  on storage.objects for update
  using (bucket_id = 'media' and public.is_admin());

create policy "Admins can delete media"
  on storage.objects for delete
  using (bucket_id = 'media' and public.is_admin());

-- ---------------------------------------------------------------------
-- AFTER CREATING YOUR FIRST AUTH USER IN SUPABASE AUTHENTICATION:
-- Run this with their real UUID & email to grant /admin access:
--
-- insert into public.admin_users (user_id, email, role)
-- values ('<AUTH_USER_UUID>', '<ADMIN_EMAIL>', 'admin');
-- ---------------------------------------------------------------------
