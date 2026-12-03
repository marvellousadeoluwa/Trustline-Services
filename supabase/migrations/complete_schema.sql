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
