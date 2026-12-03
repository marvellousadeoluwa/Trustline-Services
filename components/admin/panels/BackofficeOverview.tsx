'use client';

import React from 'react';
import Link from 'next/link';
import {
  Building2,
  Users,
  BookOpen,
  Ticket,
  Mail,
  DollarSign,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Activity,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  CompanyTenant,
  StaffProfile,
  HRTicket,
  PayrollRun,
} from '@/lib/hr-center';
import { BlogPost, ConsultationLead, NewsletterSubscriber } from '@/lib/blog-data';
import { WaitlistEntry } from '../AdminDashboard';
import { BackofficePanel } from '../BackofficeShell';

interface BackofficeOverviewProps {
  companies: CompanyTenant[];
  staffList: StaffProfile[];
  posts: BlogPost[];
  tickets: HRTicket[];
  waitlist: WaitlistEntry[];
  consultations: ConsultationLead[];
  subscribers: NewsletterSubscriber[];
  payrollRuns: PayrollRun[];
  onNavigate: (panel: BackofficePanel) => void;
}

function formatNGN(val: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(val);
}

export default function BackofficeOverview({
  companies,
  staffList,
  posts,
  tickets,
  waitlist,
  consultations,
  subscribers,
  payrollRuns,
  onNavigate,
}: BackofficeOverviewProps) {
  const openTickets = tickets.filter((t) => t.status === 'Open' || t.status === 'In Progress').length;
  const publishedPosts = posts.filter((p) => (p.status || 'Published') === 'Published').length;
  const totalMonthlyPayroll = staffList
    .filter((s) => s.status === 'Active')
    .reduce((sum, s) => sum + (Number(s.salary) || 0), 0);
  const totalLeads = waitlist.length + consultations.length + subscribers.length;

  const stats = [
    {
      label: 'Active Companies',
      value: companies.length,
      sub: 'Multi-tenant workspaces',
      icon: Building2,
      panel: 'companies' as BackofficePanel,
      accent: 'bg-blue-50 text-trust-blue',
    },
    {
      label: 'Total Workforce Users',
      value: staffList.length,
      sub: `${staffList.filter((s) => s.status === 'Active').length} active profiles`,
      icon: Users,
      panel: 'users' as BackofficePanel,
      accent: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Blog Articles',
      value: posts.length,
      sub: `${publishedPosts} live • ${posts.length - publishedPosts} drafts`,
      icon: BookOpen,
      panel: 'blog' as BackofficePanel,
      accent: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'Open Tickets',
      value: openTickets,
      sub: `${tickets.length} total support records`,
      icon: Ticket,
      panel: 'tickets' as BackofficePanel,
      accent: 'bg-rose-50 text-rose-700',
    },
    {
      label: 'Leads & Subscribers',
      value: totalLeads,
      sub: `${consultations.filter((c) => c.status === 'New').length} new consultations`,
      icon: Mail,
      panel: 'leads' as BackofficePanel,
      accent: 'bg-indigo-50 text-indigo-700',
    },
    {
      label: 'Monthly Gross Volume',
      value: formatNGN(totalMonthlyPayroll),
      sub: `${payrollRuns.length} certified payroll runs`,
      icon: DollarSign,
      panel: 'compliance' as BackofficePanel,
      accent: 'bg-teal-50 text-teal-700',
    },
  ];

  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Executive Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 sm:p-8 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/80">
        <GlassOverlay variant="light" withRefraction={true} />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-trust-blue/10 text-xs font-semibold text-trust-blue">
              <ShieldCheck className="w-4 h-4 text-brand-gold" />
              Trustline Super Admin Backoffice • Full Platform Control
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-trust-blue">
              Enterprise Platform Command Center
            </h1>
            <p className="text-xs sm:text-sm text-trust-blue/75 max-w-2xl leading-relaxed">
              Manage all registered client organizations, cross-tenant employee directories, Trustline Journal blog articles, global HR support tickets, and captured client leads from one unified console.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/blog"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-trust-blue hover:border-brand-gold transition-all shadow-xs"
            >
              <span>View Public Blog</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue/90 transition-all shadow-sm"
            >
              <span>Publish New Article</span>
              <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
            </button>
          </div>
        </div>
      </div>

      {/* 6 Platform KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <button
              key={stat.label}
              onClick={() => onNavigate(stat.panel)}
              className="group text-left rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs hover:shadow-md hover:border-brand-gold/70 transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {stat.label}
                  </p>
                  <p className="text-2xl sm:text-3xl font-display font-bold text-trust-blue truncate">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{stat.sub}</p>
                </div>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${stat.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-trust-blue group-hover:text-brand-gold transition-colors">
                <span>Open Management Console</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Two-column Operational Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Open Tickets */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-display font-bold text-trust-blue flex items-center gap-2">
              <Activity className="w-4 h-4 text-brand-gold" />
              Priority Support Queue
            </h3>
            <button
              onClick={() => onNavigate('tickets')}
              className="text-xs font-semibold text-brand-gold hover:underline"
            >
              Manage All →
            </button>
          </div>

          <div className="space-y-2.5">
            {tickets.slice(0, 4).map((t) => (
              <div
                key={t.id}
                className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/70 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-trust-blue truncate">{t.subject}</p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {t.staffName} • {t.type}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                    t.status === 'Resolved' || t.status === 'Closed'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : t.status === 'In Progress'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                  }`}
                >
                  {t.status}
                </span>
              </div>
            ))}
            {tickets.length === 0 && (
              <p className="text-xs text-slate-400 py-6 text-center">No support tickets queued.</p>
            )}
          </div>
        </div>

        {/* Registered Tenant Organizations */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-display font-bold text-trust-blue flex items-center gap-2">
              <Building2 className="w-4 h-4 text-brand-gold" />
              Tenant Organizations
            </h3>
            <button
              onClick={() => onNavigate('companies')}
              className="text-xs font-semibold text-brand-gold hover:underline"
            >
              Manage Companies →
            </button>
          </div>

          <div className="space-y-2.5">
            {companies.slice(0, 4).map((comp) => {
              const memberCount = staffList.filter((s) => s.companyId === comp.id).length;
              return (
                <div
                  key={comp.id}
                  className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/70 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-trust-blue truncate">{comp.name}</p>
                    <p className="text-[11px] text-slate-500 font-mono truncate">
                      {comp.subdomain}.trustlineprofessional.com • {memberCount} staff
                    </p>
                  </div>
                  <Link
                    href={`/hr?company=${comp.subdomain}`}
                    className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-trust-blue hover:border-brand-gold transition-colors shrink-0"
                  >
                    Open HR →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Platform Health Strip */}
      <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-emerald-800 font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Multi-Tenant Isolation, NDPA 2023 Compliance Logs &amp; Blog CMS Active</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <Clock className="w-3.5 h-3.5" />
          <span>Last synced: {new Date().toLocaleTimeString()}</span>
        </div>
      </div>
    </div>
  );
}
