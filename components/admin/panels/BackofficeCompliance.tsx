'use client';

import React from 'react';
import {
  ShieldCheck,
  DollarSign,
  Wallet,
  DoorOpen,
  Building2,
  CheckCircle2,
} from 'lucide-react';
import {
  CompanyTenant,
  PayrollRun,
  EmployeeWalletRequest,
  ExitRequest,
  HrExtendedStore,
} from '@/lib/hr-center';

interface BackofficeComplianceProps {
  companies: CompanyTenant[];
  payrollRuns: PayrollRun[];
  walletRequests: EmployeeWalletRequest[];
  exitRequests: ExitRequest[];
  onRefresh: () => void;
}

function formatNGN(val: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(val);
}

export default function BackofficeCompliance({
  companies,
  payrollRuns,
  walletRequests,
  exitRequests,
  onRefresh,
}: BackofficeComplianceProps) {
  const getCompanyName = (id: string) =>
    companies.find((c) => c.id === id)?.name || 'Tenant Organization';

  const handleWalletAction = (id: string, status: EmployeeWalletRequest['status']) => {
    HrExtendedStore.updateWalletStatus(id, status);
    onRefresh();
  };

  const handleExitAction = (id: string, status: ExitRequest['status']) => {
    HrExtendedStore.updateExitStatus(id, status);
    onRefresh();
  };

  return (
    <div className="p-6 sm:p-8 space-y-8">
      <div>
        <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-brand-gold" />
          Cross-Tenant Payroll &amp; Statutory Oversight
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Monitor certified PAYE/PenCom runs, salary advance requisitions, and Labour Act offboarding filings across all tenants.
        </p>
      </div>

      {/* Section 1: Certified Payroll Runs */}
      <div className="space-y-3">
        <h3 className="text-sm font-display font-bold text-trust-blue flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-brand-gold" />
          Recent Certified Payroll Runs ({payrollRuns.length})
        </h3>

        <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3 font-semibold">Organization</th>
                  <th className="px-4 py-3 font-semibold">Period</th>
                  <th className="px-4 py-3 font-semibold">Staff Count</th>
                  <th className="px-4 py-3 font-semibold">Gross Payroll</th>
                  <th className="px-4 py-3 font-semibold">PAYE Tax</th>
                  <th className="px-4 py-3 font-semibold">PenCom Pool</th>
                  <th className="px-4 py-3 font-semibold">Net Disbursed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {payrollRuns.map((run) => (
                  <tr key={run.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-bold text-trust-blue">
                      {getCompanyName(run.companyId)}
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-600">{run.period}</td>
                    <td className="px-4 py-3 text-slate-600">{run.entries.length} staff</td>
                    <td className="px-4 py-3 font-mono font-semibold text-trust-blue">
                      {formatNGN(run.totalGross)}
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-700">
                      {formatNGN(run.totalPaye)}
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-700">
                      {formatNGN(run.totalPension || 0)}
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-emerald-700">
                      {formatNGN(run.totalNet)}
                    </td>
                  </tr>
                ))}
                {payrollRuns.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-slate-400">
                      No payroll runs certified yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Section 2: Wallet & Advances Oversight */}
      <div className="space-y-3">
        <h3 className="text-sm font-display font-bold text-trust-blue flex items-center gap-2">
          <Wallet className="w-4 h-4 text-brand-gold" />
          Wallet Advances &amp; Reimbursements ({walletRequests.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {walletRequests.map((w) => (
            <div
              key={w.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs space-y-2.5 text-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500">
                    <Building2 className="w-3 h-3 text-brand-gold" />
                    {getCompanyName(w.companyId)}
                  </span>
                  <h4 className="font-bold text-trust-blue mt-0.5">
                    {w.staffName} — {w.type}
                  </h4>
                </div>
                <span className="font-mono font-bold text-sm text-trust-blue">
                  {formatNGN(w.amount)}
                </span>
              </div>
              <p className="text-slate-600">{w.reason}</p>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                  {w.status}
                </span>
                <div className="flex items-center gap-1.5">
                  {w.status === 'Pending' && (
                    <button
                      onClick={() => handleWalletAction(w.id, 'Approved')}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
                    >
                      Approve
                    </button>
                  )}
                  {w.status === 'Approved' && (
                    <button
                      onClick={() => handleWalletAction(w.id, 'Disbursed')}
                      className="px-2.5 py-1 rounded-lg bg-trust-blue text-white font-semibold"
                    >
                      Mark Disbursed
                    </button>
                  )}
                  {w.status !== 'Declined' && w.status !== 'Disbursed' && (
                    <button
                      onClick={() => handleWalletAction(w.id, 'Declined')}
                      className="px-2.5 py-1 rounded-lg border border-rose-200 text-rose-600 font-semibold hover:bg-rose-50"
                    >
                      Decline
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Exit & Offboarding Filings */}
      <div className="space-y-3">
        <h3 className="text-sm font-display font-bold text-trust-blue flex items-center gap-2">
          <DoorOpen className="w-4 h-4 text-brand-gold" />
          Exit &amp; Statutory Offboarding Queue ({exitRequests.length})
        </h3>

        {exitRequests.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center text-xs text-slate-400">
            <CheckCircle2 className="w-7 h-7 text-emerald-500 mx-auto mb-2" />
            No active resignation or offboarding notices across client tenants.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exitRequests.map((ex) => (
              <div
                key={ex.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-trust-blue">{ex.staffName}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 font-bold text-[10px]">
                    {ex.status}
                  </span>
                </div>
                <p className="text-slate-500">
                  {getCompanyName(ex.companyId)} • Last Working Day: {ex.lastWorkingDay}
                </p>
                <p className="text-slate-600">{ex.reason}</p>
                <div className="pt-2 flex justify-end gap-2">
                  <button
                    onClick={() => handleExitAction(ex.id, 'Completed')}
                    className="px-3 py-1 rounded-lg bg-trust-blue text-white font-semibold"
                  >
                    Mark Statutory Clearance Complete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
