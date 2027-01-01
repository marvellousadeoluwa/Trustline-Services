// Trustline HR Center Client & State Management
// Supports Multi-tenant customized subdomains, HR Admin auto-provisioning, and staff profiles.

export interface CompanyTenant {
  id: string;
  name: string;
  subdomain: string;
  industry: string;
  companySize: string;
  adminEmail: string;
  adminName: string;
  createdAt: string;
}

export interface StaffProfile {
  id: string;
  companyId: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  salary: number; // Gross Monthly in NGN (₦)
  status: 'Active' | 'Onboarding' | 'Suspended' | 'Terminated';
  taxState: string;
  pensionPin?: string;
  nhfNumber?: string;
  startDate: string;
  createdAt: string;
}

export interface HrAuthSession {
  user: {
    id: string;
    email: string;
    name: string;
    role: 'admin' | 'staff';
  };
  company: CompanyTenant;
  token?: string;
}

const RESERVED_SUBDOMAINS = new Set([
  'about',
  'admin',
  'api',
  'app',
  'auth',
  'blog',
  'compliance',
  'dashboard',
  'hr',
  'hrcenter',
  'login',
  'mail',
  'people-shield',
  'portal',
  'privacy',
  'recruitment',
  'root',
  'signup',
  'status',
  'support',
  'terms',
  'test',
  'verify',
  'www',
]);

export function sanitizeSubdomain(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/--+/g, '-')
    .replace(/^-|-$/g, '');
}

export function validateSubdomain(subdomain: string): { valid: boolean; error?: string } {
  const clean = sanitizeSubdomain(subdomain);
  if (!clean) return { valid: false, error: 'Subdomain is required.' };
  if (clean.length < 3) return { valid: false, error: 'Subdomain must be at least 3 characters.' };
  if (clean.length > 30) return { valid: false, error: 'Subdomain cannot exceed 30 characters.' };
  if (RESERVED_SUBDOMAINS.has(clean)) {
    return { valid: false, error: `"${clean}" is a reserved system subdomain.` };
  }
  return { valid: true };
}

/**
 * Calculates statutory deductions under Nigerian tax laws:
 * - Employee Pension: 8% of gross/emoluments (PRA 2014)
 * - Employer Pension: 10% of gross/emoluments (PRA 2014)
 * - NHF: 2.5% of basic salary (~1.25% of gross)
 * - PAYE: PITA graduated tax bands with Consolidated Relief Allowance (CRA)
 */
export function calculateNigerianPayroll(grossMonthlySalary: number) {
  const gross = Math.max(0, grossMonthlySalary);
  const employeePension = Math.round(gross * 0.08);
  const employerPension = Math.round(gross * 0.10);
  const nhf = Math.round(gross * 0.015); // ~1.5% statutory estimate

  // Annualized computation for statutory Consolidated Relief Allowance (CRA)
  const annualGross = gross * 12;
  const craBase = Math.max(200000, annualGross * 0.01);
  const cra = craBase + annualGross * 0.20;
  const taxableAnnualIncome = Math.max(0, annualGross - cra - (employeePension * 12) - (nhf * 12));

  // Graduated PITA Bands:
  // First 300k @ 7%, Next 300k @ 11%, Next 500k @ 15%, Next 500k @ 19%, Next 1.6M @ 21%, Above 3.2M @ 24%
  let remaining = taxableAnnualIncome;
  let annualTax = 0;

  const bands = [
    { limit: 300000, rate: 0.07 },
    { limit: 300000, rate: 0.11 },
    { limit: 500000, rate: 0.15 },
    { limit: 500000, rate: 0.19 },
    { limit: 1600000, rate: 0.21 },
    { limit: Infinity, rate: 0.24 },
  ];

  for (const band of bands) {
    if (remaining <= 0) break;
    const taxableInBand = Math.min(remaining, band.limit);
    annualTax += taxableInBand * band.rate;
    remaining -= taxableInBand;
  }

  // Minimum tax rule (1% of gross income if computed tax is lower)
  const minAnnualTax = annualGross * 0.01;
  annualTax = Math.max(annualTax, minAnnualTax);
  const monthlyPaye = Math.round(annualTax / 12);

  const totalDeductions = employeePension + nhf + monthlyPaye;
  const netPay = Math.max(0, gross - totalDeductions);

  return {
    grossMonthly: gross,
    employeePension,
    employerPension,
    nhf,
    monthlyPaye,
    totalDeductions,
    netPay,
  };
}

// Default Seed Demo Company
const SEED_COMPANY: CompanyTenant = {
  id: 'c0a80101-0000-0000-0000-000000000001',
  name: 'Apex Growth Logistics Ltd',
  subdomain: 'apex',
  industry: 'Logistics & Supply Chain',
  companySize: '10 - 50 staff',
  adminEmail: 'hr@apexlogistics.ng',
  adminName: 'Adeola Adeleke',
  createdAt: '2026-01-15T09:00:00Z',
};

const SEED_STAFF: StaffProfile[] = [
  {
    id: 's01',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    name: 'Adeola Adeleke',
    email: 'hr@apexlogistics.ng',
    phone: '+234 803 234 5678',
    role: 'HR & People Operations Lead',
    department: 'People Operations',
    employmentType: 'Full-time',
    salary: 650000,
    status: 'Active',
    taxState: 'Lagos (LIRS)',
    pensionPin: 'PEN1009823451',
    nhfNumber: 'NHF-7890123',
    startDate: '2024-03-01',
    createdAt: '2024-03-01T10:00:00Z',
  },
  {
    id: 's02',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    name: 'Chukwuma Obi',
    email: 'c.obi@apexlogistics.ng',
    phone: '+234 812 345 6789',
    role: 'Head of Fleet Operations',
    department: 'Operations',
    employmentType: 'Full-time',
    salary: 550000,
    status: 'Active',
    taxState: 'Lagos (LIRS)',
    pensionPin: 'PEN1008765432',
    nhfNumber: 'NHF-7890124',
    startDate: '2024-05-15',
    createdAt: '2024-05-15T10:00:00Z',
  },
  {
    id: 's03',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    name: 'Fatima Aliyu',
    email: 'f.aliyu@apexlogistics.ng',
    phone: '+234 809 876 5432',
    role: 'Senior Finance & Tax Officer',
    department: 'Finance',
    employmentType: 'Full-time',
    salary: 480000,
    status: 'Active',
    taxState: 'Ogun (OGIRS)',
    pensionPin: 'PEN1007654321',
    nhfNumber: 'NHF-7890125',
    startDate: '2024-08-01',
    createdAt: '2024-08-01T10:00:00Z',
  },
  {
    id: 's04',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    name: 'Tunde Bakare',
    email: 't.bakare@apexlogistics.ng',
    phone: '+234 815 678 9012',
    role: 'Systems & Logistics Dispatcher',
    department: 'Operations',
    employmentType: 'Full-time',
    salary: 280000,
    status: 'Onboarding',
    taxState: 'Lagos (LIRS)',
    startDate: '2026-09-01',
    createdAt: '2026-09-01T10:00:00Z',
  },
];

// ─── Extended Storage Keys ─────────────────────────────────────────────────────

const STORAGE_KEYS = {
  COMPANIES: 'trustline_hr_companies',
  STAFF: 'trustline_hr_staff',
  SESSION: 'trustline_hr_session',
  PAYROLL_RUNS: 'trustline_hr_payroll_runs',
  LEAVE_REQUESTS: 'trustline_hr_leave_requests',
  NOTICES: 'trustline_hr_notices',
  POLICIES: 'trustline_hr_policies',
};

// Client-side state persistence
export const HrStore = {
  getCompanies(): CompanyTenant[] {
    if (typeof window === 'undefined') return [SEED_COMPANY];
    try {
      const data = localStorage.getItem(STORAGE_KEYS.COMPANIES);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify([SEED_COMPANY]));
        return [SEED_COMPANY];
      }
      return JSON.parse(data);
    } catch {
      return [SEED_COMPANY];
    }
  },

  findCompanyBySubdomain(subdomain: string): CompanyTenant | undefined {
    const clean = sanitizeSubdomain(subdomain);
    return this.getCompanies().find((c) => c.subdomain === clean);
  },

  async fetchCompanyBySubdomain(subdomain: string): Promise<CompanyTenant | undefined> {
    const clean = sanitizeSubdomain(subdomain);
    const local = this.findCompanyBySubdomain(clean);
    if (local) return local;
    if (typeof window === 'undefined' || !clean) return undefined;

    try {
      const res = await fetch(`/api/hr/company?subdomain=${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (data?.success && data?.company) {
        const mapped: CompanyTenant = {
          id: data.company.id,
          name: data.company.name,
          subdomain: data.company.subdomain,
          industry: data.company.industry || 'General Business',
          companySize: data.company.company_size || '10 - 50 staff',
          adminEmail: data.company.admin_email || '',
          adminName: data.company.admin_name || 'HR Admin',
          createdAt: data.company.created_at || new Date().toISOString(),
        };
        const all = this.getCompanies();
        if (!all.some((c) => c.subdomain === mapped.subdomain)) {
          all.push(mapped);
          localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(all));
        }
        return mapped;
      }
    } catch {
      // Offline / sandbox resilience
    }
    return undefined;
  },

  findCompanyById(id: string): CompanyTenant | undefined {
    return this.getCompanies().find((c) => c.id === id);
  },

  registerCompany(data: {
    name: string;
    subdomain: string;
    industry: string;
    companySize: string;
    adminName: string;
    adminEmail: string;
  }): { success: boolean; company?: CompanyTenant; error?: string } {
    const cleanSubdomain = sanitizeSubdomain(data.subdomain);
    const validation = validateSubdomain(cleanSubdomain);
    if (!validation.valid) return { success: false, error: validation.error };

    const companies = this.getCompanies();
    if (companies.some((c) => c.subdomain === cleanSubdomain)) {
      return { success: false, error: `Subdomain "${cleanSubdomain}" is already claimed.` };
    }

    const newCompany: CompanyTenant = {
      id: `comp_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: data.name.trim(),
      subdomain: cleanSubdomain,
      industry: data.industry || 'General Business',
      companySize: data.companySize || '10 - 50 staff',
      adminEmail: data.adminEmail.toLowerCase().trim(),
      adminName: data.adminName.trim(),
      createdAt: new Date().toISOString(),
    };

    companies.push(newCompany);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(companies));
      // Background sync to live Supabase API
      fetch('/api/hr/company', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }).catch(() => {
        // Fallback resilience
      });
    }

    // Auto-create initial Admin staff profile
    const initialAdminStaff: StaffProfile = {
      id: `staff_${Date.now()}`,
      companyId: newCompany.id,
      name: newCompany.adminName,
      email: newCompany.adminEmail,
      phone: '',
      role: 'HR Admin / Primary Lead',
      department: 'Executive / HR',
      employmentType: 'Full-time',
      salary: 0,
      status: 'Active',
      taxState: 'Lagos (LIRS)',
      startDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    };

    this.saveStaffProfile(initialAdminStaff);

    // Auto-sign in the new company admin
    const session: HrAuthSession = {
      user: {
        id: `usr_${Date.now()}`,
        email: newCompany.adminEmail,
        name: newCompany.adminName,
        role: 'admin',
      },
      company: newCompany,
    };
    this.saveSession(session);

    return { success: true, company: newCompany };
  },

  getStaff(companyId?: string): StaffProfile[] {
    if (typeof window === 'undefined') return companyId ? SEED_STAFF.filter((s) => s.companyId === companyId) : SEED_STAFF;
    try {
      const data = localStorage.getItem(STORAGE_KEYS.STAFF);
      let staffList: StaffProfile[] = data ? JSON.parse(data) : [];
      if (!staffList.length) {
        staffList = SEED_STAFF;
        localStorage.setItem(STORAGE_KEYS.STAFF, JSON.stringify(staffList));
      }
      return companyId ? staffList.filter((s) => s.companyId === companyId) : staffList;
    } catch {
      return SEED_STAFF;
    }
  },

  saveStaffProfile(profile: StaffProfile): StaffProfile {
    const all = this.getStaff();
    const existingIndex = all.findIndex((s) => s.id === profile.id);
    if (existingIndex >= 0) {
      all[existingIndex] = profile;
    } else {
      all.unshift(profile);
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.STAFF, JSON.stringify(all));
      // Background sync to live Supabase API
      fetch('/api/hr/staff', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      }).catch(() => {
        // Fallback resilience
      });
    }
    return profile;
  },

  deleteStaff(id: string): boolean {
    const all = this.getStaff();
    const filtered = all.filter((s) => s.id !== id);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.STAFF, JSON.stringify(filtered));
      // Background sync delete to live Supabase API
      fetch(`/api/hr/staff?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      }).catch(() => {
        // Fallback resilience
      });
    }
    return true;
  },

  saveCompany(company: CompanyTenant): CompanyTenant {
    const all = this.getCompanies();
    const idx = all.findIndex((c) => c.id === company.id);
    if (idx >= 0) {
      all[idx] = company;
    } else {
      all.unshift(company);
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(all));
      fetch('/api/hr/company', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(company),
      }).catch(() => {});
    }
    return company;
  },

  deleteCompany(id: string): boolean {
    const filtered = this.getCompanies().filter((c) => c.id !== id);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(filtered));
    }
    return true;
  },

  async syncFromSupabase(companyId?: string): Promise<void> {
    if (typeof window === 'undefined') return;
    try {
      const url = companyId ? `/api/hr/staff?companyId=${encodeURIComponent(companyId)}` : '/api/hr/staff';
      const res = await fetch(url);
      const data = await res.json();
      if (data?.success && Array.isArray(data.staff) && data.staff.length > 0) {
        const mapped: StaffProfile[] = data.staff.map((s: any) => ({
          id: s.id,
          companyId: s.company_id,
          name: s.name,
          email: s.email,
          phone: s.phone || '',
          role: s.role || 'Staff',
          department: s.department || 'General',
          employmentType: s.employment_type || 'Full-time',
          salary: Number(s.salary) || 0,
          status: s.status || 'Active',
          taxState: s.tax_state || 'Lagos (LIRS)',
          pensionPin: s.pension_pin,
          nhfNumber: s.nhf_number,
          startDate: s.start_date || new Date().toISOString().split('T')[0],
          createdAt: s.created_at || new Date().toISOString(),
        }));
        localStorage.setItem(STORAGE_KEYS.STAFF, JSON.stringify(mapped));
      }
    } catch {
      // Offline or network error - retain local storage
    }
  },

  getSession(): HrAuthSession | null {
    if (typeof window === 'undefined') return null;
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (data) return JSON.parse(data);
      // Default to demo session for ease of preview
      const defaultSession: HrAuthSession = {
        user: {
          id: 'u01',
          email: SEED_COMPANY.adminEmail,
          name: SEED_COMPANY.adminName,
          role: 'admin',
        },
        company: SEED_COMPANY,
      };
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(defaultSession));
      return defaultSession;
    } catch {
      return null;
    }
  },

  saveSession(session: HrAuthSession) {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
      // Also write cookie so server middleware can detect active company subdomain
      document.cookie = `trustline_hr_subdomain=${session.company.subdomain}; path=/; max-age=604800; SameSite=Lax`;
    }
  },

  clearSession() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
      document.cookie = 'trustline_hr_subdomain=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    }
  },
};


// ============================================================
// NEW TYPES — HR Center Extended Modules
// ============================================================

export interface PayrollEntry {
  staffId: string;
  staffName: string;
  department: string;
  grossSalary: number;
  employeePension: number;
  employerPension: number;
  nhf: number;
  monthlyPaye: number;
  totalDeductions: number;
  netPay: number;
}

export interface PayrollRun {
  id: string;
  companyId: string;
  period: string; // "YYYY-MM"
  entries: PayrollEntry[];
  totalGross: number;
  totalNet: number;
  totalPaye: number;
  totalPension: number;
  createdAt: string;
}

export type LeaveType = 'Annual' | 'Sick' | 'Maternity' | 'Paternity' | 'Compassionate' | 'Unpaid';
export type LeaveStatus = 'Pending' | 'Approved' | 'Declined';

export interface LeaveRequest {
  id: string;
  companyId: string;
  staffId: string;
  staffName: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  adminNote?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AttendanceRecord {
  id: string;
  companyId: string;
  staffId: string;
  staffName: string;
  date: string; // YYYY-MM-DD
  clockIn?: string; // ISO timestamp
  clockOut?: string; // ISO timestamp
  status: 'Present' | 'Absent' | 'Late' | 'Half-Day' | 'Remote';
  notes?: string;
}

export interface HRNotice {
  id: string;
  companyId: string;
  title: string;
  content: string;
  targetDepartment: string; // department name or 'All'
  isPinned: boolean;
  createdBy: string;
  createdAt: string;
}

export interface HRTicket {
  id: string;
  companyId: string;
  staffId: string;
  staffName: string;
  type: 'Payroll Query' | 'Leave Issue' | 'IT Support' | 'HR Issue' | 'Policy Query' | 'Other';
  subject: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  priority: 'Low' | 'Medium' | 'High';
  createdAt: string;
  resolvedAt?: string;
  adminResponse?: string;
}

export interface CompanyPolicy {
  id: string;
  companyId: string;
  title: string;
  type: 'Leave Policy' | 'Remote Work' | 'Anti-Harassment' | 'Code of Conduct' | 'NDA' | 'IT Policy' | 'General';
  content: string;
  version: string;
  isActive: boolean;
  requiresAcknowledgement: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PolicyAcknowledgement {
  id: string;
  policyId: string;
  staffId: string;
  staffName: string;
  acknowledgedAt: string;
}

// ============================================================
// EXTENDED HrStore — new module storage helpers
// ============================================================

const EXTENDED_KEYS = {
  PAYROLL_RUNS: 'trustline_hr_payroll_runs',
  LEAVE_REQUESTS: 'trustline_hr_leave_requests',
  ATTENDANCE: 'trustline_hr_attendance',
  NOTICES: 'trustline_hr_notices',
  TICKETS: 'trustline_hr_tickets',
  POLICIES: 'trustline_hr_policies',
  ACKNOWLEDGEMENTS: 'trustline_hr_acknowledgements',
};

// ============================================================
// SEED EXTENDED DATA FOR DEMO / INITIAL EXPERIENCES
// ============================================================
const SEED_PAYROLL_RUNS: PayrollRun[] = [
  {
    id: 'pr_2026_10',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    period: '2026-10',
    entries: [
      {
        staffId: 's01',
        staffName: 'Adeola Adeleke',
        department: 'People Operations',
        grossSalary: 650000,
        employeePension: 52000,
        employerPension: 65000,
        nhf: 16250,
        monthlyPaye: 88479,
        totalDeductions: 156729,
        netPay: 493271,
      },
      {
        staffId: 's02',
        staffName: 'Chukwuma Obi',
        department: 'Operations',
        grossSalary: 550000,
        employeePension: 44000,
        employerPension: 55000,
        nhf: 13750,
        monthlyPaye: 69479,
        totalDeductions: 127229,
        netPay: 422771,
      },
      {
        staffId: 's03',
        staffName: 'Fatima Aliyu',
        department: 'Finance',
        grossSalary: 480000,
        employeePension: 38400,
        employerPension: 48000,
        nhf: 12000,
        monthlyPaye: 56179,
        totalDeductions: 106579,
        netPay: 373421,
      },
    ],
    totalGross: 1680000,
    totalNet: 1289463,
    totalPaye: 214137,
    totalPension: 302400,
    createdAt: '2026-10-28T16:00:00Z',
  },
];

const SEED_LEAVES: LeaveRequest[] = [
  {
    id: 'lev_01',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    staffId: 's01',
    staffName: 'Adeola Adeleke',
    type: 'Annual',
    startDate: '2026-12-20',
    endDate: '2026-12-24',
    days: 5,
    reason: 'Year-end family recess and rejuvenation',
    status: 'Approved',
    adminNote: 'Approved. Handover coverage aligned with Chukwuma Obi.',
    createdAt: '2026-11-02T10:00:00Z',
    updatedAt: '2026-11-03T11:00:00Z',
  },
  {
    id: 'lev_02',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    staffId: 's02',
    staffName: 'Chukwuma Obi',
    type: 'Paternity',
    startDate: '2026-11-18',
    endDate: '2026-11-28',
    days: 10,
    reason: 'Newborn delivery care and family support',
    status: 'Pending',
    createdAt: '2026-11-10T08:15:00Z',
  },
];

const SEED_ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'att_01',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    staffId: 's01',
    staffName: 'Adeola Adeleke',
    date: new Date().toISOString().split('T')[0],
    clockIn: '08:24',
    clockOut: '17:30',
    status: 'Present',
    notes: 'Lagos HQ (Victoria Island)',
  },
  {
    id: 'att_02',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    staffId: 's02',
    staffName: 'Chukwuma Obi',
    date: new Date().toISOString().split('T')[0],
    clockIn: '08:45',
    status: 'Remote',
    notes: 'Ikeja Depot Site',
  },
  {
    id: 'att_03',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    staffId: 's03',
    staffName: 'Fatima Aliyu',
    date: new Date().toISOString().split('T')[0],
    clockIn: '09:05',
    status: 'Late',
    notes: 'Lagos HQ (Victoria Island)',
  },
];

const SEED_NOTICES: HRNotice[] = [
  {
    id: 'not_01',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    title: 'FY2026 Operational Strategy & Q1 Townhall',
    content: 'All staff members are invited to our hybrid Q1 kickoff townhall. We will review PenCom compliance milestones, logistics fleet expansion, and new employee health benefits.',
    targetDepartment: 'All',
    isPinned: true,
    createdBy: 'Adeola Adeleke (People Ops)',
    createdAt: '2026-11-01T09:00:00Z',
  },
  {
    id: 'not_02',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    title: 'LIRS Annual Tax Clearance (TCC) Submissions',
    content: 'Please verify your Lagos or Ogun State residential addresses in your profile dossier. Annual PAYE Form H1 schedules are currently being finalized.',
    targetDepartment: 'All',
    isPinned: false,
    createdBy: 'Fatima Aliyu (Finance)',
    createdAt: '2026-11-05T14:30:00Z',
  },
];

const SEED_POLICIES: CompanyPolicy[] = [
  {
    id: 'pol_01',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    title: 'Hybrid Work & Workplace Attendance Guidelines',
    type: 'Remote Work',
    content: 'Guidelines on digital clock-ins, daily core communication hours (9am - 4pm), and hot-desking protocol at our Victoria Island operational center.',
    version: '1.0',
    requiresAcknowledgement: true,
    isActive: true,
    createdAt: '2026-01-01T08:00:00Z',
    updatedAt: '2026-01-01T08:00:00Z',
  },
  {
    id: 'pol_02',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    title: 'Statutory Leave & Nigerian Labour Act Compliance Code',
    type: 'Leave Policy',
    content: 'Details annual leave entitlement (minimum 20 working days), 12-week paid maternity leave, and sick leave medical certification standards under the Nigerian Labour Act.',
    version: '1.0',
    requiresAcknowledgement: true,
    isActive: true,
    createdAt: '2026-01-01T08:00:00Z',
    updatedAt: '2026-01-01T08:00:00Z',
  },
  {
    id: 'pol_03',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    title: 'Nigeria Data Protection Act (NDPA 2023) Staff Privacy Policy',
    type: 'Code of Conduct',
    content: 'Outlines the lawful collection, processing, and strict confidentiality of personnel records and biometric data in compliance with NDPA 2023 statutory mandates.',
    version: '1.0',
    requiresAcknowledgement: true,
    isActive: true,
    createdAt: '2026-01-01T08:00:00Z',
    updatedAt: '2026-01-01T08:00:00Z',
  },
];

const SEED_TICKETS: HRTicket[] = [
  {
    id: 'tkt_01',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    staffId: 's01',
    staffName: 'Adeola Adeleke',
    type: 'Payroll Query',
    subject: 'PAYE Tax Relief on Voluntary Pension Contributions',
    description: 'Could you confirm if the 5% additional voluntary pension contribution is excluded before computing monthly PAYE taxable income?',
    status: 'In Progress',
    priority: 'High',
    adminResponse: 'Under review with Trustline tax advisory team. Will provide updated computation schedule by Friday.',
    createdAt: '2026-11-08T11:20:00Z',
  },
  {
    id: 'tkt_02',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    staffId: 's03',
    staffName: 'Fatima Aliyu',
    type: 'IT Support',
    subject: 'Request for secondary monitor for tax audit reconciliation',
    description: 'Need dual-monitor hardware to cross-verify LIRS and FIRS schedules against payroll ledgers simultaneously.',
    status: 'Resolved',
    priority: 'Medium',
    adminResponse: 'Approved and dispatched via logistics provider. Courier tracking code has been emailed.',
    resolvedAt: '2026-11-09T16:00:00Z',
    createdAt: '2026-11-06T14:10:00Z',
  },
];

const SEED_WALLET: EmployeeWalletRequest[] = [
  {
    id: 'wal_01',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    staffId: 's01',
    staffName: 'Adeola Adeleke',
    type: 'Salary Advance',
    amount: 50000,
    reason: 'Vehicle maintenance and logistics for client site audits',
    status: 'Disbursed',
    createdAt: '2026-11-04T12:00:00Z',
  },
  {
    id: 'wal_02',
    companyId: 'c0a80101-0000-0000-0000-000000000001',
    staffId: 's02',
    staffName: 'Chukwuma Obi',
    type: 'Expense Reimbursement',
    amount: 32500,
    reason: 'Fleet diesel fueling emergency replenishment - Ikeja depot',
    status: 'Pending',
    createdAt: '2026-11-12T15:45:00Z',
  },
];

function getLocalList<T>(key: string, seedFallback?: T[]): T[] {
  if (typeof window === 'undefined') return seedFallback || [];
  try {
    const data = localStorage.getItem(key);
    if (!data) {
      if (seedFallback && seedFallback.length > 0) {
        localStorage.setItem(key, JSON.stringify(seedFallback));
        return seedFallback;
      }
      return [];
    }
    return JSON.parse(data);
  } catch {
    return seedFallback || [];
  }
}

function saveLocalList<T>(key: string, list: T[]): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(list));
  }
}

export const HrExtendedStore = {
  // ---- Payroll Runs ----
  getPayrollRuns(companyId: string): PayrollRun[] {
    const list = getLocalList<PayrollRun>(EXTENDED_KEYS.PAYROLL_RUNS, SEED_PAYROLL_RUNS);
    return list.filter((r) => r.companyId === companyId);
  },
  savePayrollRun(run: PayrollRun): void {
    const all = getLocalList<PayrollRun>(EXTENDED_KEYS.PAYROLL_RUNS, SEED_PAYROLL_RUNS);
    const idx = all.findIndex((r) => r.id === run.id);
    if (idx >= 0) all[idx] = run;
    else all.unshift(run);
    saveLocalList(EXTENDED_KEYS.PAYROLL_RUNS, all);

    if (typeof window !== 'undefined') {
      fetch('/api/hr/payroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(run),
      }).catch(() => { });
    }
  },

  // ---- Leave Requests ----
  getLeaveRequests(companyId: string): LeaveRequest[] {
    const list = getLocalList<LeaveRequest>(EXTENDED_KEYS.LEAVE_REQUESTS, SEED_LEAVES);
    return list.filter((r) => r.companyId === companyId);
  },
  getStaffLeaveRequests(staffId: string): LeaveRequest[] {
    const list = getLocalList<LeaveRequest>(EXTENDED_KEYS.LEAVE_REQUESTS, SEED_LEAVES);
    return list.filter((r) => r.staffId === staffId);
  },
  saveLeaveRequest(req: LeaveRequest): void {
    const all = getLocalList<LeaveRequest>(EXTENDED_KEYS.LEAVE_REQUESTS, SEED_LEAVES);
    const idx = all.findIndex((r) => r.id === req.id);
    if (idx >= 0) all[idx] = req;
    else all.unshift(req);
    saveLocalList(EXTENDED_KEYS.LEAVE_REQUESTS, all);

    if (typeof window !== 'undefined') {
      fetch('/api/hr/leave', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req),
      }).catch(() => { });
    }
  },
  updateLeaveStatus(id: string, status: LeaveStatus, adminNote?: string): void {
    const all = getLocalList<LeaveRequest>(EXTENDED_KEYS.LEAVE_REQUESTS, SEED_LEAVES);
    const idx = all.findIndex((r) => r.id === id);
    if (idx >= 0) {
      all[idx] = { ...all[idx], status, adminNote, updatedAt: new Date().toISOString() };
      saveLocalList(EXTENDED_KEYS.LEAVE_REQUESTS, all);

      if (typeof window !== 'undefined') {
        fetch('/api/hr/leave', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, status, adminNote }),
        }).catch(() => { });
      }
    }
  },
  deleteLeaveRequest(id: string): void {
    const all = getLocalList<LeaveRequest>(EXTENDED_KEYS.LEAVE_REQUESTS, SEED_LEAVES).filter((r) => r.id !== id);
    saveLocalList(EXTENDED_KEYS.LEAVE_REQUESTS, all);

    if (typeof window !== 'undefined') {
      fetch(`/api/hr/leave?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      }).catch(() => { });
    }
  },

  // ---- Attendance ----
  getAttendance(companyId: string, month?: string): AttendanceRecord[] {
    const all = getLocalList<AttendanceRecord>(EXTENDED_KEYS.ATTENDANCE, SEED_ATTENDANCE).filter(
      (r) => r.companyId === companyId
    );
    if (month) return all.filter((r) => r.date.startsWith(month));
    return all;
  },
  saveAttendance(record: AttendanceRecord): void {
    const all = getLocalList<AttendanceRecord>(EXTENDED_KEYS.ATTENDANCE, SEED_ATTENDANCE);
    const idx = all.findIndex((r) => r.id === record.id);
    if (idx >= 0) all[idx] = record;
    else all.unshift(record);
    saveLocalList(EXTENDED_KEYS.ATTENDANCE, all);

    if (typeof window !== 'undefined') {
      fetch('/api/hr/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      }).catch(() => { });
    }
  },

  // ---- Notices ----
  getNotices(companyId: string): HRNotice[] {
    return getLocalList<HRNotice>(EXTENDED_KEYS.NOTICES, SEED_NOTICES)
      .filter((n) => n.companyId === companyId)
      .sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  },
  saveNotice(notice: HRNotice): void {
    const all = getLocalList<HRNotice>(EXTENDED_KEYS.NOTICES, SEED_NOTICES);
    const idx = all.findIndex((n) => n.id === notice.id);
    if (idx >= 0) all[idx] = notice;
    else all.unshift(notice);
    saveLocalList(EXTENDED_KEYS.NOTICES, all);

    if (typeof window !== 'undefined') {
      fetch('/api/hr/notices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(notice),
      }).catch(() => { });
    }
  },
  deleteNotice(id: string): void {
    saveLocalList(
      EXTENDED_KEYS.NOTICES,
      getLocalList<HRNotice>(EXTENDED_KEYS.NOTICES, SEED_NOTICES).filter((n) => n.id !== id)
    );

    if (typeof window !== 'undefined') {
      fetch(`/api/hr/notices?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      }).catch(() => { });
    }
  },

  // ---- HR Tickets ----
  getTickets(companyId: string): HRTicket[] {
    return getLocalList<HRTicket>(EXTENDED_KEYS.TICKETS, SEED_TICKETS).filter(
      (t) => t.companyId === companyId
    );
  },
  saveTicket(ticket: HRTicket): void {
    const all = getLocalList<HRTicket>(EXTENDED_KEYS.TICKETS, SEED_TICKETS);
    const idx = all.findIndex((t) => t.id === ticket.id);
    if (idx >= 0) all[idx] = ticket;
    else all.unshift(ticket);
    saveLocalList(EXTENDED_KEYS.TICKETS, all);

    if (typeof window !== 'undefined') {
      fetch('/api/hr/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ticket),
      }).catch(() => { });
    }
  },
  updateTicketStatus(ticketId: string, status: HRTicket['status'], adminResponse?: string): void {
    const all = getLocalList<HRTicket>(EXTENDED_KEYS.TICKETS, SEED_TICKETS);
    const idx = all.findIndex((t) => t.id === ticketId);
    if (idx >= 0) {
      all[idx] = {
        ...all[idx],
        status,
        adminResponse: adminResponse !== undefined ? adminResponse : all[idx].adminResponse,
        resolvedAt: status === 'Resolved' || status === 'Closed' ? new Date().toISOString() : all[idx].resolvedAt,
      };
      saveLocalList(EXTENDED_KEYS.TICKETS, all);

      if (typeof window !== 'undefined') {
        fetch('/api/hr/tickets', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: ticketId, status, adminResponse }),
        }).catch(() => { });
      }
    }
  },

  // ---- Company-wide Wallet & Expense Claims ----
  getCompanyWalletRequests(companyId: string): EmployeeWalletRequest[] {
    return getLocalList<EmployeeWalletRequest>(EMPLOYEE_KEYS.WALLET, SEED_WALLET).filter(
      (w) => w.companyId === companyId
    );
  },
  updateWalletStatus(requestId: string, status: EmployeeWalletRequest['status']): void {
    const all = getLocalList<EmployeeWalletRequest>(EMPLOYEE_KEYS.WALLET, SEED_WALLET);
    const idx = all.findIndex((w) => w.id === requestId);
    if (idx >= 0) {
      all[idx] = { ...all[idx], status };
      saveLocalList(EMPLOYEE_KEYS.WALLET, all);

      if (typeof window !== 'undefined') {
        fetch('/api/hr/wallet', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: requestId, status }),
        }).catch(() => { });
      }
    }
  },

  // ---- Company-wide Exit & Offboarding Requests ----
  getCompanyExitRequests(companyId: string): ExitRequest[] {
    return getLocalList<ExitRequest>(EMPLOYEE_KEYS.EXIT).filter(
      (e) => e.companyId === companyId
    );
  },
  updateExitStatus(requestId: string, status: ExitRequest['status']): void {
    const all = getLocalList<ExitRequest>(EMPLOYEE_KEYS.EXIT);
    const idx = all.findIndex((e) => e.id === requestId);
    if (idx >= 0) {
      all[idx] = { ...all[idx], status };
      saveLocalList(EMPLOYEE_KEYS.EXIT, all);

      if (typeof window !== 'undefined') {
        fetch('/api/hr/offboarding', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: requestId, status }),
        }).catch(() => { });
      }
    }
  },

  // ---- Policies ----
  getPolicies(companyId: string): CompanyPolicy[] {
    return getLocalList<CompanyPolicy>(EXTENDED_KEYS.POLICIES, SEED_POLICIES).filter(
      (p) => p.companyId === companyId && p.isActive
    );
  },
  savePolicy(policy: CompanyPolicy): void {
    const all = getLocalList<CompanyPolicy>(EXTENDED_KEYS.POLICIES, SEED_POLICIES);
    const idx = all.findIndex((p) => p.id === policy.id);
    if (idx >= 0) all[idx] = policy;
    else all.unshift(policy);
    saveLocalList(EXTENDED_KEYS.POLICIES, all);

    if (typeof window !== 'undefined') {
      fetch('/api/hr/policies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(policy),
      }).catch(() => { });
    }
  },

  // ---- Policy Acknowledgements ----
  getAcknowledgements(policyId: string): PolicyAcknowledgement[] {
    return getLocalList<PolicyAcknowledgement>(EXTENDED_KEYS.ACKNOWLEDGEMENTS).filter(
      (a) => a.policyId === policyId
    );
  },
  saveAcknowledgement(ack: PolicyAcknowledgement): void {
    const all = getLocalList<PolicyAcknowledgement>(EXTENDED_KEYS.ACKNOWLEDGEMENTS);
    const idx = all.findIndex((a) => a.id === ack.id);
    if (idx >= 0) all[idx] = ack;
    else all.unshift(ack);
    saveLocalList(EXTENDED_KEYS.ACKNOWLEDGEMENTS, all);
  },

  // ---- Leave balance helper ----
  getAnnualLeaveBalance(staffId: string, year: string): number {
    const DEFAULT_ANNUAL_DAYS = 20; // Nigerian Labour Act minimum
    const used = getLocalList<LeaveRequest>(EXTENDED_KEYS.LEAVE_REQUESTS)
      .filter(
        (r) =>
          r.staffId === staffId &&
          r.type === 'Annual' &&
          r.status === 'Approved' &&
          r.startDate.startsWith(year)
      )
      .reduce((sum, r) => sum + r.days, 0);
    return Math.max(0, DEFAULT_ANNUAL_DAYS - used);
  },

  // ---- Cross-Tenant Super Admin Aggregations ----
  getAllPayrollRuns(): PayrollRun[] {
    return getLocalList<PayrollRun>(EXTENDED_KEYS.PAYROLL_RUNS, SEED_PAYROLL_RUNS);
  },
  getAllLeaveRequests(): LeaveRequest[] {
    return getLocalList<LeaveRequest>(EXTENDED_KEYS.LEAVE_REQUESTS, SEED_LEAVES);
  },
  getAllTickets(): HRTicket[] {
    return getLocalList<HRTicket>(EXTENDED_KEYS.TICKETS, SEED_TICKETS);
  },
  deleteTicket(ticketId: string): void {
    const remaining = getLocalList<HRTicket>(EXTENDED_KEYS.TICKETS, SEED_TICKETS).filter(
      (t) => t.id !== ticketId
    );
    saveLocalList(EXTENDED_KEYS.TICKETS, remaining);
  },
  getAllWalletRequests(): EmployeeWalletRequest[] {
    return getLocalList<EmployeeWalletRequest>(EMPLOYEE_KEYS.WALLET, SEED_WALLET);
  },
  getAllExitRequests(): ExitRequest[] {
    return getLocalList<ExitRequest>(EMPLOYEE_KEYS.EXIT);
  },
};

// ============================================================
// EMPLOYEE PORTAL STATE & AUTH MANAGEMENT
// ============================================================

export interface EmployeeSession {
  employee: StaffProfile;
  company: CompanyTenant;
  loginAt: string;
}

export interface EmployeeWalletRequest {
  id: string;
  companyId: string;
  staffId: string;
  staffName: string;
  type: 'Salary Advance' | 'Expense Reimbursement' | 'Medical Allowance' | 'Travel Stipend';
  amount: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Disbursed' | 'Declined';
  createdAt: string;
}

export interface CompanyAgreement {
  id: string;
  companyId: string;
  staffId: string;
  staffName: string;
  title: string;
  type: 'Employment Contract' | 'Non-Disclosure Agreement (NDA)' | 'Offer Letter' | 'Equipment Agreement';
  status: 'Signed' | 'Pending Signature';
  signedAt?: string;
  documentUrl?: string;
  createdAt: string;
}

export interface ExitRequest {
  id: string;
  companyId: string;
  staffId: string;
  staffName: string;
  resignationDate: string;
  lastWorkingDay: string;
  reason: string;
  feedback?: string;
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Completed';
  createdAt: string;
}

const EMPLOYEE_KEYS = {
  SESSION: 'trustline_hr_employee_session',
  WALLET: 'trustline_hr_wallet_requests',
  AGREEMENTS: 'trustline_hr_agreements',
  EXIT: 'trustline_hr_exit_requests',
};

export const EmployeeStore = {
  getSession(): EmployeeSession | null {
    if (typeof window === 'undefined') return null;
    try {
      const data = localStorage.getItem(EMPLOYEE_KEYS.SESSION);
      if (data) return JSON.parse(data);

      // Default demo employee session (Adeola Adeleke from Apex Logistics)
      const companies = HrStore.getCompanies();
      const demoCompany = companies[0] || SEED_COMPANY;
      const staffList = HrStore.getStaff(demoCompany.id);
      const demoStaff = staffList[0] || SEED_STAFF[0];

      if (demoStaff && demoCompany) {
        const defaultSession: EmployeeSession = {
          employee: demoStaff,
          company: demoCompany,
          loginAt: new Date().toISOString(),
        };
        localStorage.setItem(EMPLOYEE_KEYS.SESSION, JSON.stringify(defaultSession));
        return defaultSession;
      }
      return null;
    } catch {
      return null;
    }
  },

  saveSession(session: EmployeeSession): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(EMPLOYEE_KEYS.SESSION, JSON.stringify(session));
    }
  },

  clearSession(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(EMPLOYEE_KEYS.SESSION);
    }
  },

  login(email: string, subdomain?: string): { success: boolean; session?: EmployeeSession; error?: string } {
    const cleanEmail = email.toLowerCase().trim();
    const companies = HrStore.getCompanies();

    let targetCompany: CompanyTenant | undefined;
    if (subdomain) {
      targetCompany = HrStore.findCompanyBySubdomain(subdomain);
    }

    const allStaff = HrStore.getStaff(targetCompany?.id);
    const matchedEmployee = allStaff.find((s) => s.email.toLowerCase() === cleanEmail);

    if (!matchedEmployee) {
      return {
        success: false,
        error: `No employee profile found for "${cleanEmail}". Contact your HR Administrator.`,
      };
    }

    const company = targetCompany || HrStore.findCompanyById(matchedEmployee.companyId) || companies[0];

    const session: EmployeeSession = {
      employee: matchedEmployee,
      company,
      loginAt: new Date().toISOString(),
    };

    this.saveSession(session);
    return { success: true, session };
  },

  // Wallet / Reimbursements
  getWalletRequests(staffId: string): EmployeeWalletRequest[] {
    return getLocalList<EmployeeWalletRequest>(EMPLOYEE_KEYS.WALLET).filter((w) => w.staffId === staffId);
  },
  saveWalletRequest(req: EmployeeWalletRequest): void {
    const all = getLocalList<EmployeeWalletRequest>(EMPLOYEE_KEYS.WALLET);
    all.unshift(req);
    saveLocalList(EMPLOYEE_KEYS.WALLET, all);
  },

  // Agreements
  getAgreements(staffId: string): CompanyAgreement[] {
    const list = getLocalList<CompanyAgreement>(EMPLOYEE_KEYS.AGREEMENTS).filter((a) => a.staffId === staffId);
    if (list.length === 0) {
      // Seed default contract & NDA for employee preview
      const seedAgreements: CompanyAgreement[] = [
        {
          id: `agr_1_${staffId}`,
          companyId: 'default',
          staffId,
          staffName: 'Employee',
          title: 'Standard Employment Agreement (Indefinite Term)',
          type: 'Employment Contract',
          status: 'Signed',
          signedAt: '2024-03-01T10:00:00Z',
          createdAt: '2024-03-01T09:00:00Z',
        },
        {
          id: `agr_2_${staffId}`,
          companyId: 'default',
          staffId,
          staffName: 'Employee',
          title: 'Mutual Non-Disclosure & Intellectual Property Assignment',
          type: 'Non-Disclosure Agreement (NDA)',
          status: 'Signed',
          signedAt: '2024-03-01T10:05:00Z',
          createdAt: '2024-03-01T09:00:00Z',
        },
      ];
      return seedAgreements;
    }
    return list;
  },

  // Exit requests
  getExitRequests(staffId: string): ExitRequest[] {
    return getLocalList<ExitRequest>(EMPLOYEE_KEYS.EXIT).filter((e) => e.staffId === staffId);
  },
  saveExitRequest(req: ExitRequest): void {
    const all = getLocalList<ExitRequest>(EMPLOYEE_KEYS.EXIT);
    all.unshift(req);
    saveLocalList(EMPLOYEE_KEYS.EXIT, all);
  },
};

