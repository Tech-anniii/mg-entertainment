export type EnquiryStatus = 'new' | 'contacted' | 'completed' | 'cancelled';

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  youtube?: string;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
}

export interface SiteSettings {
  id: string;
  company_name: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  business_hours: string;
  map_embed_url: string;
  logo_url: string;
  social_links: SocialLinks;
  footer_text: string;
  created_at?: string;
  updated_at?: string;
}

export interface HomepageContent {
  id: string;
  hero_eyebrow: string;
  hero_heading: string;
  hero_subheading: string;
  hero_media_type: 'image' | 'video';
  hero_media_url: string;
  hero_poster_url: string;
  primary_cta_text: string;
  primary_cta_link: string;
  secondary_cta_text: string;
  secondary_cta_link: string;
  about_heading: string;
  about_intro: string;
  why_choose_us: WhyChooseUsItem[];
  created_at?: string;
  updated_at?: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  description: string;
  featured_image_url: string;
  gallery_images: string[];
  display_order: number;
  is_featured: boolean;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  media_type: 'image' | 'video';
  image_url: string;
  video_url: string;
  thumbnail_url: string;
  event_date: string | null;
  display_order: number;
  is_featured: boolean;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  service_interest: string;
  event_date: string | null;
  message: string;
  status: EnquiryStatus;
  internal_notes: string;
  created_at: string;
  updated_at?: string;
}

export interface Testimonial {
  id: string;
  client_name: string;
  role_or_event: string;
  quote: string;
  rating: number;
  display_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}
