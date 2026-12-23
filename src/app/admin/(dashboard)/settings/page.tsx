'use client';

import { useEffect, useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { NoticeBanner } from '@/components/admin/NoticeBanner';
import type { SiteSettings } from '@/types/database';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      if (!supabase) return;
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .limit(1)
        .maybeSingle();
      if (error) setNotice({ type: 'error', message: error.message });
      if (data) setSettings(data as SiteSettings);
      setLoading(false);
    };
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    const supabase = createClient();
    if (!supabase) return;

    setSaving(true);
    setNotice(null);
    const { error } = await supabase
      .from('site_settings')
      .update({
        company_name: settings.company_name,
        tagline: settings.tagline,
        phone: settings.phone,
        whatsapp: settings.whatsapp,
        email: settings.email,
        address: settings.address,
        business_hours: settings.business_hours,
        map_embed_url: settings.map_embed_url,
        logo_url: settings.logo_url,
        social_links: settings.social_links,
        footer_text: settings.footer_text,
      })
      .eq('id', settings.id);

    setSaving(false);
    if (error) {
      setNotice({ type: 'error', message: error.message });
    } else {
      setNotice({ type: 'success', message: 'Website settings updated.' });
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-titanium-400">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (!settings) {
    return (
      <div className="rounded-2xl border border-white/10 bg-obsidian-850 p-8 text-sm text-titanium-300">
        No settings record found. Run <code>supabase/migrations/001_initial_schema.sql</code> first.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-3xl font-bold text-titanium-50">
        Website Settings
      </h1>
      <p className="mt-1 mb-6 text-sm text-titanium-400">
        Update business contact info, logo, Google Maps embed, social links, and footer text.
      </p>

      <NoticeBanner notice={notice} />

      <form onSubmit={handleSave} className="space-y-6 rounded-2xl border border-white/10 bg-obsidian-850 p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              Company Name
            </label>
            <input
              value={settings.company_name}
              onChange={(e) => setSettings({ ...settings, company_name: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              Tagline
            </label>
            <input
              value={settings.tagline}
              onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              Phone Number
            </label>
            <input
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              WhatsApp Number (digits with 91)
            </label>
            <input
              value={settings.whatsapp}
              onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
              placeholder="919845207421"
              className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              Email Address
            </label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              Business Hours
            </label>
            <input
              value={settings.business_hours}
              onChange={(e) => setSettings({ ...settings, business_hours: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
            Business Address
          </label>
          <textarea
            rows={2}
            value={settings.address}
            onChange={(e) => setSettings({ ...settings, address: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
            Google Maps Embed URL (iframe src)
          </label>
          <input
            value={settings.map_embed_url}
            onChange={(e) => setSettings({ ...settings, map_embed_url: e.target.value })}
            placeholder="https://www.google.com/maps/embed?pb=..."
            className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
          />
        </div>

        <ImageUploader
          label="Company Logo"
          folder="branding"
          value={settings.logo_url}
          onChange={(url) => setSettings({ ...settings, logo_url: url })}
          maxWidth={600}
        />

        <div className="grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              Instagram URL
            </label>
            <input
              value={settings.social_links?.instagram || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  social_links: { ...settings.social_links, instagram: e.target.value },
                })
              }
              className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-3 py-2 text-sm text-titanium-50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              Facebook URL
            </label>
            <input
              value={settings.social_links?.facebook || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  social_links: { ...settings.social_links, facebook: e.target.value },
                })
              }
              className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-3 py-2 text-sm text-titanium-50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              YouTube URL
            </label>
            <input
              value={settings.social_links?.youtube || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  social_links: { ...settings.social_links, youtube: e.target.value },
                })
              }
              className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-3 py-2 text-sm text-titanium-50"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
            Footer Copyright Text
          </label>
          <input
            value={settings.footer_text}
            onChange={(e) => setSettings({ ...settings, footer_text: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-sm text-titanium-50"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-vermilion px-7 py-3 text-sm font-semibold text-white hover:bg-vermilion-hover disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Settings
        </button>
      </form>
    </div>
  );
}
