import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const companyId = searchParams.get('companyId');

  try {
    const supabase = getSupabaseAdmin();
    let query = supabase.from('company_policies').select('*');
    if (companyId) query = query.eq('company_id', companyId);

    const { data, error } = await query.order('created_at', { ascending: false });
    if (error) throw error;

    return NextResponse.json({ success: true, policies: data || [] });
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
    const { companyId, title, category, content, requiresAcknowledgement, effectiveDate } = body;

    if (!companyId || !title || !content) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await (supabase.from('company_policies') as any)
      .insert({
        company_id: companyId,
        title,
        category: category || 'General Operations',
        content,
        requires_acknowledgement: !!requiresAcknowledgement,
        effective_date: effectiveDate || new Date().toISOString().split('T')[0],
        is_active: true,
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, policy: data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to save policy', fallback: true },
      { status: 200 }
    );
  }
}
