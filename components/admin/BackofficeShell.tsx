'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  Building2,
  BookOpen,
  Ticket,
  Mail,
  ShieldCheck,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Award,
} from 'lucide-react';
import {
  HrStore,
  HrExtendedStore,
  CompanyTenant,
  StaffProfile,
  HRTicket,
  PayrollRun,
  EmployeeWalletRequest,
  ExitRequest,
} from '@/lib/hr-center';
import {
  BlogStore,
  BlogPost,
  ConsultationLead,
  NewsletterSubscriber,
} from '@/lib/blog-data';
import {
  ProofStore,
  ProofContent,
  DEFAULT_PROOF_CONTENT,
} from '@/lib/proof-data';
import { WaitlistEntry } from './AdminDashboard';
import BackofficeOverview from './panels/BackofficeOverview';
import BackofficeUsers from './panels/BackofficeUsers';
import BackofficeCompanies from './panels/BackofficeCompanies';
import BackofficeBlog from './panels/BackofficeBlog';
import BackofficeProof from './panels/BackofficeProof';
import BackofficeTickets from './panels/BackofficeTickets';
import BackofficeLeads from './panels/BackofficeLeads';
import BackofficeCompliance from './panels/BackofficeCompliance';
import BackofficeSettings from './panels/BackofficeSettings';

export type BackofficePanel =
  | 'overview'
  | 'users'
  | 'companies'
  | 'blog'
  | 'proof'
  | 'tickets'
  | 'leads'
  | 'compliance'
  | 'settings';

interface BackofficeShellProps {
  initialWaitlist: WaitlistEntry[];
}

const NAV_ITEMS: { panel: BackofficePanel; label: string; Icon: React.FC<{ className?: string }> }[] = [
  { panel: 'overview',   label: 'Overview',           Icon: LayoutDashboard },
  { panel: 'users',      label: 'Users & Staff',      Icon: Users },
  { panel: 'companies',  label: 'Companies',          Icon: Building2 },
  { panel: 'blog',       label: 'Blog CMS',               Icon: BookOpen },
  { panel: 'proof',      label: 'Proof & Testimonials',   Icon: Award },
  { panel: 'tickets',    label: 'Global Tickets',         Icon: Ticket },
  { panel: 'leads',      label: 'Leads & Waitlist',   Icon: Mail },
  { panel: 'compliance', label: 'Payroll & Audit',    Icon: ShieldCheck },
  { panel: 'settings',   label: 'Site Settings',      Icon: Settings },
];

export default function BackofficeShell({ initialWaitlist }: BackofficeShellProps) {
  const [activePanel, setActivePanel] = useState<BackofficePanel>('overview');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Unified Backoffice State
  const [companies, setCompanies] = useState<CompanyTenant[]>([]);
  const [staffList, setStaffList] = useState<StaffProfile[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [tickets, setTickets] = useState<HRTicket[]>([]);
  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>(initialWaitlist || []);
  const [consultations, setConsultations] = useState<ConsultationLead[]>([]);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [payrollRuns, setPayrollRuns] = useState<PayrollRun[]>([]);
  const [walletRequests, setWalletRequests] = useState<EmployeeWalletRequest[]>([]);
  const [exitRequests, setExitRequests] = useState<ExitRequest[]>([]);
  const [proofContent, setProofContent] = useState<ProofContent>(DEFAULT_PROOF_CONTENT);

  const loadAllData = useCallback(() => {
    setCompanies(HrStore.getCompanies());
    setStaffList(HrStore.getStaff());
    setPosts(BlogStore.getPosts(true));
    setTickets(HrExtendedStore.getAllTickets());
    setConsultations(BlogStore.getConsultations());
    setSubscribers(BlogStore.getSubscribers());
    setPayrollRuns(HrExtendedStore.getAllPayrollRuns());
    setWalletRequests(HrExtendedStore.getAllWalletRequests());
    setExitRequests(HrExtendedStore.getAllExitRequests());
    setProofContent(ProofStore.getContent());
  }, []);

  useEffect(() => {
    loadAllData();

    // Opportunistically merge live Supabase records when reachable
    fetch('/api/admin/backoffice')
      .then((res) => res.json())
      .then((data) => {
        if (data?.success && Array.isArray(data.waitlist) && data.waitlist.length > 0) {
          setWaitlist(data.waitlist);
        }
      })
      .catch(() => {});
  }, [loadAllData]);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    window.location.reload();
  };

  const handleNav = (panel: BackofficePanel) => {
    setActivePanel(panel);
    setMobileOpen(false);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[82vh] rounded-3xl border border-slate-200/90 bg-[#F8FAFC] shadow-[0_18px_50px_rgba(0,51,102,0.08)] overflow-hidden">
      {/* Mobile Header Bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-[#001F3F] text-white">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-gold text-trust-blue font-display font-bold flex items-center justify-center text-sm">
            T
          </div>
          <div>
            <p className="font-display font-bold text-sm leading-tight">Trustline Backoffice</p>
            <p className="text-[10px] text-brand-gold font-semibold">Super Admin Console</p>
          </div>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg bg-white/10 text-white"
          aria-label="Toggle Backoffice Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar (Desktop + Mobile Drawer) */}
      <aside
        className={`${
          mobileOpen ? 'flex' : 'hidden'
        } md:flex flex-col bg-[#001F3F] text-white transition-all duration-200 shrink-0 ${
          collapsed ? 'md:w-20' : 'md:w-64'
        }`}
      >
        {/* Brand Masthead */}
        <div
          className={`hidden md:flex items-center justify-between px-4 py-5 border-b border-white/10 ${
            collapsed ? 'justify-center px-2' : ''
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-trust-blue to-brand-gold flex items-center justify-center text-white font-display font-bold text-base shadow-lg shrink-0">
              T
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="font-display font-bold text-sm leading-tight truncate">
                  Trustline Admin
                </p>
                <p className="text-[11px] font-semibold text-brand-gold truncate">
                  Super Backoffice
                </p>
              </div>
            )}
          </div>
          {!collapsed && (
            <button
              onClick={() => setCollapsed(true)}
              className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10"
              title="Collapse sidebar"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        {collapsed && (
          <button
            onClick={() => setCollapsed(false)}
            className="hidden md:flex mx-auto mt-3 p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10"
            title="Expand sidebar"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}

        {/* Nav Links */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map(({ panel, label, Icon }) => {
            const isActive = activePanel === panel;
            return (
              <button
                key={panel}
                onClick={() => handleNav(panel)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
                  isActive
                    ? 'bg-trust-blue text-white shadow-md font-bold ring-1 ring-brand-gold/40'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                } ${collapsed ? 'md:justify-center md:px-0' : ''}`}
                title={collapsed ? label : undefined}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-brand-gold' : 'text-white/70'
                  }`}
                />
                {!collapsed && <span className="truncate">{label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-white/10 space-y-1.5">
          <Link
            href="/"
            className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-white/75 hover:bg-white/10 hover:text-white transition-colors ${
              collapsed ? 'md:justify-center md:px-0' : ''
            }`}
            title="Public Website"
          >
            <ExternalLink className="w-4 h-4 text-brand-gold shrink-0" />
            {!collapsed && <span>Visit Live Site</span>}
          </Link>

          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-300 hover:bg-rose-500/15 hover:text-rose-200 transition-colors ${
              collapsed ? 'md:justify-center md:px-0' : ''
            }`}
            title="Log Out"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 overflow-y-auto">
        {activePanel === 'overview' && (
          <BackofficeOverview
            companies={companies}
            staffList={staffList}
            posts={posts}
            tickets={tickets}
            waitlist={waitlist}
            consultations={consultations}
            subscribers={subscribers}
            payrollRuns={payrollRuns}
            onNavigate={setActivePanel}
          />
        )}

        {activePanel === 'users' && (
          <BackofficeUsers
            companies={companies}
            staffList={staffList}
            onRefresh={loadAllData}
          />
        )}

        {activePanel === 'companies' && (
          <BackofficeCompanies
            companies={companies}
            staffList={staffList}
            onRefresh={loadAllData}
          />
        )}

        {activePanel === 'blog' && (
          <BackofficeBlog posts={posts} onRefresh={loadAllData} />
        )}

        {activePanel === 'proof' && (
          <BackofficeProof proofContent={proofContent} onRefresh={loadAllData} />
        )}

        {activePanel === 'tickets' && (
          <BackofficeTickets
            companies={companies}
            tickets={tickets}
            onRefresh={loadAllData}
          />
        )}

        {activePanel === 'leads' && (
          <BackofficeLeads
            waitlist={waitlist}
            consultations={consultations}
            subscribers={subscribers}
            onRefresh={loadAllData}
          />
        )}

        {activePanel === 'compliance' && (
          <BackofficeCompliance
            companies={companies}
            payrollRuns={payrollRuns}
            walletRequests={walletRequests}
            exitRequests={exitRequests}
            onRefresh={loadAllData}
          />
        )}

        {activePanel === 'settings' && <BackofficeSettings onRefresh={loadAllData} />}
      </div>
    </div>
  );
}
