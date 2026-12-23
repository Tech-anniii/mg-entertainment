import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MonitorPlay, Radio, Volume2, Sparkles, SlidersHorizontal, Star, MessageCircle } from 'lucide-react';
import {
  getHomepageContent,
  getPublishedPortfolio,
  getPublishedServices,
  getPublishedTestimonials,
  getSiteSettings,
} from '@/lib/data';
import { SectionReveal } from '@/components/public/SectionReveal';
import { PortfolioGallery } from '@/components/public/PortfolioGallery';
import { formatWhatsAppUrl } from '@/lib/utils';

export const revalidate = 60;

const SERVICE_ICONS = [MonitorPlay, Radio, Volume2, Sparkles, SlidersHorizontal];

export default async function HomePage() {
  const [settings, homepage, services, portfolio, testimonials] = await Promise.all([
    getSiteSettings(),
    getHomepageContent(),
    getPublishedServices(),
    getPublishedPortfolio(),
    getPublishedTestimonials(),
  ]);

  const featuredServices = services.filter((s) => s.is_featured).slice(0, 4);
  const displayServices = featuredServices.length > 0 ? featuredServices : services.slice(0, 4);
  const featuredPortfolio = portfolio.filter((p) => p.is_featured).slice(0, 6);
  const displayPortfolio = featuredPortfolio.length > 0 ? featuredPortfolio : portfolio.slice(0, 6);
  const whatsappUrl = formatWhatsAppUrl(
    settings.whatsapp || settings.phone,
    `Hi ${settings.company_name}, I'd like to discuss event production requirements.`
  );

  return (
    <>
      {/* 1. Cinematic Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-obsidian-950 pt-24">
        {/* Background Media or Pure-CSS Stage Lighting */}
        {homepage.hero_media_url && homepage.hero_media_type === 'image' ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={homepage.hero_media_url}
            alt={homepage.hero_heading}
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
        ) : homepage.hero_media_url && homepage.hero_media_type === 'video' ? (
          <>
            {homepage.hero_poster_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={homepage.hero_poster_url}
                alt={homepage.hero_heading}
                className="absolute inset-0 h-full w-full object-cover opacity-45 md:hidden"
              />
            )}
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={homepage.hero_poster_url || undefined}
              className="hidden h-full w-full object-cover opacity-40 md:absolute md:inset-0 md:block"
            >
              <source src={homepage.hero_media_url} type="video/mp4" />
            </video>
          </>
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-stage-radial"
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-stage-grid bg-grid opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-obsidian-950/50 to-transparent"
        />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-vermilion/40 bg-vermilion-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-titanium-50">
              <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
              {homepage.hero_eyebrow}
            </span>

            <h1 className="mt-7 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-titanium-50 sm:text-6xl lg:text-7xl">
              {homepage.hero_heading}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-titanium-300 sm:text-lg">
              {homepage.hero_subheading}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href={homepage.primary_cta_link || '/contact'}
                className="inline-flex items-center gap-2 rounded-full bg-vermilion px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-vermilion-hover"
              >
                {homepage.primary_cta_text}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={homepage.secondary_cta_link || '/portfolio'}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-titanium-50 backdrop-blur transition-colors hover:border-white/40 hover:bg-white/10"
              >
                {homepage.secondary_cta_text}
              </Link>
            </div>

            {/* Key Verified Stats Strip */}
            <div className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <div>
                <p className="font-display text-2xl font-bold text-titanium-50 sm:text-3xl">1985</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-titanium-400">
                  Established
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-titanium-50 sm:text-3xl">40+ yrs</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-titanium-400">
                  Live Production
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-titanium-50 sm:text-3xl">BLR</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-titanium-400">
                  Vijayanagar Base
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Short Intro / About Section */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionReveal className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vermilion">
              About {settings.company_name}
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-titanium-50 sm:text-4xl">
              {homepage.about_heading}
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-titanium-300 sm:text-lg">
              {homepage.about_intro}
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-vermilion-hover transition-colors hover:text-white"
            >
              Read our story
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </SectionReveal>
      </section>

      {/* 3. Featured Services */}
      <section className="border-y border-white/10 bg-obsidian-950/60 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionReveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vermilion">
                What We Deliver
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-titanium-50 sm:text-4xl">
                Core Production Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-titanium-200 transition-colors hover:text-vermilion-hover"
            >
              View all services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </SectionReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {displayServices.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <SectionReveal key={service.id} delay={idx * 0.06}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-obsidian-850 transition-all hover:border-vermilion/50"
                  >
                    <div className="relative h-52 w-full overflow-hidden">
                      {service.featured_image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={service.featured_image_url}
                          alt={service.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="media-placeholder flex h-full w-full items-center justify-center">
                          <Icon className="h-12 w-12 text-vermilion/80" />
                        </div>
                      )}
                      <span className="absolute left-4 top-4 rounded-full bg-obsidian-950/80 px-3 py-1 font-display text-xs font-bold text-titanium-300 backdrop-blur">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-xl font-bold text-titanium-50 transition-colors group-hover:text-vermilion-hover">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-titanium-400">
                        {service.short_description}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-titanium-200 group-hover:text-vermilion-hover">
                        Explore service
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Selected Portfolio / Gallery */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionReveal className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vermilion">
              Selected Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-titanium-50 sm:text-4xl">
              Stages &amp; Productions
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-titanium-200 transition-colors hover:text-vermilion-hover"
          >
            Open full gallery
            <ArrowRight className="h-4 w-4" />
          </Link>
        </SectionReveal>

        <PortfolioGallery items={displayPortfolio} showFilters={false} limit={6} />
      </section>

      {/* 5. Why Choose Us */}
      <section className="border-y border-white/10 bg-obsidian-950/60 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionReveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vermilion">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-titanium-50 sm:text-4xl">
              Built for live moments where there are no second takes.
            </h2>
          </SectionReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(homepage.why_choose_us || []).map((item, idx) => (
              <SectionReveal key={item.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-white/10 bg-obsidian-850 p-6">
                  <span className="font-display text-sm font-bold text-vermilion">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-titanium-50">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-titanium-400">
                    {item.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Testimonials (rendered only when client publishes real approved testimonials) */}
      {testimonials.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vermilion">
              Client Feedback
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-titanium-50 sm:text-4xl">
              Trusted by event hosts across Bengaluru
            </h2>
          </SectionReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 6).map((t) => (
              <div
                key={t.id}
                className="flex flex-col rounded-2xl border border-white/10 bg-obsidian-850 p-6"
              >
                <div className="flex gap-1 text-vermilion">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-vermilion" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-titanium-200">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-display text-sm font-bold text-titanium-50">
                    {t.client_name}
                  </p>
                  {t.role_or_event && (
                    <p className="text-xs text-titanium-400">{t.role_or_event}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. Enquiry CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionReveal className="relative overflow-hidden rounded-3xl border border-vermilion/30 bg-gradient-to-br from-obsidian-850 via-obsidian-900 to-vermilion-deep/25 px-8 py-14 sm:px-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vermilion-hover">
              Plan Your Next Event
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-titanium-50 sm:text-5xl">
              Need LED walls, sound, or live streaming in Bengaluru?
            </h2>
            <p className="mt-4 text-base text-titanium-300">
              Share your event date and venue details for a quick, transparent production quote.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-vermilion px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-vermilion-hover"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-titanium-50 transition-colors hover:border-emerald-400/50 hover:text-emerald-200"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </SectionReveal>
      </section>
    </>
  );
}
