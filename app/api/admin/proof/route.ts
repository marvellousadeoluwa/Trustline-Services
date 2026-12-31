import { NextRequest, NextResponse } from 'next/server';
import { hasAdminSession } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabase/server';
import { DEFAULT_PROOF_CONTENT } from '@/lib/proof-data';

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await (supabase.from('site_proof') as any)
      .select('payload')
      .eq('id', 'default')
      .maybeSingle();

    if (error) throw error;
    return NextResponse.json({
      success: true,
      content: data?.payload || DEFAULT_PROOF_CONTENT,
    });
  } catch {
    return NextResponse.json({
      success: true,
      content: DEFAULT_PROOF_CONTENT,
      fallback: true,
    });
  }
}

export async function POST(req: NextRequest) {
  const ok = await hasAdminSession();
  if (!ok) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const payload = await req.json();
    if (!payload || typeof payload !== 'object') {
      return NextResponse.json({ success: false, error: 'Invalid proof payload' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { error } = await (supabase.from('site_proof') as any).upsert(
      {
        id: 'default',
        payload,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );

    if (error) throw error;
    return NextResponse.json({ success: true, content: payload });
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        error: err?.message || 'Saved locally via ProofStore',
        fallback: true,
      },
      { status: 200 }
    );
  }
}
