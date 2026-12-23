'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Home,
  Briefcase,
  Images,
  MessageSquareText,
  Quote,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { createClient } from '@/lib/supabase/client';

const ADMIN_LINKS = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/admin/homepage', label: 'Homepage', icon: Home },
  { href: '/admin/services', label: 'Services', icon: Briefcase },
  { href: '/admin/portfolio', label: 'Portfolio', icon: Images },
  { href: '/admin/enquiries', label: 'Enquiries', icon: MessageSquareText },
  { href: '/admin/testimonials', label: 'Testimonials', icon: Quote },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export function AdminSidebar({ userEmail }: { userEmail?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push('/admin/login');
    router.refresh();
  };

  const navContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-3 border-b border-white/10 px-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-vermilion font-display text-xs font-extrabold text-white">
          MG
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold text-titanium-50">
            MG Entertainment
          </p>
          <p className="text-[11px] text-titanium-400">Client CMS</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {ADMIN_LINKS.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                active
                  ? 'bg-vermilion text-white'
                  : 'text-titanium-300 hover:bg-white/5 hover:text-white'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-white/10 p-3">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium text-titanium-300 transition-colors hover:bg-white/5 hover:text-white"
        >
          <span>View Public Site</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
        {userEmail && (
          <p className="truncate px-3.5 text-[11px] text-titanium-500">{userEmail}</p>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-titanium-300 transition-colors hover:bg-vermilion-soft hover:text-vermilion-hover"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="flex h-16 items-center justify-between border-b border-white/10 bg-obsidian-950 px-4 lg:hidden">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-vermilion font-display text-xs font-extrabold text-white">
            MG
          </span>
          <span className="font-display text-sm font-bold text-titanium-50">Client CMS</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-titanium-100"
          aria-label="Toggle admin menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 bg-obsidian-950 shadow-2xl">{navContent}</div>
          <button
            type="button"
            className="flex-1 bg-black/60"
            onClick={() => setMobileOpen(false)}
            aria-label="Close admin menu"
          />
        </div>
      )}

      <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-obsidian-950 lg:block">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>
    </>
  );
}
