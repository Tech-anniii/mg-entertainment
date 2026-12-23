'use client';

import { useEffect, useState } from 'react';
import { Loader2, Save, Plus, Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { NoticeBanner } from '@/components/admin/NoticeBanner';
import type { HomepageContent, WhyChooseUsItem } from '@/types/database';

export default function AdminHomepagePage() {
  const [content, setContent] = useState<HomepageContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      if (!supabase) return;
      const { data, error } = await supabase.from('homepage_content').select('*').limit(1).maybeSingle();
      if (error) setNotice({ type: 'error', message: error.message });
      if (data) setContent(data as HomepageContent);
      setLoading(false);
    };
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content) return;
    const supabase = createClient();
    if (!supabase) return;

    setSaving(true);
    setNotice(null);
    const { error } = await supabase
      .from('homepage_content')
      .update({
        hero_eyebrow: content.hero_eyebrow,
        hero_heading: content.hero_heading,
        hero_subheading: content.hero_subheading,
        hero_media_type: content.hero_media_type,
        hero_media_url: content.hero_media_url,
        hero_poster_url: content.hero_poster_url,
        primary_cta_text: content.primary_cta_text,
        primary_cta_link: content.primary_cta_link,
        secondary_cta_text: content.secondary_cta_text,
        secondary_cta_link: content.secondary_cta_link,
        about_heading: content.about_heading,
        about_intro: content.about_intro,
        why_choose_us: content.why_choose_us,
      })
      .eq('id', content.id);

    setSaving(false);
    if (error) {
      setNotice({ type: 'error', message: error.message });
    } else {
      setNotice({ type: 'success', message: 'Homepage content saved and published.' });
    }
  };

  const updateReason = (idx: number, field: keyof WhyChooseUsItem, value: string) => {
    if (!content) return;
    const updated = [...(content.why_choose_us || [])];
    updated[idx] = { ...updated[idx], [field]: value };
    setContent({ ...content, why_choose_us: updated });
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-titanium-400">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (!content) {
    return (
      <div className="rounded-2xl border border-white/10 bg-obsidian-850 p-8 text-sm text-titanium-300">
        No homepage record found. Run <code>supabase/migrations/001_initial_schema.sql</code> first.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-3xl font-bold text-titanium-50">
        Homepage Management
      </h1>
      <p className="mt-1 mb-6 text-sm text-titanium-400">
        Update hero copy, background media, CTAs, and Why Choose Us highlights.
      </p>

      <NoticeBanner notice={notice} />

      <form onSubmit={handleSave} className="space-y-6 rounded-2xl border border-white/10 bg-obsidian-850 p-6 sm:p-8">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
            Hero Eyebrow Badge
          </label>
          <input
            value={content.hero_eyebrow}
            onChange={(e) => setContent({ ...content, hero_eyebrow: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50 focus:border-vermilion focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
            Hero Heading
          </label>
          <input
            value={content.hero_heading}
            onChange={(e) => setContent({ ...content, hero_heading: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50 focus:border-vermilion focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
            Hero Description
          </label>
          <textarea
            rows={3}
            value={content.hero_subheading}
            onChange={(e) => setContent({ ...content, hero_subheading: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50 focus:border-vermilion focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              Primary CTA Text
            </label>
            <input
              value={content.primary_cta_text}
              onChange={(e) => setContent({ ...content, primary_cta_text: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              Primary CTA Link
            </label>
            <input
              value={content.primary_cta_link}
              onChange={(e) => setContent({ ...content, primary_cta_link: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              Secondary CTA Text
            </label>
            <input
              value={content.secondary_cta_text}
              onChange={(e) => setContent({ ...content, secondary_cta_text: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              Secondary CTA Link
            </label>
            <input
              value={content.secondary_cta_link}
              onChange={(e) => setContent({ ...content, secondary_cta_link: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
            />
          </div>
        </div>

        <ImageUploader
          label="Hero Background Image (or Mobile Video Poster)"
          folder="hero"
          value={content.hero_media_type === 'image' ? content.hero_media_url : content.hero_poster_url}
          onChange={(url) =>
            setContent(
              content.hero_media_type === 'image'
                ? { ...content, hero_media_url: url }
                : { ...content, hero_poster_url: url }
            )
          }
          maxWidth={1920}
        />

        <div className="border-t border-white/10 pt-6">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
            About Section Heading
          </label>
          <input
            value={content.about_heading}
            onChange={(e) => setContent({ ...content, about_heading: e.target.value })}
            className="mb-4 w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
          />
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
            About Intro Paragraph
          </label>
          <textarea
            rows={4}
            value={content.about_intro}
            onChange={(e) => setContent({ ...content, about_intro: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
          />
        </div>

        <div className="border-t border-white/10 pt-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-titanium-300">
              Why Choose Us Cards
            </h2>
            <button
              type="button"
              onClick={() =>
                setContent({
                  ...content,
                  why_choose_us: [
                    ...(content.why_choose_us || []),
                    { title: '', description: '' },
                  ],
                })
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-vermilion-hover hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Card
            </button>
          </div>
          <div className="space-y-3">
            {(content.why_choose_us || []).map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-3 rounded-xl border border-white/10 bg-obsidian-900 p-4 sm:flex-row"
              >
                <div className="flex-1 space-y-2">
                  <input
                    value={item.title}
                    onChange={(e) => updateReason(idx, 'title', e.target.value)}
                    placeholder="Title"
                    className="w-full rounded-lg border border-white/10 bg-obsidian-950 px-3 py-2 text-sm text-titanium-50"
                  />
                  <input
                    value={item.description}
                    onChange={(e) => updateReason(idx, 'description', e.target.value)}
                    placeholder="Short description"
                    className="w-full rounded-lg border border-white/10 bg-obsidian-950 px-3 py-2 text-sm text-titanium-300"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setContent({
                      ...content,
                      why_choose_us: content.why_choose_us.filter((_, i) => i !== idx),
                    })
                  }
                  className="self-start rounded-lg p-2 text-titanium-400 hover:bg-vermilion-soft hover:text-vermilion-hover"
                  aria-label="Remove card"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-vermilion px-7 py-3 text-sm font-semibold text-white hover:bg-vermilion-hover disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Homepage Changes
        </button>
      </form>
    </div>
  );
}
