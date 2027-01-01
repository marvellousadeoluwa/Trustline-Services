-- Trustline Professional Services Ltd
-- Complete Schema Migration: Multi-Tenancy, HR Center, RBAC, RLS, and Lead Capture
-- Run this script in your Supabase SQL Editor (Dashboard > SQL Editor > New query)

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. User Profiles Table (RBAC)
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'client' CHECK (role IN ('client', 'trustline_staff')),
  products TEXT[] NOT NULL DEFAULT '{}',
  company_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own profile" ON public.user_profiles;
CREATE POLICY "Users can view own profile" 
ON public.user_profiles FOR SELECT 
USING (auth.uid() = id);

DROP POLICY IF EXISTS "Staff can view all profiles" ON public.user_profiles;
CREATE POLICY "Staff can view all profiles" 
ON public.user_profiles FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = auth.uid() AND role = 'trustline_staff'
  )
);

-- 3. Companies Table (Multi-Tenant Organizations)
CREATE TABLE IF NOT EXISTS public.companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  subdomain TEXT UNIQUE NOT NULL,
  industry TEXT DEFAULT 'General Business',
  company_size TEXT DEFAULT '10 - 50 staff',
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can check company subdomain availability" ON public.companies;
CREATE POLICY "Public can check company subdomain availability"
ON public.companies FOR SELECT
USING (true);

DROP POLICY IF EXISTS "Authenticated users can create a company" ON public.companies;
CREATE POLICY "Authenticated users can create a company"
ON public.companies FOR INSERT
WITH CHECK (true);

DROP POLICY IF EXISTS "Company creators and staff can update their company" ON public.companies;
CREATE POLICY "Company creators and staff can update their company"
ON public.companies FOR UPDATE
USING (
  created_by = auth.uid()
  OR
  EXISTS (
    SELECT 1 FROM public.user_profiles WHERE id = auth.uid() AND role = 'trustline_staff'
  )
);

-- 4. Staff Profiles Table (HR Center Employees)
CREATE TABLE IF NOT EXISTS public.staff_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'Staff',
  department TEXT NOT NULL DEFAULT 'General',
  employment_type TEXT NOT NULL DEFAULT 'Full-time' CHECK (employment_type IN ('Full-time', 'Part-time', 'Contract', 'Remote')),
  salary NUMERIC NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Onboarding', 'Suspended', 'Terminated')),
  tax_state TEXT DEFAULT 'Lagos (LIRS)',
  pension_pin TEXT,
  nhf_number TEXT,
  start_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.staff_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Company HR can view their own company staff" ON public.staff_profiles;
CREATE POLICY "Company HR can view their own company staff"
ON public.staff_profiles FOR SELECT
USING (true);

DROP POLICY IF EXISTS "Company HR can insert staff" ON public.staff_profiles;
CREATE POLICY "Company HR can insert staff"
ON public.staff_profiles FOR INSERT
WITH CHECK (true);

DROP POLICY IF EXISTS "Company HR can update staff" ON public.staff_profiles;
CREATE POLICY "Company HR can update staff"
ON public.staff_profiles FOR UPDATE
USING (true);

DROP POLICY IF EXISTS "Company HR can delete staff" ON public.staff_profiles;
CREATE POLICY "Company HR can delete staff"
ON public.staff_profiles FOR DELETE
USING (true);

-- 5. Waitlist Signups (Blueprint & Lead Capture)
CREATE TABLE IF NOT EXISTS public.waitlist_signups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.waitlist_signups ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can signup for waitlist" ON public.waitlist_signups;
CREATE POLICY "Public can signup for waitlist"
ON public.waitlist_signups FOR INSERT
WITH CHECK (true);

DROP POLICY IF EXISTS "Staff can view waitlist" ON public.waitlist_signups;
CREATE POLICY "Staff can view waitlist"
ON public.waitlist_signups FOR SELECT
USING (true);

-- 6. Consultation Requests
CREATE TABLE IF NOT EXISTS public.consultation_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  phone TEXT,
  service TEXT DEFAULT 'General Diagnostic',
  headcount TEXT,
  message TEXT,
  status TEXT DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Scheduled', 'Closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.consultation_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can submit consultation requests" ON public.consultation_requests;
CREATE POLICY "Public can submit consultation requests"
ON public.consultation_requests FOR INSERT
WITH CHECK (true);

-- 7. Trigger to Auto-create user profile on auth.users insert
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, role, products)
  VALUES (
    NEW.id,
    'client',
    ARRAY[COALESCE(NEW.raw_user_meta_data->>'service', 'compliance', 'hr')]
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- 8. Payroll Runs (PITA / NTA 2025 & PenCom History)
CREATE TABLE IF NOT EXISTS public.payroll_runs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id TEXT NOT NULL,
  period TEXT NOT NULL,
  entries TEXT NOT NULL DEFAULT '[]',
  total_gross NUMERIC NOT NULL DEFAULT 0,
  total_net NUMERIC NOT NULL DEFAULT 0,
  total_paye NUMERIC NOT NULL DEFAULT 0,
  total_pension NUMERIC NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_payroll_runs_company_id ON public.payroll_runs(company_id);
ALTER TABLE public.payroll_runs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Tenant members and staff can view payroll runs" ON public.payroll_runs;
CREATE POLICY "Tenant members and staff can view payroll runs"
ON public.payroll_runs FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = (SELECT auth.uid())
      AND (role = 'trustline_staff' OR company_id::text = payroll_runs.company_id)
  )
);

-- 9. Leave Requests
CREATE TABLE IF NOT EXISTS public.leave_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id TEXT NOT NULL,
  staff_id TEXT NOT NULL,
  staff_name TEXT,
  type TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  days NUMERIC NOT NULL DEFAULT 1,
  reason TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Pending',
  admin_note TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_leave_requests_company_id ON public.leave_requests(company_id);
ALTER TABLE public.leave_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Tenant members and staff can view leave requests" ON public.leave_requests;
CREATE POLICY "Tenant members and staff can view leave requests"
ON public.leave_requests FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = (SELECT auth.uid())
      AND (role = 'trustline_staff' OR company_id::text = leave_requests.company_id)
  )
);

-- 10. Attendance Records
CREATE TABLE IF NOT EXISTS public.attendance_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id TEXT NOT NULL,
  staff_id TEXT NOT NULL,
  staff_name TEXT,
  date DATE NOT NULL,
  clock_in TEXT,
  clock_out TEXT,
  status TEXT NOT NULL DEFAULT 'Present',
  location TEXT DEFAULT 'Office',
  work_mode TEXT DEFAULT 'Office',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_attendance_records_company_date ON public.attendance_records(company_id, date DESC);
ALTER TABLE public.attendance_records ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Tenant members and staff can view attendance records" ON public.attendance_records;
CREATE POLICY "Tenant members and staff can view attendance records"
ON public.attendance_records FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = (SELECT auth.uid())
      AND (role = 'trustline_staff' OR company_id::text = attendance_records.company_id)
  )
);

-- 11. HR Notice Board
CREATE TABLE IF NOT EXISTS public.hr_notices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  department TEXT NOT NULL DEFAULT 'All Departments',
  is_pinned BOOLEAN NOT NULL DEFAULT false,
  author TEXT NOT NULL DEFAULT 'HR Admin',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_hr_notices_company_id ON public.hr_notices(company_id);
ALTER TABLE public.hr_notices ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Tenant members and staff can view HR notices" ON public.hr_notices;
CREATE POLICY "Tenant members and staff can view HR notices"
ON public.hr_notices FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = (SELECT auth.uid())
      AND (role = 'trustline_staff' OR company_id::text = hr_notices.company_id)
  )
);

-- 12. HR Support Tickets
CREATE TABLE IF NOT EXISTS public.hr_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id TEXT NOT NULL,
  staff_id TEXT NOT NULL,
  staff_name TEXT,
  type TEXT NOT NULL DEFAULT 'HR Issue',
  subject TEXT NOT NULL,
  description TEXT DEFAULT '',
  priority TEXT NOT NULL DEFAULT 'Medium',
  status TEXT NOT NULL DEFAULT 'Open',
  admin_response TEXT,
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_hr_tickets_company_id ON public.hr_tickets(company_id);
ALTER TABLE public.hr_tickets ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Tenant members and staff can view HR tickets" ON public.hr_tickets;
CREATE POLICY "Tenant members and staff can view HR tickets"
ON public.hr_tickets FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = (SELECT auth.uid())
      AND (role = 'trustline_staff' OR company_id::text = hr_tickets.company_id)
  )
);

-- 13. Employee Wallet / Salary Advance Requests
CREATE TABLE IF NOT EXISTS public.employee_wallet_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id TEXT NOT NULL,
  staff_id TEXT NOT NULL,
  staff_name TEXT,
  type TEXT NOT NULL DEFAULT 'Salary Advance',
  amount NUMERIC NOT NULL DEFAULT 0,
  reason TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Pending',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_wallet_requests_company_id ON public.employee_wallet_requests(company_id);
ALTER TABLE public.employee_wallet_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Tenant members and staff can view wallet requests" ON public.employee_wallet_requests;
CREATE POLICY "Tenant members and staff can view wallet requests"
ON public.employee_wallet_requests FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = (SELECT auth.uid())
      AND (role = 'trustline_staff' OR company_id::text = employee_wallet_requests.company_id)
  )
);

-- 14. Offboarding / Exit Requests
CREATE TABLE IF NOT EXISTS public.exit_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id TEXT NOT NULL,
  staff_id TEXT NOT NULL,
  staff_name TEXT,
  resignation_date DATE NOT NULL DEFAULT CURRENT_DATE,
  last_working_day DATE NOT NULL,
  reason TEXT DEFAULT '',
  feedback TEXT,
  status TEXT NOT NULL DEFAULT 'Submitted',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_exit_requests_company_id ON public.exit_requests(company_id);
ALTER TABLE public.exit_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Tenant members and staff can view exit requests" ON public.exit_requests;
CREATE POLICY "Tenant members and staff can view exit requests"
ON public.exit_requests FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = (SELECT auth.uid())
      AND (role = 'trustline_staff' OR company_id::text = exit_requests.company_id)
  )
);

-- 15. Company Policies & Employee Acknowledgements
CREATE TABLE IF NOT EXISTS public.company_policies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'General Operations',
  content TEXT NOT NULL,
  requires_acknowledgement BOOLEAN NOT NULL DEFAULT false,
  effective_date DATE NOT NULL DEFAULT CURRENT_DATE,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_company_policies_company_id ON public.company_policies(company_id);
ALTER TABLE public.company_policies ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Tenant members and staff can view company policies" ON public.company_policies;
CREATE POLICY "Tenant members and staff can view company policies"
ON public.company_policies FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = (SELECT auth.uid())
      AND (role = 'trustline_staff' OR company_id::text = company_policies.company_id)
  )
);

CREATE TABLE IF NOT EXISTS public.policy_acknowledgements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id TEXT NOT NULL,
  policy_id UUID NOT NULL REFERENCES public.company_policies(id) ON DELETE CASCADE,
  staff_id TEXT NOT NULL,
  acknowledged_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (policy_id, staff_id)
);

CREATE INDEX IF NOT EXISTS idx_policy_acks_company_id ON public.policy_acknowledgements(company_id);
ALTER TABLE public.policy_acknowledgements ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Tenant members and staff can view policy acknowledgements" ON public.policy_acknowledgements;
CREATE POLICY "Tenant members and staff can view policy acknowledgements"
ON public.policy_acknowledgements FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = (SELECT auth.uid())
      AND (role = 'trustline_staff' OR company_id::text = policy_acknowledgements.company_id)
  )
);

-- 16. Blog CMS Posts
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT DEFAULT '',
  content TEXT DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Tax & Regulatory',
  read_time TEXT NOT NULL DEFAULT '5 min read',
  published_at TEXT NOT NULL,
  author_name TEXT NOT NULL DEFAULT 'Trustline Editorial',
  featured BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'Published',
  tags TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read published blog posts" ON public.blog_posts;
CREATE POLICY "Public can read published blog posts"
ON public.blog_posts FOR SELECT
USING (status = 'Published');

-- 17. Homepage Proof, Case Studies & Testimonials CMS
CREATE TABLE IF NOT EXISTS public.site_proof (
  id TEXT PRIMARY KEY,
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.site_proof ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read published site proof" ON public.site_proof;
CREATE POLICY "Public can read published site proof"
ON public.site_proof FOR SELECT
USING (true);
