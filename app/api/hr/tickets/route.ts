import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const companyId = searchParams.get('companyId');
  const staffId = searchParams.get('staffId');

  try {
    const supabase = getSupabaseAdmin();
    let query = supabase.from('hr_tickets').select('*');
    if (companyId) query = query.eq('company_id', companyId);
    if (staffId) query = query.eq('staff_id', staffId);

    const { data, error } = await query.order('created_at', { ascending: false });
    if (error) throw error;

    return NextResponse.json({ success: true, tickets: data || [] });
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
    const { companyId, staffId, staffName, type, subject, description, priority } = body;

    if (!companyId || !staffId || !subject) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await (supabase.from('hr_tickets') as any)
      .insert({
        company_id: companyId,
        staff_id: staffId,
        staff_name: staffName,
        type: type || 'HR Issue',
        subject,
        description: description || '',
        priority: priority || 'Medium',
        status: 'Open',
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, ticket: data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to save ticket', fallback: true },
      { status: 200 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status, adminResponse } = body;

    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'Missing id or status' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await (supabase.from('hr_tickets') as any)
      .update({
        status,
        admin_response: adminResponse || null,
        resolved_at: status === 'Resolved' || status === 'Closed' ? new Date().toISOString() : null,
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, ticket: data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to update ticket status', fallback: true },
      { status: 200 }
    );
  }
}
