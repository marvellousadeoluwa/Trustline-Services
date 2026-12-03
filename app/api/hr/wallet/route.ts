import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const companyId = searchParams.get('companyId');
  const staffId = searchParams.get('staffId');

  try {
    const supabase = getSupabaseAdmin();
    let query = supabase.from('employee_wallet_requests').select('*');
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
    const { companyId, staffId, staffName, type, amount, reason } = body;

    if (!companyId || !staffId || !amount) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await (supabase.from('employee_wallet_requests') as any)
      .insert({
        company_id: companyId,
        staff_id: staffId,
        staff_name: staffName,
        type: type || 'Salary Advance',
        amount: Number(amount) || 0,
        reason: reason || '',
        status: 'Pending',
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, request: data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to submit wallet request', fallback: true },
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
    const { data, error } = await (supabase.from('employee_wallet_requests') as any)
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
      { success: false, error: err?.message || 'Failed to update wallet request status', fallback: true },
      { status: 200 }
    );
  }
}
