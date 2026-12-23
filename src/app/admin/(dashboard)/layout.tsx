import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createServerSupabaseClient();
  if (!supabase) {
    redirect('/admin/login');
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  const { data: adminRecord } = await supabase
    .from('admin_users')
    .select('id, role')
    .eq('user_id', user.id)
    .maybeSingle();

  if (!adminRecord) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian-950 p-6">
        <div className="max-w-md rounded-2xl border border-vermilion/40 bg-obsidian-900 p-8 text-center">
          <h1 className="font-display text-xl font-bold text-titanium-50">
            Access Pending
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-titanium-300">
            Your account ({user.email}) is signed in, but has not been added to{' '}
            <code className="text-vermilion-hover">public.admin_users</code> yet. Add your user
            UUID in the Supabase SQL Editor to authorize dashboard access.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-obsidian-900 lg:flex-row">
      <AdminSidebar userEmail={user.email} />
      <main className="flex-1 px-5 py-8 sm:px-8 lg:px-10">{children}</main>
    </div>
  );
}
