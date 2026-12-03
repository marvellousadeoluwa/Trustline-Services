import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const companyId = searchParams.get('companyId');
  const staffId = searchParams.get('staffId');

  try {
    const supabase = getSupabaseAdmin();
    let query = supabase.from('exit_requests').select('*');
    if (companyId) query = query.eq('company_id', companyId);
    if (staffId) query = query.eq('staff_id', staffId);

    const { data, error } = await query.order('created_at', { ascending: false });
    if (error) throw error;

    return NextResponse.json({ success: true, requests: data || [] });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Database unavailable', fallback: true },
      { status: 200 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { companyId, staffId, staffName, resignationDate, lastWorkingDay, reason, feedback } = body;

    if (!companyId || !staffId || !lastWorkingDay) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await (supabase.from('exit_requests') as any)
      .insert({
        company_id: companyId,
        staff_id: staffId,
        staff_name: staffName,
        resignation_date: resignationDate || new Date().toISOString().split('T')[0],
        last_working_day: lastWorkingDay,
        reason: reason || '',
        feedback: feedback || null,
        status: 'Submitted',
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, request: data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to submit exit notice', fallback: true },
      { status: 200 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'Missing id or status' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await (supabase.from('exit_requests') as any)
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, request: data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to update exit request status', fallback: true },
      { status: 200 }
    );
  }
}
