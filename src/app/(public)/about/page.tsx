import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { getHomepageContent, getSiteSettings } from '@/lib/data';
import { SectionReveal } from '@/components/public/SectionReveal';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about MG Entertainment, established in 1985 in Vijayanagar, Bengaluru for live event production, LED walls, sound systems, and live streaming.',
};

export default async function AboutPage() {
  const [settings, homepage] = await Promise.all([
    getSiteSettings(),
    getHomepageContent(),
  ]);

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vermilion">
            Our Story · Est. 1985
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-titanium-50 sm:text-5xl">
            Four decades of powering live stages across Bengaluru.
          </h1>
          <p className="mt-6 text-base leading-relaxed text-titanium-300 sm:text-lg">
            {homepage.about_intro}
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="media-placeholder flex aspect-[16/10] items-center justify-center rounded-3xl border border-white/10 p-8 text-center lg:col-span-7">
            <div>
              <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-titanium-300">
                Team / Studio Photo Placeholder
              </span>
              <p className="mt-3 text-sm text-titanium-400">
                Add authentic team or backstage production photographs when ready.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-obsidian-850 p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-vermilion">
                Mission &amp; Vision
              </p>
              <p className="mt-3 text-sm leading-relaxed text-titanium-300">
                [Placeholder — update with client&apos;s exact mission and vision statement.]
                Our goal is to pair dependable broadcast-grade technology with responsive,
                personal execution for every event host we serve.
              </p>
            </div>
            <div className="border-t border-white/10 pt-6">
              <div className="flex items-start gap-3 text-sm text-titanium-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-vermilion" />
                <span>{settings.address}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-obsidian-950/60 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(homepage.why_choose_us || []).map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-obsidian-850 p-6"
              >
                <span className="font-display text-sm font-bold text-vermilion">
                  0{idx + 1}
                </span>
                <h2 className="mt-3 font-display text-lg font-bold text-titanium-50">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-titanium-400">{item.description}</p>
              </div>
            ))}
          </SectionReveal>

          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-vermilion px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-vermilion-hover"
            >
              Work With Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
