import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const companyId = searchParams.get('companyId');

  try {
    const supabase = getSupabaseAdmin();
    let query = supabase.from('staff_profiles').select('*');

    if (companyId) {
      query = query.eq('company_id', companyId);
    }

    const { data, error } = await query.order('created_at', { ascending: false });
    if (error) throw error;

    return NextResponse.json({ success: true, staff: data || [] });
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
    const {
      id,
      companyId,
      name,
      email,
      phone,
      role,
      department,
      employmentType,
      salary,
      status,
      taxState,
      pensionPin,
      nhfNumber,
      startDate,
    } = body;

    if (!companyId || !name || !email) {
      return NextResponse.json(
        { success: false, error: 'Missing required staff fields' },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();
    const payload = {
      company_id: companyId,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone || '',
      role: role || 'Staff',
      department: department || 'General',
      employment_type: employmentType || 'Full-time',
      salary: Number(salary) || 0,
      status: status || 'Active',
      tax_state: taxState || 'Lagos (LIRS)',
      pension_pin: pensionPin || null,
      nhf_number: nhfNumber || null,
      start_date: startDate || new Date().toISOString().split('T')[0],
    };

    if (id && !id.startsWith('staff_')) {
      // Update existing record
      const { data, error } = await (supabase.from('staff_profiles') as any)
        .update(payload)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return NextResponse.json({ success: true, staff: data });
    } else {
      // Insert new staff
      const { data, error } = await (supabase.from('staff_profiles') as any)
        .insert(payload)
        .select()
        .single();

      if (error) throw error;
      return NextResponse.json({ success: true, staff: data });
    }
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to save staff profile', fallback: true },
      { status: 200 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ success: false, error: 'Missing staff id' }, { status: 400 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from('staff_profiles').delete().eq('id', id);
    if (error) throw error;
    return NextResponse.json({ success: true, deleted: id });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to delete staff profile', fallback: true },
      { status: 200 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      id,
      companyId,
      name,
      email,
      phone,
      role,
      department,
      employmentType,
      salary,
      status,
      taxState,
      pensionPin,
      nhfNumber,
      startDate,
    } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'Missing staff id' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const payload: Record<string, any> = {};
    if (companyId !== undefined) payload.company_id = companyId;
    if (name !== undefined) payload.name = name.trim();
    if (email !== undefined) payload.email = email.toLowerCase().trim();
    if (phone !== undefined) payload.phone = phone || '';
    if (role !== undefined) payload.role = role;
    if (department !== undefined) payload.department = department;
    if (employmentType !== undefined) payload.employment_type = employmentType;
    if (salary !== undefined) payload.salary = Number(salary) || 0;
    if (status !== undefined) payload.status = status;
    if (taxState !== undefined) payload.tax_state = taxState;
    if (pensionPin !== undefined) payload.pension_pin = pensionPin || null;
    if (nhfNumber !== undefined) payload.nhf_number = nhfNumber || null;
    if (startDate !== undefined) payload.start_date = startDate;

    const { data, error } = await (supabase.from('staff_profiles') as any)
      .update(payload)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, staff: data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to update staff profile', fallback: true },
      { status: 200 }
    );
  }
}
