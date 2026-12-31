import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { hasAdminSession } from '@/lib/auth';

export async function GET() {
  if (process.env.NODE_ENV === 'production') {
    const isAdmin = await hasAdminSession();
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const keyToUse = serviceRoleKey || anonKey;

  if (!supabaseUrl || !keyToUse) {
    return NextResponse.json(
      {
        connected: false,
        error: 'Supabase credentials not found in environment variables (.env.local).',
        hint: 'Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to your .env.local',
      },
      { status: 500 }
    );
  }

  // Masked URL for security
  const maskedUrl = supabaseUrl.replace(/https?:\/\/([^.]+).*/, 'https://$1.supabase.co');

  try {
    const supabase = createClient(supabaseUrl, keyToUse, {
      auth: { persistSession: false },
    });

    // Test tables existence
    const [companiesRes, staffRes, waitlistRes] = await Promise.all([
      supabase.from('companies').select('id').limit(1),
      supabase.from('staff_profiles').select('id').limit(1),
      supabase.from('waitlist_signups').select('id').limit(1),
    ]);

    const tablesStatus = {
      companies: !companiesRes.error,
      staff_profiles: !staffRes.error,
      waitlist_signups: !waitlistRes.error,
    };

    const hasAnyTableError = companiesRes.error || staffRes.error || waitlistRes.error;

    return NextResponse.json({
      connected: true,
      url: maskedUrl,
      tables: tablesStatus,
      migrationStatus: hasAnyTableError
        ? 'Pending: Run supabase/migrations/complete_schema.sql in your Supabase SQL editor.'
        : 'All core tables active and verified.',
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        connected: false,
        url: maskedUrl,
        error: err?.message || 'Connection failed',
        hint: 'Check that your Supabase project is active and that your DNS/URL in .env.local is valid.',
        schemaScript: 'supabase/migrations/complete_schema.sql',
      },
      { status: 200 }
    );
  }
}
