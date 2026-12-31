'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import EmployeeSidebar, { EmployeePanel } from '@/components/hr/portal/EmployeeSidebar';
import EmployeeTopHeader from '@/components/hr/portal/EmployeeTopHeader';
import EmployeeDashboard from '@/components/hr/portal/panels/EmployeeDashboard';
import EmployeeProfile from '@/components/hr/portal/panels/EmployeeProfile';
import EmployeeTeam from '@/components/hr/portal/panels/EmployeeTeam';
import EmployeeNotices from '@/components/hr/portal/panels/EmployeeNotices';
import EmployeeMessaging from '@/components/hr/portal/panels/EmployeeMessaging';
import EmployeeLeaves from '@/components/hr/portal/panels/EmployeeLeaves';
import EmployeeAttendance from '@/components/hr/portal/panels/EmployeeAttendance';
import EmployeeSalaryHistory from '@/components/hr/portal/panels/EmployeeSalaryHistory';
import EmployeeWallet from '@/components/hr/portal/panels/EmployeeWallet';
import EmployeeTickets from '@/components/hr/portal/panels/EmployeeTickets';
import EmployeePolicies from '@/components/hr/portal/panels/EmployeePolicies';
import EmployeeAgreements from '@/components/hr/portal/panels/EmployeeAgreements';
import EmployeeExit from '@/components/hr/portal/panels/EmployeeExit';
import {
  EmployeeSession,
  EmployeeStore,
  HrStore,
} from '@/lib/hr-center';

function EmployeePortalContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPanel = (searchParams.get('panel') as EmployeePanel) || 'dashboard';

  const [session, setSession] = useState<EmployeeSession | null>(null);
  const [activePanel, setActivePanel] = useState<EmployeePanel>(initialPanel);
  const [loading, setLoading] = useState(true);
  const companyQuery = searchParams.get('company');

  useEffect(() => {
    let cancelled = false;

    async function initEmployeePortal() {
      if (companyQuery) {
        await HrStore.fetchCompanyBySubdomain(companyQuery);
      }
      if (cancelled) return;

      const currentSession = EmployeeStore.getSession();
      if (!currentSession) {
        router.push(companyQuery ? `/hr/portal/auth?company=${encodeURIComponent(companyQuery)}` : '/hr/portal/auth');
      } else {
        setSession(currentSession);
        setLoading(false);
      }
    }

    initEmployeePortal();
    return () => {
      cancelled = true;
    };
  }, [router, companyQuery]);

  const handleLogout = () => {
    EmployeeStore.clearSession();
    router.push('/hr/portal/auth');
  };

  const handleProfileUpdate = (updated: EmployeeSession) => {
    setSession({ ...updated });
  };

  if (loading || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-trust-blue border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-semibold text-trust-blue">Loading Employee Portal...</p>
        </div>
      </div>
    );
  }

  const renderPanel = () => {
    switch (activePanel) {
      case 'dashboard':
        return <EmployeeDashboard session={session} onNavigate={setActivePanel} />;
      case 'profile':
        return <EmployeeProfile session={session} onProfileUpdate={handleProfileUpdate} />;
      case 'team':
        return <EmployeeTeam session={session} />;
      case 'notice-board':
        return <EmployeeNotices session={session} />;
      case 'instant-messaging':
        return <EmployeeMessaging session={session} />;
      case 'leaves':
        return <EmployeeLeaves session={session} />;
      case 'attendance':
        return <EmployeeAttendance session={session} />;
      case 'salary-history':
        return <EmployeeSalaryHistory session={session} />;
      case 'wallet':
        return <EmployeeWallet session={session} />;
      case 'tickets':
        return <EmployeeTickets session={session} />;
      case 'policies':
        return <EmployeePolicies session={session} />;
      case 'agreements':
        return <EmployeeAgreements session={session} />;
      case 'company-exit':
        return <EmployeeExit session={session} />;
      default:
        return <EmployeeDashboard session={session} onNavigate={setActivePanel} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#F4F7FB]">
      {/* Sidebar */}
      <EmployeeSidebar
        activePanel={activePanel}
        onNavigate={setActivePanel}
        session={session}
        onLogout={handleLogout}
      />

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {session.company?.subdomain === 'apex' && (
          <div className="bg-amber-50 border-b border-brand-gold/30 px-4 py-1.5 text-[11px] font-medium text-trust-blue flex flex-wrap items-center justify-between gap-2 pl-14 md:pl-6">
            <span>
              <strong>Prospect Sandbox Preview:</strong> Sample Employee Portal ({session.employee.name} @ Apex Growth Logistics Ltd).
            </span>
            <Link href="/hr/auth" className="font-bold text-brand-gold hover:underline shrink-0">
              Deploy Company Workspace →
            </Link>
          </div>
        )}

        <EmployeeTopHeader
          session={session}
          onLogout={handleLogout}
          onNavigateNotice={() => setActivePanel('notice-board')}
        />

        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          {renderPanel()}
        </main>
      </div>
    </div>
  );
}

export default function EmployeePortalPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="w-8 h-8 border-4 border-trust-blue border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <EmployeePortalContent />
    </Suspense>
  );
}

