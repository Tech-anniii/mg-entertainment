import Link from 'next/link';
import { Briefcase, Images, MessageSquareText, Plus, Home, ArrowRight } from 'lucide-react';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { formatDate } from '@/lib/utils';
import type { Enquiry } from '@/types/database';

export const dynamic = 'force-dynamic';

export default async function AdminOverviewPage() {
  const supabase = createServerSupabaseClient();
  if (!supabase) return null;

  const [servicesCount, portfolioCount, enquiriesCount, newEnquiriesCount, recentRes] =
    await Promise.all([
      supabase.from('services').select('id', { count: 'exact', head: true }),
      supabase.from('portfolio').select('id', { count: 'exact', head: true }),
      supabase.from('enquiries').select('id', { count: 'exact', head: true }),
      supabase
        .from('enquiries')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'new'),
      supabase
        .from('enquiries')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5),
    ]);

  const recentEnquiries = (recentRes.data || []) as Enquiry[];

  const cards = [
    {
      label: 'Total Services',
      value: servicesCount.count ?? 0,
      icon: Briefcase,
      href: '/admin/services',
    },
    {
      label: 'Portfolio Items',
      value: portfolioCount.count ?? 0,
      icon: Images,
      href: '/admin/portfolio',
    },
    {
      label: 'Total Enquiries',
      value: enquiriesCount.count ?? 0,
      icon: MessageSquareText,
      href: '/admin/enquiries',
    },
    {
      label: 'New Enquiries',
      value: newEnquiriesCount.count ?? 0,
      icon: MessageSquareText,
      href: '/admin/enquiries',
      accent: true,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-titanium-50">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-titanium-400">
          Manage MG Entertainment services, portfolio gallery, homepage content, and enquiries.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="rounded-2xl border border-white/10 bg-obsidian-850 p-5 transition-colors hover:border-vermilion/50"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-titanium-400">
                  {card.label}
                </span>
                <Icon
                  className={`h-4 w-4 ${card.accent ? 'text-vermilion' : 'text-titanium-400'}`}
                />
              </div>
              <p className="mt-3 font-display text-3xl font-bold text-titanium-50">
                {card.value}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <Link
          href="/admin/homepage"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-obsidian-850 px-5 py-2.5 text-sm font-medium text-titanium-100 hover:border-vermilion"
        >
          <Home className="h-4 w-4 text-vermilion" />
          Edit Hero &amp; Homepage
        </Link>
        <Link
          href="/admin/services"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-obsidian-850 px-5 py-2.5 text-sm font-medium text-titanium-100 hover:border-vermilion"
        >
          <Plus className="h-4 w-4 text-vermilion" />
          Add / Edit Service
        </Link>
        <Link
          href="/admin/portfolio"
          className="inline-flex items-center gap-2 rounded-full bg-vermilion px-5 py-2.5 text-sm font-semibold text-white hover:bg-vermilion-hover"
        >
          <Plus className="h-4 w-4" />
          Upload Portfolio Work
        </Link>
      </div>

      {/* Recent Enquiries */}
      <div className="rounded-2xl border border-white/10 bg-obsidian-850">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-titanium-50">
            Recent Enquiries
          </h2>
          <Link
            href="/admin/enquiries"
            className="inline-flex items-center gap-1 text-xs font-semibold text-vermilion-hover hover:text-white"
          >
            View all
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentEnquiries.length === 0 ? (
          <p className="px-6 py-10 text-center text-sm text-titanium-400">
            No enquiries submitted yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-titanium-400">
                <tr>
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Phone</th>
                  <th className="px-6 py-3">Service</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {recentEnquiries.map((item) => (
                  <tr key={item.id} className="hover:bg-white/[0.02]">
                    <td className="px-6 py-3.5 font-medium text-titanium-50">{item.name}</td>
                    <td className="px-6 py-3.5 text-titanium-300">{item.phone}</td>
                    <td className="px-6 py-3.5 text-titanium-400">
                      {item.service_interest || 'General'}
                    </td>
                    <td className="px-6 py-3.5 text-titanium-400">
                      {formatDate(item.created_at)}
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="rounded-full border border-white/10 bg-obsidian-900 px-2.5 py-1 text-xs capitalize text-titanium-200">
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
