import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, MonitorPlay, Radio, Volume2, Sparkles, SlidersHorizontal } from 'lucide-react';
import { getPublishedServices } from '@/lib/data';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Services',
  description:
    'LED walls, sound & PA systems, live streaming, projection mapping, and event production equipment rentals in Bengaluru.',
};

const ICONS = [MonitorPlay, Radio, Volume2, Sparkles, SlidersHorizontal];

export default async function ServicesPage() {
  const services = await getPublishedServices();

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vermilion">
            Production Capabilities
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-titanium-50 sm:text-5xl">
            Event Services Built Around Your Stage
          </h1>
          <p className="mt-5 text-base leading-relaxed text-titanium-300">
            Every service listed here is managed dynamically from the MG Entertainment client
            dashboard—complete with images, descriptions, and display ordering.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-obsidian-850 transition-all hover:border-vermilion/50"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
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
                      <Icon className="h-11 w-11 text-vermilion/80" />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-xl font-bold text-titanium-50 transition-colors group-hover:text-vermilion-hover">
                    {service.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-titanium-400">
                    {service.short_description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-titanium-200 group-hover:text-vermilion-hover">
                    View details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
