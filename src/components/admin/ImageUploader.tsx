'use client';

import { useState, useRef } from 'react';
import { UploadCloud, Loader2, X, CheckCircle2 } from 'lucide-react';
import { optimizeImageToWebP } from '@/lib/image-optimizer';
import { createClient } from '@/lib/supabase/client';
import { formatFileSize } from '@/lib/utils';

interface ImageUploaderProps {
  label: string;
  folder: 'hero' | 'services' | 'portfolio' | 'branding';
  value: string;
  onChange: (url: string) => void;
  maxWidth?: number;
  helperText?: string;
}

export function ImageUploader({
  label,
  folder,
  value,
  onChange,
  maxWidth = 1600,
  helperText = 'Auto-resized and converted to WebP before upload to minimize bandwidth.',
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [stats, setStats] = useState('');

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    setStats('');

    const supabase = createClient();
    if (!supabase) {
      setError('Supabase is not configured yet. Add credentials in .env.local.');
      return;
    }

    try {
      setUploading(true);
      const optimized = await optimizeImageToWebP(file, { maxWidth, quality: 0.8 });
      const uniquePath = `${folder}/${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}-${optimized.file.name}`;

      const { error: uploadError } = await supabase.storage
        .from('media')
        .upload(uniquePath, optimized.file, {
          contentType: optimized.file.type,
          cacheControl: '31536000',
          upsert: false,
        });

      if (uploadError) {
        setError(uploadError.message);
        return;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from('media').getPublicUrl(uniquePath);

      onChange(publicUrl);
      setStats(
        `Optimized ${formatFileSize(optimized.originalSize)} → ${formatFileSize(
          optimized.optimizedSize
        )} (WebP)`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div>
      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
        {label}
      </label>

      <div className="rounded-xl border border-white/10 bg-obsidian-900 p-4">
        {value ? (
          <div className="relative mb-3 overflow-hidden rounded-lg border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt={label}
              className="max-h-48 w-full object-cover"
            />
            <button
              type="button"
              onClick={() => {
                onChange('');
                setStats('');
              }}
              aria-label="Remove image"
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-white hover:bg-vermilion"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => handleFile(e.target.files?.[0])}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-obsidian-800 px-4 py-2 text-xs font-semibold text-titanium-100 transition-colors hover:border-vermilion hover:text-white disabled:opacity-60"
          >
            {uploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Optimizing &amp; Uploading...
              </>
            ) : (
              <>
                <UploadCloud className="h-4 w-4 text-vermilion" />
                {value ? 'Replace Image' : 'Upload Image'}
              </>
            )}
          </button>
          <span className="text-[11px] text-titanium-500">{helperText}</span>
        </div>

        {stats && (
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {stats}
          </p>
        )}
        {error && <p className="mt-2 text-xs text-vermilion-hover">{error}</p>}
      </div>
    </div>
  );
}
