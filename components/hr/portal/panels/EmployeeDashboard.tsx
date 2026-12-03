'use client';

import React from 'react';
import {
  Calendar,
  Clock,
  DollarSign,
  Briefcase,
  ShieldCheck,
  CheckCircle2,
  Bell,
  ArrowRight,
  TrendingUp,
  FileText,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  EmployeeSession,
  calculateNigerianPayroll,
  HrExtendedStore,
} from '@/lib/hr-center';
import { EmployeePanel } from '../EmployeeSidebar';

interface EmployeeDashboardProps {
  session: EmployeeSession;
  onNavigate: (panel: EmployeePanel) => void;
}

export default function EmployeeDashboard({
  session,
  onNavigate,
}: EmployeeDashboardProps) {
  const { employee, company } = session;
  const currentYear = new Date().getFullYear().toString();
  const leaveBalance = HrExtendedStore.getAnnualLeaveBalance(employee.id, currentYear);
  const pay = calculateNigerianPayroll(Number(employee.salary) || 0);

  const notices = HrExtendedStore.getNotices(company.id).slice(0, 3);
  const recentLeaves = HrExtendedStore.getStaffLeaveRequests(employee.id).slice(0, 3);

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 sm:p-8 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70">
        <GlassOverlay variant="light" withRefraction={true} />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-trust-blue/10 text-xs font-semibold text-trust-blue">
              <ShieldCheck className="w-4 h-4 text-brand-gold" />
              Verified Employee • {employee.department}
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-trust-blue">
              Good day, {employee.name.split(' ')[0]}
            </h2>
            <p className="text-xs sm:text-sm text-trust-blue/80 max-w-xl leading-relaxed">
              Welcome to your <strong>{company.name}</strong> workforce portal. View your monthly payslips, submit leave requests, check in for work, and manage your statutory employee profile.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('attendance')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold shadow hover:bg-trust-blue/90 transition-all"
            >
              <Clock className="w-4 h-4 text-brand-gold" />
              Clock In Today
            </button>
            <button
              onClick={() => onNavigate('leaves')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-trust-blue/20 bg-white/80 text-trust-blue text-xs font-semibold hover:bg-white transition-all shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              Request Leave
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Leave Balance */}
        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm bg-white/70">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-trust-blue/70">
                Annual Leave Balance
              </p>
              <h3 className="text-3xl font-display font-bold text-trust-blue mt-1">
                {leaveBalance} <span className="text-xs font-normal text-trust-blue/60">Days Left</span>
              </h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-trust-blue/10 flex items-center justify-center text-trust-blue">
              <Calendar className="w-6 h-6" />
            </div>
          </div>
          <p className="text-[11px] text-trust-blue/60 mt-3 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Per Nigerian Labour Act standard
          </p>
        </div>

        {/* Card 2: Estimated Net Pay */}
        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm bg-white/70">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-trust-blue/70">
                Est. Monthly Net Pay
              </p>
              <h3 className="text-2xl font-display font-bold text-emerald-700 mt-1">
                ₦{pay.netPay.toLocaleString()}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
          <p className="text-[11px] text-emerald-600 mt-3">
            Gross: ₦{Number(employee.salary).toLocaleString()}
          </p>
        </div>

        {/* Card 3: Pension Savings */}
        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm bg-white/70">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-trust-blue/70">
                Monthly Pension (18%)
              </p>
              <h3 className="text-2xl font-display font-bold text-trust-blue mt-1">
                ₦{(pay.employeePension + pay.employerPension).toLocaleString()}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-brand-gold/15 text-brand-gold flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          <p className="text-[11px] text-trust-blue/60 mt-3">
            Ee: ₦{pay.employeePension.toLocaleString()} | Er: ₦{pay.employerPension.toLocaleString()}
          </p>
        </div>

        {/* Card 4: Employment Details */}
        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm bg-white/70">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-trust-blue/70">
                Employment Status
              </p>
              <h3 className="text-xl font-display font-bold text-trust-blue mt-1 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                {employee.status}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-trust-blue/10 text-trust-blue flex items-center justify-center">
              <Briefcase className="w-6 h-6" />
            </div>
          </div>
          <p className="text-[11px] text-trust-blue/60 mt-3">
            {employee.employmentType} • Joined {employee.startDate}
          </p>
        </div>
      </div>

      {/* Two Columns: Recent Notices & Quick Leave Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Column 1: Company Notice Feed */}
        <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-trust-blue flex items-center gap-2">
              <Bell className="w-4 h-4 text-brand-gold" />
              Latest Company Announcements
            </h3>
            <button
              onClick={() => onNavigate('notice-board')}
              className="text-xs font-semibold text-brand-gold hover:underline flex items-center gap-1"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {notices.length === 0 ? (
              <p className="text-xs text-trust-blue/60 py-6 text-center">
                No active company announcements at this time.
              </p>
            ) : (
              notices.map((n) => (
                <div
                  key={n.id}
                  className="p-3.5 rounded-2xl bg-white/80 border border-white/90 space-y-1 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-trust-blue">{n.title}</span>
                    <span className="text-[10px] text-trust-blue/50">
                      {new Date(n.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs text-trust-blue/70 line-clamp-2">{n.content}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Column 2: Leave & Payslip Quick Access */}
        <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-trust-blue flex items-center gap-2">
              <Calendar className="w-4 h-4 text-brand-gold" />
              Your Leave Applications
            </h3>
            <button
              onClick={() => onNavigate('leaves')}
              className="text-xs font-semibold text-brand-gold hover:underline flex items-center gap-1"
            >
              All leaves <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {recentLeaves.length === 0 ? (
              <div className="py-6 text-center space-y-2">
                <p className="text-xs text-trust-blue/60">No pending or recent leave requests.</p>
                <button
                  onClick={() => onNavigate('leaves')}
                  className="text-xs font-semibold text-trust-blue underline"
                >
                  Apply for scheduled leave →
                </button>
              </div>
            ) : (
              recentLeaves.map((l) => (
                <div
                  key={l.id}
                  className="p-3.5 rounded-2xl bg-white/80 border border-white/90 flex items-center justify-between shadow-sm"
                >
                  <div>
                    <span className="text-xs font-bold text-trust-blue block">
                      {l.type} Leave ({l.days} days)
                    </span>
                    <span className="text-[11px] text-trust-blue/60">
                      {l.startDate} to {l.endDate}
                    </span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      l.status === 'Approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : l.status === 'Declined'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {l.status}
                  </span>
                </div>
              ))
            )}
          </div>

          <div className="pt-2 border-t border-border-grey/50 flex items-center justify-between">
            <span className="text-xs text-trust-blue/70">Need your latest payslip?</span>
            <button
              onClick={() => onNavigate('salary-history')}
              className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-trust-blue text-white shadow hover:bg-trust-blue/90"
            >
              Salary History & Payslips →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

