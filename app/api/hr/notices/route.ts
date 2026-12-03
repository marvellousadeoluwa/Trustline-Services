import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const companyId = searchParams.get('companyId');

  try {
    const supabase = getSupabaseAdmin();
    let query = supabase.from('hr_notices').select('*');
    if (companyId) query = query.eq('company_id', companyId);

    const { data, error } = await query.order('created_at', { ascending: false });
    if (error) throw error;

    return NextResponse.json({ success: true, notices: data || [] });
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
    const { companyId, title, content, department, isPinned, author } = body;

    if (!companyId || !title || !content) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await (supabase.from('hr_notices') as any)
      .insert({
        company_id: companyId,
        title,
        content,
        department: department || 'All Departments',
        is_pinned: !!isPinned,
        author: author || 'HR Admin',
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, notice: data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to post notice', fallback: true },
      { status: 200 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ success: false, error: 'Missing notice id' }, { status: 400 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from('hr_notices').delete().eq('id', id);
    if (error) throw error;
    return NextResponse.json({ success: true, message: 'Notice deleted' });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to delete notice', fallback: true },
      { status: 200 }
    );
  }
}
