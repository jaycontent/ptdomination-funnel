import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase-admin';
import { deriveTrafficSource } from '@/lib/trafficSource';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TABLE = 'program_waitlist';

/**
 * Program waitlist opt-ins, taken over from the webinar funnels once the
 * webinars stopped running.
 *
 * Deliberately fires NO webhook. The webinar and summit routes forward to
 * Zapier, which creates a GHL contact and drops them into an event sequence
 * with a Zoom link. A waitlist signup must not do that, so this route writes
 * to Supabase and nothing else.
 */
type Payload = {
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  sms_consent?: boolean;
  would_invest?: string | null;
  source_page?: string | null;
  page_path?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_content?: string | null;
  utm_term?: string | null;
};

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const email = (body.email ?? '').trim().toLowerCase();
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: 'A valid email is required' }, { status: 400 });
  }

  const row = {
    first_name: (body.first_name ?? '').trim() || null,
    last_name: (body.last_name ?? '').trim() || null,
    email,
    phone: (body.phone ?? '').trim() || null,
    sms_consent: body.sms_consent ?? false,
    would_invest: (body.would_invest ?? '').trim() || null,
    source_page: (body.source_page ?? '').trim() || null,
    page_path: body.page_path ?? null,
    utm_source: body.utm_source ?? null,
    utm_medium: body.utm_medium ?? null,
    utm_campaign: body.utm_campaign ?? null,
    utm_content: body.utm_content ?? null,
    utm_term: body.utm_term ?? null,
    traffic_source: deriveTrafficSource(body),
  };

  // Unlike the event routes this insert is the whole job, so a failure has to
  // surface: answering 200 would tell the visitor they are on the list when
  // nothing was stored and no webhook exists to pick up the slack.
  try {
    const { error } = await getSupabaseAdmin().from(TABLE).insert(row);
    if (error) {
      console.error('[submit-waitlist] Supabase insert failed:', error.message);
      return NextResponse.json({ error: 'Could not save your details' }, { status: 500 });
    }
  } catch (err) {
    console.error('[submit-waitlist] Supabase client error:', err);
    return NextResponse.json({ error: 'Could not save your details' }, { status: 500 });
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
