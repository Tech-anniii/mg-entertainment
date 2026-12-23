import type { Metadata } from 'next';
import { Phone, MapPin, Clock, Mail, MessageCircle } from 'lucide-react';
import { getPublishedServices, getSiteSettings } from '@/lib/data';
import { EnquiryForm } from '@/components/public/EnquiryForm';
import { formatPhoneForTel, formatWhatsAppUrl } from '@/lib/utils';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact MG Entertainment in Vijayanagar, Bengaluru for LED walls, sound systems, projection mapping, and live streaming quotes.',
};

export default async function ContactPage() {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
  ]);

  const whatsappUrl = formatWhatsAppUrl(
    settings.whatsapp || settings.phone,
    `Hi ${settings.company_name}, I would like to request a quote for my upcoming event.`
  );

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vermilion">
            Contact &amp; Enquiries
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-titanium-50 sm:text-5xl">
            Let&apos;s build your next stage.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-titanium-300">
            Reach out directly by phone or WhatsApp, or send your event details below. Submissions
            are stored directly in the client dashboard for prompt follow-up.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-5 rounded-2xl border border-white/10 bg-obsidian-850 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-vermilion-soft text-vermilion">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-titanium-400">
                    Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-titanium-100">
                    {settings.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-vermilion-soft text-vermilion">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-titanium-400">
                    Phone
                  </p>
                  <a
                    href={`tel:${formatPhoneForTel(settings.phone)}`}
                    className="mt-1 block text-base font-semibold text-titanium-50 hover:text-vermilion-hover"
                  >
                    {settings.phone}
                  </a>
                </div>
              </div>

              {settings.email && (
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-vermilion-soft text-vermilion">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-titanium-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="mt-1 block text-sm text-titanium-100 hover:text-vermilion-hover"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>
              )}

              {settings.business_hours && (
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-vermilion-soft text-vermilion">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-titanium-400">
                      Hours
                    </p>
                    <p className="mt-1 text-sm text-titanium-100">{settings.business_hours}</p>
                  </div>
                </div>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>

            {settings.map_embed_url ? (
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <iframe
                  src={settings.map_embed_url}
                  title="MG Entertainment Location"
                  loading="lazy"
                  className="h-64 w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/15 bg-obsidian-850 p-6 text-center text-xs text-titanium-400">
                Google Maps embed URL can be added anytime inside{' '}
                <strong className="text-titanium-200">/admin → Website Settings</strong>.
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm services={services} />
          </div>
        </div>
      </section>
    </div>
  );
}
