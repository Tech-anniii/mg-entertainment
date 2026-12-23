'use client';

import { useEffect, useState } from 'react';
import { Loader2, Phone, MessageCircle, Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { NoticeBanner } from '@/components/admin/NoticeBanner';
import { formatDate, formatPhoneForTel, formatWhatsAppUrl } from '@/lib/utils';
import type { Enquiry, EnquiryStatus } from '@/types/database';

const STATUS_OPTIONS: EnquiryStatus[] = ['new', 'contacted', 'completed', 'cancelled'];

const STATUS_STYLES: Record<EnquiryStatus, string> = {
  new: 'border-vermilion/40 bg-vermilion-soft text-vermilion-hover',
  contacted: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  completed: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  cancelled: 'border-white/15 bg-white/5 text-titanium-400',
};

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [filter, setFilter] = useState<'all' | EnquiryStatus>('all');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const loadEnquiries = async () => {
    const supabase = createClient();
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) setNotice({ type: 'error', message: error.message });
    setEnquiries((data || []) as Enquiry[]);
    setLoading(false);
  };

  useEffect(() => {
    loadEnquiries();
  }, []);

  const updateStatus = async (id: string, status: EnquiryStatus) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from('enquiries').update({ status }).eq('id', id);
    if (error) {
      setNotice({ type: 'error', message: error.message });
    } else {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
      setNotice({ type: 'success', message: `Enquiry marked as ${status}.` });
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete enquiry from "${name}"?`)) return;
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from('enquiries').delete().eq('id', id);
    if (!error) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      setNotice({ type: 'success', message: 'Enquiry deleted.' });
    }
  };

  const filtered =
    filter === 'all' ? enquiries : enquiries.filter((e) => e.status === filter);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-titanium-50">
            Enquiries Management
          </h1>
          <p className="mt-1 text-sm text-titanium-400">
            Track incoming leads and update statuses as you respond.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['all', ...STATUS_OPTIONS] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                filter === s
                  ? 'bg-vermilion text-white'
                  : 'border border-white/10 bg-obsidian-850 text-titanium-300 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <NoticeBanner notice={notice} />

      {loading ? (
        <div className="flex h-48 items-center justify-center text-titanium-400">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-obsidian-850 p-12 text-center text-sm text-titanium-400">
          No enquiries matching this filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-white/10 bg-obsidian-850 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-display text-lg font-bold text-titanium-50">
                      {item.name}
                    </h2>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${STATUS_STYLES[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-titanium-400">
                    Submitted {formatDate(item.created_at)}
                    {item.service_interest ? ` · ${item.service_interest}` : ''}
                    {item.event_date ? ` · Event: ${formatDate(item.event_date)}` : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={item.status}
                    onChange={(e) => updateStatus(item.id, e.target.value as EnquiryStatus)}
                    className="rounded-lg border border-white/15 bg-obsidian-950 px-3 py-1.5 text-xs font-medium capitalize text-titanium-100"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id, item.name)}
                    aria-label="Delete enquiry"
                    className="rounded-lg border border-white/10 p-1.5 text-titanium-400 hover:border-vermilion hover:text-vermilion-hover"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-4 rounded-xl bg-obsidian-900 p-4 text-sm leading-relaxed text-titanium-200">
                {item.message}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-titanium-300">
                <a
                  href={`tel:${formatPhoneForTel(item.phone)}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-titanium-100 hover:text-vermilion-hover"
                >
                  <Phone className="h-3.5 w-3.5 text-vermilion" />
                  {item.phone}
                </a>
                <a
                  href={formatWhatsAppUrl(
                    item.phone,
                    `Hi ${item.name}, thank you for contacting MG Entertainment regarding your enquiry.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-emerald-300 hover:text-emerald-200"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp Reply
                </a>
                {item.email && <span className="text-titanium-400">{item.email}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
