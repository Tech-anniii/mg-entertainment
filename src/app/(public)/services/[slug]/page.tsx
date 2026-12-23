import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getServiceBySlug } from '@/lib/data';

export const revalidate = 60;

export default async function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = await getServiceBySlug(params.slug);
  if (!service) notFound();

  return (
    <div className="pt-28">
      <article className="mx-auto max-w-5xl px-6 py-16 lg:px-10">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm text-titanium-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Services
        </Link>

        <h1 className="mt-8 font-display text-4xl font-extrabold text-titanium-50 sm:text-5xl">
          {service.title}
        </h1>
        {service.short_description && (
          <p className="mt-4 text-lg text-titanium-300">{service.short_description}</p>
        )}

        <div className="mt-10 overflow-hidden rounded-3xl border border-white/10">
          {service.featured_image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={service.featured_image_url}
              alt={service.title}
              className="aspect-[16/9] w-full object-cover"
            />
          ) : (
            <div className="media-placeholder flex aspect-[16/9] items-center justify-center p-8 text-center">
              <p className="text-sm text-titanium-300">
                Placeholder — upload a featured image for this service in /admin → Services.
              </p>
            </div>
          )}
        </div>

        <div className="mt-10 max-w-3xl text-base leading-relaxed text-titanium-300 whitespace-pre-line">
          {service.description}
        </div>

        {service.gallery_images?.length > 0 && (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.gallery_images.map((url, idx) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={url}
                src={url}
                alt={`${service.title} gallery ${idx + 1}`}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl border border-white/10 object-cover"
              />
            ))}
          </div>
        )}

        <div className="mt-14 rounded-2xl border border-vermilion/30 bg-obsidian-850 p-8 sm:flex sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-titanium-50">
              Need {service.title} for your event?
            </h2>
            <p className="mt-1 text-sm text-titanium-400">
              Tell us your date and venue for a tailored quote.
            </p>
          </div>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-vermilion px-6 py-3 text-sm font-semibold text-white hover:bg-vermilion-hover sm:mt-0"
          >
            Enquire Now
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </article>
    </div>
  );
}
