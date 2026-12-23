'use client';

import { useMemo, useState } from 'react';
import { Play, X, Image as ImageIcon } from 'lucide-react';
import { cn, extractYouTubeId } from '@/lib/utils';
import type { PortfolioItem } from '@/types/database';

const INITIAL_VISIBLE = 6;

export function PortfolioGallery({
  items,
  showFilters = true,
  limit,
}: {
  items: PortfolioItem[];
  showFilters?: boolean;
  limit?: number;
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(limit ?? INITIAL_VISIBLE);
  const [selected, setSelected] = useState<PortfolioItem | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category))).filter(Boolean);
    return ['All', ...unique];
  }, [items]);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const displayed = limit ? filtered.slice(0, limit) : filtered.slice(0, visibleCount);
  const hasMore = !limit && filtered.length > visibleCount;

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/15 bg-obsidian-850 px-6 py-16 text-center">
        <ImageIcon className="mx-auto h-10 w-10 text-titanium-500" />
        <p className="mt-4 font-display text-lg font-semibold text-titanium-100">
          Portfolio gallery is being updated
        </p>
        <p className="mt-2 text-sm text-titanium-400">
          Real event photographs and video reels can be uploaded anytime from the Client CMS dashboard.
        </p>
      </div>
    );
  }

  return (
    <div>
      {showFilters && categories.length > 2 && (
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setVisibleCount(limit ?? INITIAL_VISIBLE);
              }}
              className={cn(
                'rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors',
                activeCategory === cat
                  ? 'bg-vermilion text-white'
                  : 'border border-white/10 bg-obsidian-850 text-titanium-300 hover:border-white/25 hover:text-white'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayed.map((item) => {
          const ytId = item.media_type === 'video' ? extractYouTubeId(item.video_url) : null;
          const previewUrl =
            item.image_url ||
            item.thumbnail_url ||
            (ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : '');

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-obsidian-850 text-left transition-all hover:border-vermilion/50"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                {previewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewUrl}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="media-placeholder flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-titanium-300">
                      Placeholder Media
                    </span>
                    <span className="mt-3 text-xs text-titanium-400">
                      Upload via /admin → Portfolio
                    </span>
                  </div>
                )}

                {item.media_type === 'video' && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-vermilion text-white shadow-lg transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-white" />
                    </span>
                  </span>
                )}

                {item.is_featured && (
                  <span className="absolute left-3 top-3 rounded-full bg-obsidian-950/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-vermilion-hover backdrop-blur">
                    Featured
                  </span>
                )}
              </div>

              <div className="p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-vermilion">
                  {item.category}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-titanium-50">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="mt-1.5 line-clamp-2 text-sm text-titanium-400">
                    {item.description}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {hasMore && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 6)}
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-titanium-100 transition-colors hover:border-vermilion hover:text-white"
          >
            Load More Projects
          </button>
        </div>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-obsidian-900"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-vermilion"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full bg-black">
              {selected.media_type === 'video' && extractYouTubeId(selected.video_url) ? (
                <iframe
                  src={`https://www.youtube.com/embed/${extractYouTubeId(selected.video_url)}?autoplay=1`}
                  title={selected.title}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              ) : selected.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={selected.image_url}
                  alt={selected.title}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="media-placeholder flex h-full w-full items-center justify-center text-sm text-titanium-300">
                  Placeholder — upload an event photo or YouTube reel link in /admin → Portfolio.
                </div>
              )}
            </div>

            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-vermilion">
                {selected.category}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-titanium-50">
                {selected.title}
              </h3>
              {selected.description && (
                <p className="mt-2 text-sm leading-relaxed text-titanium-300">
                  {selected.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
