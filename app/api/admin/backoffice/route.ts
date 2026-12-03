import { NextRequest, NextResponse } from 'next/server';
import { hasAdminSession } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function GET() {
  const ok = await hasAdminSession();
  if (!ok) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const supabase = getSupabaseAdmin();

    const [companiesRes, staffRes, waitlistRes, consultationsRes, ticketsRes] = await Promise.allSettled([
      supabase.from('companies').select('*').order('created_at', { ascending: false }).limit(100),
      supabase.from('staff_profiles').select('*').order('created_at', { ascending: false }).limit(200),
      supabase.from('waitlist_signups').select('*').order('created_at', { ascending: false }).limit(200),
      supabase.from('consultation_requests').select('*').order('created_at', { ascending: false }).limit(100),
      supabase.from('hr_tickets').select('*').order('created_at', { ascending: false }).limit(100),
    ]);

    return NextResponse.json({
      success: true,
      companies: companiesRes.status === 'fulfilled' ? companiesRes.value.data || [] : [],
      staff: staffRes.status === 'fulfilled' ? staffRes.value.data || [] : [],
      waitlist: waitlistRes.status === 'fulfilled' ? waitlistRes.value.data || [] : [],
      consultations: consultationsRes.status === 'fulfilled' ? consultationsRes.value.data || [] : [],
      tickets: ticketsRes.status === 'fulfilled' ? ticketsRes.value.data || [] : [],
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Database unavailable', fallback: true },
      { status: 200 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const ok = await hasAdminSession();
  if (!ok) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { entity, id, status } = body;
    if (!entity || !id) {
      return NextResponse.json({ success: false, error: 'Missing entity or id' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    if (entity === 'consultation') {
      const { data, error } = await (supabase.from('consultation_requests') as any)
        .update({ status })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return NextResponse.json({ success: true, record: data });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Sync fallback active', fallback: true },
      { status: 200 }
    );
  }
}
