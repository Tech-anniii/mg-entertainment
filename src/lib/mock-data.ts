import type {
  HomepageContent,
  PortfolioItem,
  Service,
  SiteSettings,
  Testimonial,
} from '@/types/database';

/**
 * Fallback data used ONLY when Supabase environment variables are not configured yet.
 * Business address, phone, and founding year are verified from the client.
 * Media fields are intentionally blank so placeholders render clearly until real client uploads are added via /admin.
 */

export const MOCK_SITE_SETTINGS: SiteSettings = {
  id: 'default-settings',
  company_name: 'MG Entertainment',
  tagline: 'Stage, Visuals & Live Event Production',
  phone: '098452 07421',
  whatsapp: '919845207421',
  email: '',
  address:
    '1134, 3rd Main Road, 2nd Cross Rd, near Karnataka Bank ATM, Vijayanagar, Bengaluru, Karnataka 560040',
  business_hours: 'Mon – Sun: 8:00 AM – 10:00 PM',
  map_embed_url: '',
  logo_url: '',
  social_links: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
  footer_text: '© MG Entertainment · Vijayanagar, Bengaluru. All rights reserved.',
};

export const MOCK_HOMEPAGE_CONTENT: HomepageContent = {
  id: 'default-homepage',
  hero_eyebrow: 'Vijayanagar, Bengaluru · Est. 1985',
  hero_heading: 'We engineer stages that command every eye.',
  hero_subheading:
    'LED walls, concert sound systems, projection mapping, and multi-camera live streaming crafted for unforgettable events across Bengaluru and Karnataka.',
  hero_media_type: 'image',
  hero_media_url: '',
  hero_poster_url: '',
  primary_cta_text: 'Request a Quote',
  primary_cta_link: '/contact',
  secondary_cta_text: 'Explore Portfolio',
  secondary_cta_link: '/portfolio',
  about_heading: 'Four decades of live production reliability.',
  about_intro:
    'Established in 1985 in Vijayanagar, Bengaluru, MG Entertainment brings dependable LED display systems, crisp sound reinforcement, dynamic visual jockeying, and broadcast-grade live streaming together under one roof.',
  why_choose_us: [
    {
      title: 'Est. 1985 Heritage',
      description:
        'Over four decades of hands-on experience delivering live events, concerts, and stage setups across Bengaluru.',
    },
    {
      title: 'One-Crew AV & Visuals',
      description:
        'LED walls, sound systems, projection mapping, and live streaming coordinated seamlessly by a single production team.',
    },
    {
      title: 'Broadcast-Grade Reliability',
      description:
        'Tested rigs, dedicated on-site engineers, and backup workflows so your show stays sharp from soundcheck to curtain call.',
    },
    {
      title: 'Direct Local Support',
      description:
        'Operating out of Vijayanagar with direct phone and WhatsApp response for rapid quotes and venue walkthroughs.',
    },
  ],
};

export const MOCK_SERVICES: Service[] = [
  {
    id: 'svc-led-walls',
    title: 'LED Walls & Visual Displays',
    slug: 'led-walls-visual-displays',
    short_description:
      'High-brightness indoor & outdoor LED walls, modular LED cubes, and stage display boards sized for any venue.',
    description:
      'From keynote backdrops to towering concert screens, we supply, rig, and calibrate crisp LED video walls, outdoor LED screens, and LED cubes with dedicated processor operators on site throughout your event.',
    featured_image_url: '',
    gallery_images: [],
    display_order: 1,
    is_featured: true,
    is_published: true,
  },
  {
    id: 'svc-live-streaming',
    title: 'Live Streaming & Broadcast',
    slug: 'live-streaming-broadcast',
    short_description:
      'Multi-camera event live streaming, online video delivery, and live broadcast switching.',
    description:
      'Extend your event beyond the venue walls with reliable multi-camera switching, clean audio feeds, lower-thirds graphics, and redundant online streaming delivery to YouTube, Zoom, or private corporate portals.',
    featured_image_url: '',
    gallery_images: [],
    display_order: 2,
    is_featured: true,
    is_published: true,
  },
  {
    id: 'svc-sound-systems',
    title: 'Sound & PA Systems',
    slug: 'sound-pa-systems',
    short_description:
      'Concert-grade sound reinforcement, wireless mics, mixers, and PA system rentals.',
    description:
      'Engineered acoustics for indoor halls, open-air grounds, corporate conferences, and live concerts. Every sound rental includes professional tuning, microphones, monitors, and experienced audio engineers.',
    featured_image_url: '',
    gallery_images: [],
    display_order: 3,
    is_featured: true,
    is_published: true,
  },
  {
    id: 'svc-vj-mapping',
    title: 'Visual Jockey & Projection Mapping',
    slug: 'vj-projection-mapping',
    short_description:
      'Dynamic live visuals, projection mapping, and multimedia performance support.',
    description:
      'Transform bare stages and architectural facades into living canvases with synchronized VJ loops, concert visuals management, and precision-aligned projection mapping.',
    featured_image_url: '',
    gallery_images: [],
    display_order: 4,
    is_featured: true,
    is_published: true,
  },
  {
    id: 'svc-event-production',
    title: 'Event Production & Equipment',
    slug: 'event-production-equipment',
    short_description:
      'Video conference systems, projector screens, and stage support equipment rentals.',
    description:
      'Complete technical support for corporate meetings, exhibitions, and private celebrations—including video conferencing hardware, projection screens, and stage accessories such as confetti machines.',
    featured_image_url: '',
    gallery_images: [],
    display_order: 5,
    is_featured: false,
    is_published: true,
  },
];

export const MOCK_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'pf-1',
    title: '[Placeholder] Concert LED Backdrop Setup',
    slug: 'placeholder-concert-led-backdrop',
    category: 'LED Walls',
    description:
      'Replace with an authentic MG Entertainment LED wall installation photo via /admin → Portfolio.',
    media_type: 'image',
    image_url: '',
    video_url: '',
    thumbnail_url: '',
    event_date: null,
    display_order: 1,
    is_featured: true,
    is_published: true,
  },
  {
    id: 'pf-2',
    title: '[Placeholder] Corporate Summit Live Stream',
    slug: 'placeholder-corporate-live-stream',
    category: 'Live Streaming',
    description:
      'Replace with a multi-camera broadcast setup or YouTube highlight link via /admin → Portfolio.',
    media_type: 'image',
    image_url: '',
    video_url: '',
    thumbnail_url: '',
    event_date: null,
    display_order: 2,
    is_featured: true,
    is_published: true,
  },
  {
    id: 'pf-3',
    title: '[Placeholder] Stage Audio & Line Array Rig',
    slug: 'placeholder-stage-audio-rig',
    category: 'Sound & PA',
    description:
      'Replace with an actual sound engineering and stage rig photograph via /admin → Portfolio.',
    media_type: 'image',
    image_url: '',
    video_url: '',
    thumbnail_url: '',
    event_date: null,
    display_order: 3,
    is_featured: true,
    is_published: true,
  },
  {
    id: 'pf-4',
    title: '[Placeholder] Projection Mapping & VJ Show',
    slug: 'placeholder-vj-projection-mapping',
    category: 'VJ & Visuals',
    description:
      'Replace with a live projection mapping photo or embedded reel via /admin → Portfolio.',
    media_type: 'image',
    image_url: '',
    video_url: '',
    thumbnail_url: '',
    event_date: null,
    display_order: 4,
    is_featured: true,
    is_published: true,
  },
];

// Empty by default in production feel — only rendered on Home when client publishes real approved quotes.
export const MOCK_TESTIMONIALS: Testimonial[] = [];
