import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';
import { sanitizeSubdomain, validateSubdomain } from '@/lib/hr-center';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const subdomain = searchParams.get('subdomain');
  const id = searchParams.get('id');

  try {
    const supabase = getSupabaseAdmin();
    let query = supabase.from('companies').select('*');

    if (subdomain) {
      query = query.eq('subdomain', sanitizeSubdomain(subdomain));
      const { data, error } = await query.single();
      if (error && error.code !== 'PGRST116') throw error;
      return NextResponse.json({ success: true, company: data || null });
    }

    if (id) {
      query = query.eq('id', id);
      const { data, error } = await query.single();
      if (error && error.code !== 'PGRST116') throw error;
      return NextResponse.json({ success: true, company: data || null });
    }

    const { data, error } = await query.order('created_at', { ascending: false }).limit(50);
    if (error) throw error;
    return NextResponse.json({ success: true, companies: data || [] });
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
    const { name, subdomain, industry, companySize, adminName, adminEmail } = body;

    const cleanSubdomain = sanitizeSubdomain(subdomain || '');
    const validation = validateSubdomain(cleanSubdomain);
    if (!validation.valid) {
      return NextResponse.json({ success: false, error: validation.error }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();

    // Check if subdomain already exists
    const { data: existing } = await supabase
      .from('companies')
      .select('id')
      .eq('subdomain', cleanSubdomain)
      .maybeSingle();

    if (existing) {
      return NextResponse.json(
        { success: false, error: `Subdomain "${cleanSubdomain}" is already claimed.` },
        { status: 409 }
      );
    }

    // Insert company
    const { data: company, error: compErr } = await (supabase.from('companies') as any)
      .insert({
        name: name.trim(),
        subdomain: cleanSubdomain,
        industry: industry || 'General Business',
        company_size: companySize || '10 - 50 staff',
      })
      .select()
      .single();

    if (compErr) throw compErr;

    // Auto-create initial admin staff profile
    if (company) {
      await (supabase.from('staff_profiles') as any).insert({
        company_id: company.id,
        name: adminName || 'HR Admin',
        email: adminEmail.toLowerCase().trim(),
        role: 'HR Admin / Primary Lead',
        department: 'Executive / HR',
        employment_type: 'Full-time',
        salary: 0,
        status: 'Active',
        tax_state: 'Lagos (LIRS)',
        start_date: new Date().toISOString().split('T')[0],
      });
    }

    return NextResponse.json({ success: true, company });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to register company', fallback: true },
      { status: 200 }
    );
  }
}
