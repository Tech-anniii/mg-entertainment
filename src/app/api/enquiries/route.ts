import { NextResponse } from 'next/server';
import { enquirySchema } from '@/lib/validations';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Please check your enquiry details.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const payload = {
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email || '',
      service_interest: parsed.data.service_interest || '',
      event_date: parsed.data.event_date || null,
      message: parsed.data.message,
      status: 'new' as const,
    };

    const supabase = createServerSupabaseClient();

    if (!supabase) {
      return NextResponse.json({
        success: true,
        mode: 'demo',
        message:
          'Enquiry validated! Connect your Supabase project in .env.local to store submissions live in the /admin dashboard.',
      });
    }

    const { error } = await supabase.from('enquiries').insert(payload);

    if (error) {
      return NextResponse.json(
        { error: 'Unable to submit enquiry right now. Please call or WhatsApp us directly.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      mode: 'live',
      message: 'Thank you! Your enquiry has been received. Our team will reach out shortly.',
    });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
