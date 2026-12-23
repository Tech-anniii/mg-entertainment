'use client';

import { useEffect, useState } from 'react';
import { Loader2, Plus, Pencil, Trash2, X, Star, Play } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { NoticeBanner } from '@/components/admin/NoticeBanner';
import { slugify } from '@/lib/utils';
import type { PortfolioItem } from '@/types/database';

const CATEGORIES = ['LED Walls', 'Live Streaming', 'Sound & PA', 'VJ & Visuals', 'Events'];

const EMPTY_ITEM: Omit<PortfolioItem, 'id'> = {
  title: '',
  slug: '',
  category: 'LED Walls',
  description: '',
  media_type: 'image',
  image_url: '',
  video_url: '',
  thumbnail_url: '',
  event_date: null,
  display_order: 0,
  is_featured: false,
  is_published: true,
};

export default function AdminPortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<PortfolioItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const loadItems = async () => {
    const supabase = createClient();
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('portfolio')
      .select('*')
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: false });
    if (error) setNotice({ type: 'error', message: error.message });
    setItems((data || []) as PortfolioItem[]);
    setLoading(false);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.title) return;
    const supabase = createClient();
    if (!supabase) return;

    setSaving(true);
    setNotice(null);
    const payload = {
      title: editing.title.trim(),
      slug: (editing.slug || `${slugify(editing.title)}-${Date.now().toString(36)}`).trim(),
      category: editing.category || 'LED Walls',
      description: editing.description || '',
      media_type: editing.media_type || 'image',
      image_url: editing.image_url || '',
      video_url: editing.video_url || '',
      thumbnail_url: editing.thumbnail_url || '',
      event_date: editing.event_date || null,
      display_order: Number(editing.display_order ?? 0),
      is_featured: Boolean(editing.is_featured),
      is_published: Boolean(editing.is_published ?? true),
    };

    const { error } = editing.id
      ? await supabase.from('portfolio').update(payload).eq('id', editing.id)
      : await supabase.from('portfolio').insert(payload);

    setSaving(false);
    if (error) {
      setNotice({ type: 'error', message: error.message });
      return;
    }

    setNotice({
      type: 'success',
      message: editing.id ? 'Portfolio item updated.' : 'Portfolio item added.',
    });
    setEditing(null);
    loadItems();
  };

  const handleDelete = async (item: PortfolioItem) => {
    if (!window.confirm(`Delete "${item.title}"? This action cannot be undone.`)) return;
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from('portfolio').delete().eq('id', item.id);
    if (error) {
      setNotice({ type: 'error', message: error.message });
    } else {
      setNotice({ type: 'success', message: 'Portfolio item deleted.' });
      loadItems();
    }
  };

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-titanium-50">
            Portfolio / Gallery
          </h1>
          <p className="mt-1 text-sm text-titanium-400">
            Upload optimized WebP photos or embed YouTube event reels to keep storage egress low.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_ITEM, display_order: items.length + 1 })}
          className="inline-flex items-center gap-2 rounded-full bg-vermilion px-5 py-2.5 text-sm font-semibold text-white hover:bg-vermilion-hover"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      <NoticeBanner notice={notice} />

      {loading ? (
        <div className="flex h-48 items-center justify-center text-titanium-400">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-obsidian-850 p-12 text-center text-sm text-titanium-400">
          No portfolio items uploaded yet. Click <strong>Add Project</strong> to start.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-obsidian-850"
            >
              <div className="relative aspect-[16/10] bg-obsidian-950">
                {item.image_url || item.thumbnail_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.image_url || item.thumbnail_url}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="media-placeholder flex h-full items-center justify-center text-xs text-titanium-400">
                    {item.media_type === 'video' ? 'Video Embed' : 'No Image'}
                  </div>
                )}
                {item.media_type === 'video' && (
                  <span className="absolute right-3 top-3 rounded-full bg-black/75 p-1.5 text-white">
                    <Play className="h-3.5 w-3.5 fill-white" />
                  </span>
                )}
                {item.is_featured && (
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-vermilion px-2.5 py-0.5 text-[10px] font-semibold uppercase text-white">
                    <Star className="h-3 w-3 fill-white" /> Featured
                  </span>
                )}
              </div>

              <div className="p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-vermilion">
                  {item.category}
                </p>
                <h2 className="mt-1 truncate font-display text-base font-bold text-titanium-50">
                  {item.title}
                </h2>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(item)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-titanium-200 hover:border-vermilion"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-titanium-400 hover:border-vermilion hover:text-vermilion-hover"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="my-8 w-full max-w-2xl space-y-5 rounded-2xl border border-white/15 bg-obsidian-900 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-titanium-50">
                {editing.id ? 'Edit Portfolio Item' : 'Add Portfolio Item'}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1.5 text-titanium-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
                  Project Title *
                </label>
                <input
                  required
                  value={editing.title || ''}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-titanium-50"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
                  Category
                </label>
                <select
                  value={editing.category || 'LED Walls'}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-titanium-50"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
                  Media Type
                </label>
                <select
                  value={editing.media_type || 'image'}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      media_type: e.target.value as 'image' | 'video',
                    })
                  }
                  className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-titanium-50"
                >
                  <option value="image">Image (WebP Upload)</option>
                  <option value="video">Video (YouTube Link)</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
                  Event Date (Optional)
                </label>
                <input
                  type="date"
                  value={editing.event_date || ''}
                  onChange={(e) => setEditing({ ...editing, event_date: e.target.value || null })}
                  className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-titanium-50"
                />
              </div>
            </div>

            {editing.media_type === 'video' ? (
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
                  YouTube Video URL
                </label>
                <input
                  value={editing.video_url || ''}
                  onChange={(e) => setEditing({ ...editing, video_url: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-titanium-50"
                />
              </div>
            ) : (
              <ImageUploader
                label="Project Image"
                folder="portfolio"
                value={editing.image_url || ''}
                onChange={(url) => setEditing({ ...editing, image_url: url })}
              />
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
                Description
              </label>
              <textarea
                rows={3}
                value={editing.description || ''}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-titanium-50"
              />
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <label className="flex items-center gap-2 text-sm text-titanium-200">
                <input
                  type="checkbox"
                  checked={Boolean(editing.is_featured)}
                  onChange={(e) => setEditing({ ...editing, is_featured: e.target.checked })}
                  className="accent-vermilion"
                />
                Featured on Home
              </label>
              <label className="flex items-center gap-2 text-sm text-titanium-200">
                <input
                  type="checkbox"
                  checked={Boolean(editing.is_published ?? true)}
                  onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })}
                  className="accent-vermilion"
                />
                Published
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-titanium-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-vermilion px-6 py-2.5 text-sm font-semibold text-white hover:bg-vermilion-hover disabled:opacity-60"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                Save Project
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
