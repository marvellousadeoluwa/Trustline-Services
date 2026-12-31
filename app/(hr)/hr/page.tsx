'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Users,
  DollarSign,
  CreditCard,
  FileText,
  CheckCircle2,
  BadgeCheck,
  ShieldCheck,
  Globe,
  LogOut,
} from 'lucide-react';
import {
  HrStore,
  CompanyTenant,
  StaffProfile,
  HrAuthSession,
  calculateNigerianPayroll,
} from '@/lib/hr-center';
import { getMainSiteUrl } from '@/lib/site';
import HrSidebar, { AdminPanel } from '@/components/hr/HrSidebar';
import StaffDirectoryPanel from '@/components/hr/panels/StaffDirectory';
import PayrollPanel from '@/components/hr/panels/PayrollPanel';
import LeavePanel from '@/components/hr/panels/LeavePanel';
import AttendancePanel from '@/components/hr/panels/AttendancePanel';
import NoticeBoardPanel from '@/components/hr/panels/NoticeBoard';
import PoliciesPanel from '@/components/hr/panels/Policies';
import SettingsPanel from '@/components/hr/panels/Settings';
import AdminTickets from '@/components/hr/panels/AdminTickets';
import AdminWallet from '@/components/hr/panels/AdminWallet';
import AdminOffboarding from '@/components/hr/panels/AdminOffboarding';
import GlassOverlay from '@/components/ui/GlassOverlay';

// ─── Dashboard metric cards ───────────────────────────────────────────────────

function DashboardPanel({
  session,
  company,
  staffList,
}: {
  session: HrAuthSession;
  company: CompanyTenant;
  staffList: StaffProfile[];
}) {
  const totalStaffCount = staffList.length;
  const activeStaffCount = staffList.filter((s) => s.status === 'Active').length;
  const totalMonthlyPayroll = staffList.reduce((acc, s) => acc + (Number(s.salary) || 0), 0);
  const totalEstimatedPaye = staffList.reduce(
    (acc, s) => acc + calculateNigerianPayroll(Number(s.salary) || 0).monthlyPaye,
    0,
  );

  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 sm:p-8 shadow-[0_12px_36px_rgba(0,51,102,0.06)]">
        <GlassOverlay variant="light" withRefraction={true} />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-trust-blue/10 text-xs font-semibold text-trust-blue">
              <ShieldCheck className="w-4 h-4 text-brand-gold" />
              NDPR &amp; NDPC Workforce Compliance Active
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-trust-blue">
              Welcome, {session.user.name}
            </h2>
            <p className="text-sm text-trust-blue/80 max-w-2xl leading-relaxed">
              You are managing <strong>{company.name}</strong>'s HR and talent records on{' '}
              <code className="text-xs font-bold text-brand-gold bg-trust-blue/5 px-2 py-0.5 rounded">
                {company.subdomain}.trustlineprofessional.com
              </code>
              . Create employee profiles, monitor PAYE compliance, and administer payroll safely.
            </p>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Total Staff */}
        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm">
          <GlassOverlay variant="light" withRefraction={false} />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-trust-blue/70">
                Total Staff
              </p>
              <h3 className="text-3xl font-display font-bold text-trust-blue mt-1">
                {totalStaffCount}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-trust-blue/10 flex items-center justify-center text-trust-blue">
              <Users className="w-6 h-6" />
            </div>
          </div>
          <p className="text-xs text-trust-blue/70 mt-3 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            {activeStaffCount} Active On Payroll
          </p>
        </div>

        {/* Card 2: Monthly Payroll */}
        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm">
          <GlassOverlay variant="light" withRefraction={false} />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-trust-blue/70">
                Monthly Payroll (Gross)
              </p>
              <h3 className="text-2xl font-display font-bold text-trust-blue mt-1">
                ₦{totalMonthlyPayroll.toLocaleString()}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
          <p className="text-xs text-trust-blue/70 mt-3">Total monthly gross emolument</p>
        </div>

        {/* Card 3: Est. Statutory PAYE */}
        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm">
          <GlassOverlay variant="light" withRefraction={false} />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-trust-blue/70">
                Est. Monthly PAYE
              </p>
              <h3 className="text-2xl font-display font-bold text-trust-blue mt-1">
                ₦{totalEstimatedPaye.toLocaleString()}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-brand-gold/15 text-brand-gold flex items-center justify-center">
              <CreditCard className="w-6 h-6" />
            </div>
          </div>
          <p className="text-xs text-trust-blue/70 mt-3">Tax deductions for LIRS / OGIRS</p>
        </div>

        {/* Card 4: Compliance Status */}
        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm">
          <GlassOverlay variant="light" withRefraction={false} />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-trust-blue/70">
                Statutory Records
              </p>
              <h3 className="text-xl font-display font-bold text-emerald-700 mt-1 flex items-center gap-1.5">
                <BadgeCheck className="w-6 h-6" />
                Audit-Ready
              </h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
          </div>
          <p className="text-xs text-trust-blue/70 mt-3">Aligned with People Shield standards</p>
        </div>
      </div>
    </div>
  );
}

// ─── Top header bar ───────────────────────────────────────────────────────────

function TopHeader({
  company,
  session,
  onLogout,
  onSwitchSubdomain,
}: {
  company: CompanyTenant;
  session: HrAuthSession;
  onLogout: () => void;
  onSwitchSubdomain: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-white/60 shadow-sm">
      <div className="px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Company Tenant Branding */}
          <div className="flex items-center gap-3 pl-10 md:pl-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-trust-blue to-brand-gold flex items-center justify-center text-white font-display font-bold shadow-md text-sm">
              {company.name.charAt(0)}
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-2">
                <h1 className="text-base font-display font-bold text-trust-blue leading-tight">
                  {company.name}
                </h1>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-brand-gold/15 text-brand-gold border border-brand-gold/30">
                  HR Admin
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-trust-blue/70">
                <Globe className="w-3 h-3 text-brand-gold" />
                <span className="font-medium text-trust-blue/80 text-[11px]">
                  {company.subdomain}.trustlineprofessional.com
                </span>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 px-1.5 rounded border border-emerald-200">
                  Active Tenant
                </span>
              </div>
            </div>
          </div>

          {/* Admin Controls */}
          <div className="flex items-center gap-2">
            <Link
              href={`/hr/portal?company=${company.subdomain}`}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-brand-gold/40 text-brand-gold hover:bg-brand-gold/10 transition-colors inline-flex items-center gap-1.5 font-display"
            >
              <span>Employee Portal</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </Link>
            <a
              href={getMainSiteUrl('/')}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-border-grey text-trust-blue hover:bg-white transition-colors hidden sm:inline-flex"
            >
              Website
            </a>
            <button
              onClick={onSwitchSubdomain}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-brand-gold/40 text-brand-gold hover:bg-brand-gold/10 transition-colors hidden sm:inline-flex"
            >
              Switch Subdomain
            </button>
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 transition-colors border border-red-200"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

// ─── Main content router ──────────────────────────────────────────────────────

function PanelRouter({
  activePanel,
  session,
  company,
  staffList,
  refreshStaff,
}: {
  activePanel: AdminPanel;
  session: HrAuthSession;
  company: CompanyTenant;
  staffList: StaffProfile[];
  refreshStaff: (company: CompanyTenant) => void;
}) {
  const sharedProps = {
    company,
    session,
    staffList,
    onStaffChange: () => refreshStaff(company),
  };

  switch (activePanel) {
    case 'dashboard':
      return <DashboardPanel session={session} company={company} staffList={staffList} />;
    case 'staff':
      return <StaffDirectoryPanel company={company} staffList={staffList} onStaffChange={() => refreshStaff(company)} />;
    case 'payroll':
      return <PayrollPanel company={company} staffList={staffList} />;
    case 'leave':
      return <LeavePanel company={company} staffList={staffList} />;
    case 'attendance':
      return <AttendancePanel company={company} staffList={staffList} />;
    case 'tickets':
      return <AdminTickets company={company} staffList={staffList} />;
    case 'wallet':
      return <AdminWallet company={company} staffList={staffList} />;
    case 'offboarding':
      return <AdminOffboarding company={company} staffList={staffList} />;
    case 'notices':
      return <NoticeBoardPanel company={company} session={session} />;
    case 'policies':
      return <PoliciesPanel company={company} />;
    case 'settings':
      return <SettingsPanel company={company} session={session} />;
    default:
      return null;
  }
}

// ─── Inner content (needs useSearchParams) ────────────────────────────────────

function HrCenterDashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const companyQuery = searchParams.get('company');

  const [session, setSession] = useState<HrAuthSession | null>(null);
  const [company, setCompany] = useState<CompanyTenant | null>(null);
  const [staffList, setStaffList] = useState<StaffProfile[]>([]);
  const [activePanel, setActivePanel] = useState<AdminPanel>('staff');

  // Load session and company (with async Supabase fallback for cross-device subdomains)
  useEffect(() => {
    let cancelled = false;

    async function initWorkspace() {
      let currentSession = HrStore.getSession();

      if (companyQuery) {
        const match = await HrStore.fetchCompanyBySubdomain(companyQuery);
        if (match) {
          currentSession = {
            user: {
              id: currentSession?.user?.id || `usr_${Date.now()}`,
              email: match.adminEmail,
              name: match.adminName,
              role: 'admin',
            },
            company: match,
          };
          HrStore.saveSession(currentSession);
        }
      }

      if (cancelled) return;

      if (currentSession) {
        setSession(currentSession);
        setCompany(currentSession.company);
        const staff = HrStore.getStaff(currentSession.company.id);
        setStaffList(staff);

        HrStore.syncFromSupabase(currentSession.company.id).then(() => {
          if (!cancelled && currentSession) {
            const fresh = HrStore.getStaff(currentSession.company.id);
            setStaffList([...fresh]);
          }
        });
      } else {
        router.push('/hr/auth');
      }
    }

    initWorkspace();
    return () => {
      cancelled = true;
    };
  }, [companyQuery, router]);

  const refreshStaff = (comp: CompanyTenant) => {
    const list = HrStore.getStaff(comp.id);
    setStaffList([...list]);
  };

  const handleLogout = () => {
    HrStore.clearSession();
    router.push('/hr/auth');
  };

  // Loading state
  if (!company || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F7FB]">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-trust-blue border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-trust-blue font-semibold">Loading HR Center Workspace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#F4F7FB]">
      {/* ── Sidebar ─────────────────────────────────────────────────────── */}
      <HrSidebar
        activePanel={activePanel}
        onNavigate={setActivePanel}
        companyName={company.name}
        companySubdomain={company.subdomain}
        adminName={session.user.name}
        onLogout={handleLogout}
      />

      {/* ── Main area ───────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen overflow-x-hidden">
        {company.subdomain === 'apex' && (
          <div className="bg-amber-50 border-b border-brand-gold/30 px-4 py-1.5 text-[11px] font-medium text-trust-blue flex flex-wrap items-center justify-between gap-2 pl-14 md:pl-6">
            <span>
              <strong>Prospect Sandbox Preview:</strong> Viewing sample workspace (Apex Growth Logistics Ltd). Data is stored locally in your browser.
            </span>
            <Link href="/hr/auth" className="font-bold text-brand-gold hover:underline shrink-0">
              Register Your Company →
            </Link>
          </div>
        )}

        <TopHeader
          company={company}
          session={session}
          onLogout={handleLogout}
          onSwitchSubdomain={() => router.push('/hr/auth')}
        />

        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <PanelRouter
            activePanel={activePanel}
            session={session}
            company={company}
            staffList={staffList}
            refreshStaff={refreshStaff}
          />
        </main>
      </div>
    </div>
  );
}

// ─── Default export (Suspense wrapper required for useSearchParams) ───────────

export default function HrCenterDashboard() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F7FB] flex items-center justify-center">
          <div className="flex items-center gap-3 text-trust-blue font-semibold">
            <div className="w-5 h-5 border-2 border-trust-blue border-t-transparent rounded-full animate-spin" />
            <span>Loading HR Center workspace...</span>
          </div>
        </div>
      }
    >
      <HrCenterDashboardContent />
    </Suspense>
  );
}
