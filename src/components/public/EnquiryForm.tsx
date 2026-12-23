'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { enquirySchema, type EnquiryFormValues } from '@/lib/validations';
import type { Service } from '@/types/database';

export function EnquiryForm({ services }: { services: Service[] }) {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      service_interest: '',
      event_date: '',
      message: '',
    },
  });

  const onSubmit = async (values: EnquiryFormValues) => {
    setStatus('idle');
    setFeedback('');

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not submit your enquiry. Please try again.');
        return;
      }

      setStatus('success');
      setFeedback(data.message || 'Thank you! We will contact you shortly.');
      reset();
    } catch {
      setStatus('error');
      setFeedback('Network error. Please call or WhatsApp us directly.');
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-2xl border border-white/10 bg-obsidian-850 p-6 sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
            Full Name *
          </label>
          <input
            type="text"
            {...register('name')}
            placeholder="Your name"
            className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-3 text-sm text-titanium-50 placeholder:text-titanium-500 focus:border-vermilion focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-vermilion-hover">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
            Phone Number *
          </label>
          <input
            type="tel"
            {...register('phone')}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-3 text-sm text-titanium-50 placeholder:text-titanium-500 focus:border-vermilion focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-vermilion-hover">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
            Email (Optional)
          </label>
          <input
            type="email"
            {...register('email')}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-3 text-sm text-titanium-50 placeholder:text-titanium-500 focus:border-vermilion focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-vermilion-hover">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
            Event Date (Optional)
          </label>
          <input
            type="date"
            {...register('event_date')}
            className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-3 text-sm text-titanium-50 focus:border-vermilion focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
          Service Needed
        </label>
        <select
          {...register('service_interest')}
          className="w-full rounded-xl border border-white/10 bg-obsidian-900 px-4 py-3 text-sm text-titanium-50 focus:border-vermilion focus:outline-none"
        >
          <option value="">Select a service (optional)</option>
          {services.map((service) => (
            <option key={service.id} value={service.title}>
              {service.title}
            </option>
          ))}
          <option value="Full Event Production">Full Event Production</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-titanium-300">
          Event Details *
        </label>
        <textarea
          rows={4}
          {...register('message')}
          placeholder="Tell us about your venue, expected audience, LED/audio/streaming requirements..."
          className="w-full resize-none rounded-xl border border-white/10 bg-obsidian-900 px-4 py-3 text-sm text-titanium-50 placeholder:text-titanium-500 focus:border-vermilion focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-vermilion-hover">{errors.message.message}</p>
        )}
      </div>

      {status === 'success' && (
        <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <p>{feedback}</p>
        </div>
      )}

      {status === 'error' && (
        <div className="rounded-xl border border-vermilion/40 bg-vermilion-soft p-4 text-sm text-red-200">
          {feedback}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-vermilion px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-vermilion-hover disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Enquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send Enquiry
          </>
        )}
      </button>
    </form>
  );
}
