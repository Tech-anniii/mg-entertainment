'use client';

import { useEffect, useState } from 'react';
import { Loader2, Plus, Pencil, Trash2, X, Star } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { NoticeBanner } from '@/components/admin/NoticeBanner';
import type { Testimonial } from '@/types/database';

const EMPTY_TESTIMONIAL: Omit<Testimonial, 'id'> = {
  client_name: '',
  role_or_event: '',
  quote: '',
  rating: 5,
  display_order: 0,
  is_published: false,
};

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Testimonial> | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const loadItems = async () => {
    const supabase = createClient();
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('display_order', { ascending: true });
    if (error) setNotice({ type: 'error', message: error.message });
    setItems((data || []) as Testimonial[]);
    setLoading(false);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.client_name || !editing?.quote) return;
    const supabase = createClient();
    if (!supabase) return;

    setSaving(true);
    const payload = {
      client_name: editing.client_name.trim(),
      role_or_event: editing.role_or_event || '',
      quote: editing.quote.trim(),
      rating: Number(editing.rating ?? 5),
      display_order: Number(editing.display_order ?? 0),
      is_published: Boolean(editing.is_published),
    };

    const { error } = editing.id
      ? await supabase.from('testimonials').update(payload).eq('id', editing.id)
      : await supabase.from('testimonials').insert(payload);

    setSaving(false);
    if (error) {
      setNotice({ type: 'error', message: error.message });
      return;
    }

    setNotice({ type: 'success', message: 'Testimonial saved.' });
    setEditing(null);
    loadItems();
  };

  const handleDelete = async (item: Testimonial) => {
    if (!window.confirm(`Delete testimonial from "${item.client_name}"?`)) return;
    const supabase = createClient();
    if (!supabase) return;
    await supabase.from('testimonials').delete().eq('id', item.id);
    loadItems();
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-titanium-50">
            Testimonials
          </h1>
          <p className="mt-1 text-sm text-titanium-400">
            Add client-approved quotes. The homepage hides this section automatically when none are
            published.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_TESTIMONIAL, display_order: items.length + 1 })}
          className="inline-flex items-center gap-2 rounded-full bg-vermilion px-5 py-2.5 text-sm font-semibold text-white hover:bg-vermilion-hover"
        >
          <Plus className="h-4 w-4" />
          Add Testimonial
        </button>
      </div>

      <NoticeBanner notice={notice} />

      {loading ? (
        <div className="flex h-48 items-center justify-center text-titanium-400">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-obsidian-850 p-12 text-center text-sm text-titanium-400">
          No testimonials added yet. Only publish authentic quotes approved by clients.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-obsidian-850 p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-vermilion">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-vermilion" />
                    ))}
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      t.is_published
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-white/10 text-titanium-400'
                    }`}
                  >
                    {t.is_published ? 'Published' : 'Hidden'}
                  </span>
                </div>
                <p className="mt-3 text-sm text-titanium-200">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-3 font-display text-sm font-bold text-titanium-50">
                  {t.client_name}
                </p>
                {t.role_or_event && (
                  <p className="text-xs text-titanium-400">{t.role_or_event}</p>
                )}
              </div>

              <div className="mt-4 flex gap-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setEditing(t)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-titanium-200 hover:border-vermilion"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(t)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-titanium-400 hover:border-vermilion hover:text-vermilion-hover"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg space-y-4 rounded-2xl border border-white/15 bg-obsidian-900 p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-titanium-50">
                {editing.id ? 'Edit Testimonial' : 'Add Testimonial'}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1 text-titanium-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <input
              required
              placeholder="Client name"
              value={editing.client_name || ''}
              onChange={(e) => setEditing({ ...editing, client_name: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-titanium-50"
            />
            <input
              placeholder="Event or role (e.g., Corporate Summit)"
              value={editing.role_or_event || ''}
              onChange={(e) => setEditing({ ...editing, role_or_event: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-titanium-50"
            />
            <textarea
              required
              rows={4}
              placeholder="Client quote..."
              value={editing.quote || ''}
              onChange={(e) => setEditing({ ...editing, quote: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-titanium-50"
            />
            <div className="flex items-center justify-between">
              <select
                value={editing.rating ?? 5}
                onChange={(e) => setEditing({ ...editing, rating: Number(e.target.value) })}
                className="rounded-lg border border-white/10 bg-obsidian-950 px-3 py-2 text-sm text-titanium-50"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} Stars
                  </option>
                ))}
              </select>
              <label className="flex items-center gap-2 text-sm text-titanium-200">
                <input
                  type="checkbox"
                  checked={Boolean(editing.is_published)}
                  onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })}
                  className="accent-vermilion"
                />
                Publish on website
              </label>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-full border border-white/15 px-5 py-2 text-sm text-titanium-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-vermilion px-6 py-2 text-sm font-semibold text-white hover:bg-vermilion-hover"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
