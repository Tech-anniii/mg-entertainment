'use client';

import { CheckCircle2, AlertCircle } from 'lucide-react';

export function NoticeBanner({
  notice,
}: {
  notice: { type: 'success' | 'error'; message: string } | null;
}) {
  if (!notice) return null;

  const isSuccess = notice.type === 'success';
  return (
    <div
      className={`mb-6 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
        isSuccess
          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
          : 'border-vermilion/40 bg-vermilion-soft text-red-200'
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
      ) : (
        <AlertCircle className="h-4 w-4 shrink-0 text-vermilion-hover" />
      )}
      <span>{notice.message}</span>
    </div>
  );
}
