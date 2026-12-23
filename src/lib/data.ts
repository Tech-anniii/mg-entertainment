import { createServerSupabaseClient } from '@/lib/supabase/server';
import {
  MOCK_HOMEPAGE_CONTENT,
  MOCK_PORTFOLIO,
  MOCK_SERVICES,
  MOCK_SITE_SETTINGS,
  MOCK_TESTIMONIALS,
} from '@/lib/mock-data';
import type {
  HomepageContent,
  PortfolioItem,
  Service,
  SiteSettings,
  Testimonial,
} from '@/types/database';

/**
 * Server-side data fetchers for public pages.
 * Automatically fall back to clean verified/placeholder data when Supabase is not configured yet.
 */

export async function getSiteSettings(): Promise<SiteSettings> {
  const supabase = createServerSupabaseClient();
  if (!supabase) return MOCK_SITE_SETTINGS;

  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .limit(1)
    .maybeSingle();

  if (error || !data) return MOCK_SITE_SETTINGS;
  return data as SiteSettings;
}

export async function getHomepageContent(): Promise<HomepageContent> {
  const supabase = createServerSupabaseClient();
  if (!supabase) return MOCK_HOMEPAGE_CONTENT;

  const { data, error } = await supabase
    .from('homepage_content')
    .select('*')
    .limit(1)
    .maybeSingle();

  if (error || !data) return MOCK_HOMEPAGE_CONTENT;
  return data as HomepageContent;
}

export async function getPublishedServices(): Promise<Service[]> {
  const supabase = createServerSupabaseClient();
  if (!supabase) return MOCK_SERVICES;

  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: true });

  if (error || !data) return MOCK_SERVICES;
  return data as Service[];
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return MOCK_SERVICES.find((s) => s.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle();

  if (error || !data) return null;
  return data as Service;
}

export async function getPublishedPortfolio(): Promise<PortfolioItem[]> {
  const supabase = createServerSupabaseClient();
  if (!supabase) return MOCK_PORTFOLIO;

  const { data, error } = await supabase
    .from('portfolio')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error || !data) return MOCK_PORTFOLIO;
  return data as PortfolioItem[];
}

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  const supabase = createServerSupabaseClient();
  if (!supabase) return MOCK_TESTIMONIALS;

  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true });

  if (error || !data) return MOCK_TESTIMONIALS;
  return data as Testimonial[];
}
