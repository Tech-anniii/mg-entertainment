'use client';

import { useEffect, useState } from 'react';
import { Loader2, Plus, Pencil, Trash2, X, Eye, EyeOff } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { NoticeBanner } from '@/components/admin/NoticeBanner';
import { slugify } from '@/lib/utils';
import type { Service } from '@/types/database';

const EMPTY_SERVICE: Omit<Service, 'id'> = {
  title: '',
  slug: '',
  short_description: '',
  description: '',
  featured_image_url: '',
  gallery_images: [],
  display_order: 0,
  is_featured: false,
  is_published: true,
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Service> | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const loadServices = async () => {
    const supabase = createClient();
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (error) setNotice({ type: 'error', message: error.message });
    setServices((data || []) as Service[]);
    setLoading(false);
  };

  useEffect(() => {
    loadServices();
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
      slug: (editing.slug || slugify(editing.title)).trim(),
      short_description: editing.short_description || '',
      description: editing.description || '',
      featured_image_url: editing.featured_image_url || '',
      gallery_images: editing.gallery_images || [],
      display_order: Number(editing.display_order ?? 0),
      is_featured: Boolean(editing.is_featured),
      is_published: Boolean(editing.is_published ?? true),
    };

    const { error } = editing.id
      ? await supabase.from('services').update(payload).eq('id', editing.id)
      : await supabase.from('services').insert(payload);

    setSaving(false);
    if (error) {
      setNotice({ type: 'error', message: error.message });
      return;
    }

    setNotice({
      type: 'success',
      message: editing.id ? 'Service updated.' : 'New service added.',
    });
    setEditing(null);
    loadServices();
  };

  const handleDelete = async (service: Service) => {
    if (!window.confirm(`Delete "${service.title}"? This action cannot be undone.`)) return;
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from('services').delete().eq('id', service.id);
    if (error) {
      setNotice({ type: 'error', message: error.message });
    } else {
      setNotice({ type: 'success', message: 'Service deleted.' });
      loadServices();
    }
  };

  const togglePublish = async (service: Service) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase
      .from('services')
      .update({ is_published: !service.is_published })
      .eq('id', service.id);
    if (!error) loadServices();
  };

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-titanium-50">
            Services Management
          </h1>
          <p className="mt-1 text-sm text-titanium-400">
            Add, reorder, publish, or update services displayed on the public website.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_SERVICE, display_order: services.length + 1 })}
          className="inline-flex items-center gap-2 rounded-full bg-vermilion px-5 py-2.5 text-sm font-semibold text-white hover:bg-vermilion-hover"
        >
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </div>

      <NoticeBanner notice={notice} />

      {loading ? (
        <div className="flex h-48 items-center justify-center text-titanium-400">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : services.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-obsidian-850 p-12 text-center text-sm text-titanium-400">
          No services yet. Click <strong>Add Service</strong> to create your first offering.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-obsidian-850 p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-titanium-500">
                      Order #{service.display_order}
                      {service.is_featured ? ' · Featured' : ''}
                    </span>
                    <h2 className="mt-1 font-display text-lg font-bold text-titanium-50">
                      {service.title}
                    </h2>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      service.is_published
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-white/10 text-titanium-400'
                    }`}
                  >
                    {service.is_published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-titanium-400">
                  {service.short_description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setEditing(service)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-titanium-200 hover:border-vermilion hover:text-white"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => togglePublish(service)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-titanium-200 hover:border-white/30"
                >
                  {service.is_published ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" /> Unpublish
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" /> Publish
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(service)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-titanium-400 hover:border-vermilion hover:text-vermilion-hover"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="my-8 w-full max-w-2xl space-y-5 rounded-2xl border border-white/15 bg-obsidian-900 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-titanium-50">
                {editing.id ? 'Edit Service' : 'Add New Service'}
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
                  Service Title *
                </label>
                <input
                  required
                  value={editing.title || ''}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      title: e.target.value,
                      slug: editing.id ? editing.slug : slugify(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-titanium-50"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
                  URL Slug *
                </label>
                <input
                  required
                  value={editing.slug || ''}
                  onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                  className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-titanium-50"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
                Short Description
              </label>
              <input
                value={editing.short_description || ''}
                onChange={(e) => setEditing({ ...editing, short_description: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-titanium-50"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
                Full Description
              </label>
              <textarea
                rows={4}
                value={editing.description || ''}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-titanium-50"
              />
            </div>

            <ImageUploader
              label="Featured Image"
              folder="services"
              value={editing.featured_image_url || ''}
              onChange={(url) => setEditing({ ...editing, featured_image_url: url })}
            />

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
                  Display Order
                </label>
                <input
                  type="number"
                  value={editing.display_order ?? 0}
                  onChange={(e) =>
                    setEditing({ ...editing, display_order: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-titanium-50"
                />
              </div>
              <label className="flex items-center gap-2 self-end pb-2.5 text-sm text-titanium-200">
                <input
                  type="checkbox"
                  checked={Boolean(editing.is_featured)}
                  onChange={(e) => setEditing({ ...editing, is_featured: e.target.checked })}
                  className="accent-vermilion"
                />
                Featured on Home
              </label>
              <label className="flex items-center gap-2 self-end pb-2.5 text-sm text-titanium-200">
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
                Save Service
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
