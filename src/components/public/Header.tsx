'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone } from 'lucide-react';
import { cn, formatPhoneForTel } from '@/lib/utils';
import type { SiteSettings } from '@/types/database';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
];

export function Header({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'border-b border-white/10 bg-obsidian-950/90 backdrop-blur-xl'
          : 'bg-transparent'
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="group flex items-center gap-3">
          {settings.logo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={settings.logo_url}
              alt={settings.company_name}
              className="h-9 w-auto object-contain"
            />
          ) : (
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-vermilion font-display text-sm font-extrabold tracking-tight text-white transition-transform group-hover:scale-105">
              MG
            </span>
          )}
          <div className="leading-tight">
            <span className="block font-display text-base font-bold tracking-tight text-titanium-50">
              {settings.company_name}
            </span>
            <span className="hidden text-[11px] uppercase tracking-[0.2em] text-titanium-400 sm:block">
              Est. 1985 · Bengaluru
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative text-sm font-medium transition-colors',
                  active ? 'text-white' : 'text-titanium-300 hover:text-white'
                )}
              >
                {item.label}
                {active && (
                  <span className="absolute -bottom-1.5 left-0 h-0.5 w-full bg-vermilion" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={`tel:${formatPhoneForTel(settings.phone)}`}
            className="flex items-center gap-2 text-sm font-medium text-titanium-300 transition-colors hover:text-white"
          >
            <Phone className="h-4 w-4 text-vermilion" />
            <span>{settings.phone}</span>
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-vermilion px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-vermilion-hover"
          >
            Enquire Now
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-titanium-100 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-obsidian-950 px-6 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-base font-medium',
                  pathname === item.href ? 'text-vermilion' : 'text-titanium-100'
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-3 border-t border-white/10 pt-4">
              <a
                href={`tel:${formatPhoneForTel(settings.phone)}`}
                className="flex items-center gap-2 text-sm text-titanium-300"
              >
                <Phone className="h-4 w-4 text-vermilion" />
                {settings.phone}
              </a>
              <Link
                href="/contact"
                className="rounded-full bg-vermilion px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Enquire Now
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
