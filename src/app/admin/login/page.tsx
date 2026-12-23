'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, Loader2, ArrowLeft, Database } from 'lucide-react';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const configured = isSupabaseConfigured();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const supabase = createClient();
    if (!supabase) {
      setError('Supabase environment variables are not configured yet.');
      return;
    }

    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    router.push('/admin');
    router.refresh();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-obsidian-950 px-6 py-12">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-obsidian-900 p-8 shadow-2xl">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-vermilion font-display text-sm font-extrabold text-white">
            MG
          </span>
          <div>
            <h1 className="font-display text-xl font-bold text-titanium-50">
              Client CMS Login
            </h1>
            <p className="text-xs text-titanium-400">MG Entertainment Admin Portal</p>
          </div>
        </div>

        {!configured && (
          <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
            <div className="flex items-center gap-2 font-semibold">
              <Database className="h-4 w-4 shrink-0" />
              Supabase not connected yet
            </div>
            <p className="mt-1.5 text-amber-100/80">
              Copy <code>.env.example</code> to <code>.env.local</code>, add your{' '}
              <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>,
              run <code>supabase/migrations/001_initial_schema.sql</code>, and create your admin
              user to unlock the dashboard.
            </p>
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-7 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@mgentertainment.in"
              className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-titanium-50 placeholder:text-titanium-500 focus:border-vermilion focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-titanium-50 placeholder:text-titanium-500 focus:border-vermilion focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-vermilion/40 bg-vermilion-soft px-3 py-2 text-xs text-red-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !configured}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-vermilion px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-vermilion-hover disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" />
                Sign In to Dashboard
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-titanium-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
