import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const companyId = searchParams.get('companyId');

  try {
    const supabase = getSupabaseAdmin();
    let query = supabase.from('payroll_runs').select('*');
    if (companyId) query = query.eq('company_id', companyId);

    const { data, error } = await query.order('created_at', { ascending: false }).limit(24);
    if (error) throw error;
    return NextResponse.json({ success: true, runs: data || [] });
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
    const { companyId, period, entries, totalGross, totalNet, totalPaye, totalPension } = body;

    if (!companyId || !period) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await (supabase.from('payroll_runs') as any)
      .insert({
        company_id: companyId,
        period,
        entries: JSON.stringify(entries || []),
        total_gross: Number(totalGross) || 0,
        total_net: Number(totalNet) || 0,
        total_paye: Number(totalPaye) || 0,
        total_pension: Number(totalPension) || 0,
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, run: data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to save payroll run', fallback: true },
      { status: 200 }
    );
  }
}
