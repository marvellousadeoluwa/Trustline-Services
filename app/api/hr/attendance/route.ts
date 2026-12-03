import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const companyId = searchParams.get('companyId');
  const staffId = searchParams.get('staffId');
  const month = searchParams.get('month');

  try {
    const supabase = getSupabaseAdmin();
    let query = supabase.from('attendance_records').select('*');
    if (companyId) query = query.eq('company_id', companyId);
    if (staffId) query = query.eq('staff_id', staffId);

    const { data, error } = await query.order('date', { ascending: false }).limit(60);
    if (error) throw error;

    let records = data || [];
    if (month) records = records.filter((r: any) => r.date?.startsWith(month));

    return NextResponse.json({ success: true, attendance: records });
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
    const { companyId, staffId, staffName, date, clockIn, clockOut, status, location, workMode } = body;

    if (!companyId || !staffId || !date) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await (supabase.from('attendance_records') as any)
      .insert({
        company_id: companyId,
        staff_id: staffId,
        staff_name: staffName,
        date,
        clock_in: clockIn || null,
        clock_out: clockOut || null,
        status: status || 'Present',
        location: location || 'Office',
        work_mode: workMode || 'Office',
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, record: data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to record attendance', fallback: true },
      { status: 200 }
    );
  }
}
