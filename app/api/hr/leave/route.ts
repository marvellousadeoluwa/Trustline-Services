import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const companyId = searchParams.get('companyId');
  const staffId = searchParams.get('staffId');

  try {
    const supabase = getSupabaseAdmin();
    let query = supabase.from('leave_requests').select('*');
    if (companyId) query = query.eq('company_id', companyId);
    if (staffId) query = query.eq('staff_id', staffId);

    const { data, error } = await query.order('created_at', { ascending: false });
    if (error) throw error;

    return NextResponse.json({ success: true, leaves: data || [] });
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
    const { companyId, staffId, staffName, type, startDate, endDate, days, reason } = body;

    if (!companyId || !staffId || !type || !startDate || !endDate) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await (supabase.from('leave_requests') as any)
      .insert({
        company_id: companyId,
        staff_id: staffId,
        staff_name: staffName,
        type,
        start_date: startDate,
        end_date: endDate,
        days: Number(days) || 1,
        reason: reason || '',
        status: 'Pending',
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, leave: data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to create leave request', fallback: true },
      { status: 200 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status, adminNote } = body;

    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'Missing id or status' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await (supabase.from('leave_requests') as any)
      .update({
        status,
        admin_note: adminNote || null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, leave: data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to update leave status', fallback: true },
      { status: 200 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ success: false, error: 'Missing leave id' }, { status: 400 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from('leave_requests').delete().eq('id', id);
    if (error) throw error;
    return NextResponse.json({ success: true, deleted: id });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to delete leave request', fallback: true },
      { status: 200 }
    );
  }
}
