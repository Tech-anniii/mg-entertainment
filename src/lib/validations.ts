import { z } from 'zod';

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  phone: z
    .string()
    .trim()
    .min(8, 'Please enter a valid phone number')
    .max(20),
  email: z.string().trim().email('Enter a valid email').or(z.literal('')).default(''),
  service_interest: z.string().trim().max(120).default(''),
  event_date: z.string().trim().optional().nullable(),
  message: z.string().trim().min(10, 'Please share a brief message about your event').max(2000),
});

export const siteSettingsSchema = z.object({
  company_name: z.string().trim().min(2).max(120),
  tagline: z.string().trim().max(180).default(''),
  phone: z.string().trim().min(6).max(30),
  whatsapp: z.string().trim().max(25).default(''),
  email: z.string().trim().email().or(z.literal('')).default(''),
  address: z.string().trim().min(5).max(400),
  business_hours: z.string().trim().max(150).default(''),
  map_embed_url: z.string().trim().url().or(z.literal('')).default(''),
  logo_url: z.string().trim().default(''),
  social_links: z.object({
    instagram: z.string().trim().default(''),
    facebook: z.string().trim().default(''),
    youtube: z.string().trim().default(''),
  }),
  footer_text: z.string().trim().max(300).default(''),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(140),
  short_description: z.string().trim().max(300).default(''),
  description: z.string().trim().max(4000).default(''),
  featured_image_url: z.string().trim().default(''),
  gallery_images: z.array(z.string()).default([]),
  display_order: z.coerce.number().int().min(0).default(0),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(true),
});

export const portfolioSchema = z.object({
  title: z.string().trim().min(2).max(140),
  slug: z.string().trim().min(2).max(160),
  category: z.string().trim().min(2).max(60),
  description: z.string().trim().max(1500).default(''),
  media_type: z.enum(['image', 'video']).default('image'),
  image_url: z.string().trim().default(''),
  video_url: z.string().trim().default(''),
  thumbnail_url: z.string().trim().default(''),
  event_date: z.string().trim().nullable().optional(),
  display_order: z.coerce.number().int().min(0).default(0),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(true),
});

export const testimonialSchema = z.object({
  client_name: z.string().trim().min(2).max(100),
  role_or_event: z.string().trim().max(120).default(''),
  quote: z.string().trim().min(10).max(800),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  display_order: z.coerce.number().int().min(0).default(0),
  is_published: z.boolean().default(false),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;
