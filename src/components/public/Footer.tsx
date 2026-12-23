import Link from 'next/link';
import { Phone, MapPin, Clock, MessageCircle, Instagram, Facebook, Youtube, Mail } from 'lucide-react';
import { formatPhoneForTel, formatWhatsAppUrl } from '@/lib/utils';
import type { SiteSettings } from '@/types/database';

export function Footer({ settings }: { settings: SiteSettings }) {
  const whatsappUrl = formatWhatsAppUrl(
    settings.whatsapp || settings.phone,
    `Hi ${settings.company_name}, I would like to enquire about event production services.`
  );

  return (
    <footer className="border-t border-white/10 bg-obsidian-950">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-12 lg:px-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-vermilion font-display text-sm font-extrabold text-white">
              MG
            </span>
            <div>
              <p className="font-display text-lg font-bold text-titanium-50">
                {settings.company_name}
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-titanium-400">
                {settings.tagline || 'Stage, Visuals & Live Event Production'}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-titanium-400">
            Delivering LED walls, live streaming, concert sound, and projection mapping across
            Bengaluru and Karnataka since 1985.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
            {settings.social_links?.instagram && (
              <a
                href={settings.social_links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-titanium-300 transition-colors hover:border-vermilion hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
            )}
            {settings.social_links?.facebook && (
              <a
                href={settings.social_links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-titanium-300 transition-colors hover:border-vermilion hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
            )}
            {settings.social_links?.youtube && (
              <a
                href={settings.social_links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-titanium-300 transition-colors hover:border-vermilion hover:text-white"
              >
                <Youtube className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-titanium-300">
            Explore
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-titanium-400">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition-colors hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/services" className="transition-colors hover:text-white">
                Services
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="transition-colors hover:text-white">
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition-colors hover:text-white">
                Contact &amp; Enquiry
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-titanium-300">
            Reach Us
          </h3>
          <ul className="mt-4 space-y-4 text-sm text-titanium-400">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-vermilion" />
              <span>{settings.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-vermilion" />
              <a
                href={`tel:${formatPhoneForTel(settings.phone)}`}
                className="transition-colors hover:text-white"
              >
                {settings.phone}
              </a>
            </li>
            {settings.email && (
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-vermilion" />
                <a
                  href={`mailto:${settings.email}`}
                  className="transition-colors hover:text-white"
                >
                  {settings.email}
                </a>
              </li>
            )}
            {settings.business_hours && (
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-vermilion" />
                <span>{settings.business_hours}</span>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-titanium-500 sm:flex-row lg:px-10">
          <p>{settings.footer_text}</p>
          <Link href="/admin" className="transition-colors hover:text-titanium-300">
            Client CMS
          </Link>
        </div>
      </div>
    </footer>
  );
}
