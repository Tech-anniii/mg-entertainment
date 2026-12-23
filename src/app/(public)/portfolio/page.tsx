import type { Metadata } from 'next';
import { getPublishedPortfolio } from '@/lib/data';
import { PortfolioGallery } from '@/components/public/PortfolioGallery';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Browse MG Entertainment live event setups including LED walls, live streaming, sound systems, and projection mapping.',
};

export default async function PortfolioPage() {
  const items = await getPublishedPortfolio();

  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-vermilion">
            Portfolio &amp; Showreels
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-titanium-50 sm:text-5xl">
            Selected Events &amp; Stage Setups
          </h1>
          <p className="mt-5 text-base leading-relaxed text-titanium-300">
            Filter by production category. Images are optimized to WebP and lazy-loaded for fast
            mobile viewing, while video reels stream via YouTube embeds.
          </p>
        </div>

        <PortfolioGallery items={items} showFilters />
      </section>
    </div>
  );
}
