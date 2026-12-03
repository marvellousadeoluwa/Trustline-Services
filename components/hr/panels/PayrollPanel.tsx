'use client';

import React, { useState, useEffect } from 'react';
import {
  DollarSign,
  Download,
  Calendar,
  CheckCircle2,
  FileSpreadsheet,
  History,
  TrendingUp,
  ShieldCheck,
  ChevronDown,
  Building,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  CompanyTenant,
  StaffProfile,
  PayrollRun,
  PayrollEntry,
  HrExtendedStore,
  calculateNigerianPayroll,
} from '@/lib/hr-center';

interface PayrollPanelProps {
  company: CompanyTenant;
  staffList: StaffProfile[];
}

export default function PayrollPanel({ company, staffList }: PayrollPanelProps) {
  // Current month default in format YYYY-MM
  const currentMonth = new Date().toISOString().slice(0, 7);
  const [selectedPeriod, setSelectedPeriod] = useState<string>(currentMonth);
  const [payrollRuns, setPayrollRuns] = useState<PayrollRun[]>([]);
  const [activeTab, setActiveTab] = useState<'current' | 'history'>('current');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Load past payroll runs
  useEffect(() => {
    if (company?.id) {
      const runs = HrExtendedStore.getPayrollRuns(company.id);
      setPayrollRuns(runs);
    }
  }, [company?.id]);

  // Compute live payroll entries for active staff
  const activeStaff = staffList.filter((s) => s.status === 'Active');

  const liveEntries: PayrollEntry[] = activeStaff.map((staff) => {
    const calc = calculateNigerianPayroll(Number(staff.salary) || 0);
    return {
      staffId: staff.id,
      staffName: staff.name,
      department: staff.department,
      grossSalary: Number(staff.salary) || 0,
      employeePension: calc.employeePension,
      employerPension: calc.employerPension,
      nhf: calc.nhf,
      monthlyPaye: calc.monthlyPaye,
      totalDeductions: calc.totalDeductions,
      netPay: calc.netPay,
    };
  });

  const totalGross = liveEntries.reduce((sum, e) => sum + e.grossSalary, 0);
  const totalEePension = liveEntries.reduce((sum, e) => sum + e.employeePension, 0);
  const totalErPension = liveEntries.reduce((sum, e) => sum + e.employerPension, 0);
  const totalNhf = liveEntries.reduce((sum, e) => sum + e.nhf, 0);
  const totalPaye = liveEntries.reduce((sum, e) => sum + e.monthlyPaye, 0);
  const totalNet = liveEntries.reduce((sum, e) => sum + e.netPay, 0);

  const handleSaveRun = () => {
    const run: PayrollRun = {
      id: `run_${Date.now()}`,
      companyId: company.id,
      period: selectedPeriod,
      entries: liveEntries,
      totalGross,
      totalNet,
      totalPaye,
      totalPension: totalEePension + totalErPension,
      createdAt: new Date().toISOString(),
    };

    HrExtendedStore.savePayrollRun(run);
    setPayrollRuns(HrExtendedStore.getPayrollRuns(company.id));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const exportCsv = () => {
    const headers = [
      'Employee Name',
      'Department',
      'Gross Salary (NGN)',
      'Employee Pension (8%)',
      'Employer Pension (10%)',
      'NHF (1.5%)',
      'PAYE Tax (NGN)',
      'Total Deductions',
      'Net Pay (NGN)',
    ];

    const rows = liveEntries.map((e) => [
      `"${e.staffName}"`,
      `"${e.department}"`,
      e.grossSalary,
      e.employeePension,
      e.employerPension,
      e.nhf,
      e.monthlyPaye,
      e.totalDeductions,
      e.netPay,
    ]);

    rows.push([
      '"TOTALS"',
      '""',
      totalGross,
      totalEePension,
      totalErPension,
      totalNhf,
      totalPaye,
      totalEePension + totalNhf + totalPaye,
      totalNet,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${company.subdomain}-payroll-${selectedPeriod}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Top Banner & Period Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-brand-gold" />
            Payroll Processing & Statutory Remittance
          </h2>
          <p className="text-xs text-trust-blue/70">
            Compliant with Nigerian PITA, PRA 2014 Pension (8% Ee, 10% Er), and NHF statutory provisions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-white/80 border border-white/90 rounded-xl px-3 py-1.5 shadow-sm">
            <Calendar className="w-4 h-4 text-trust-blue/60" />
            <input
              type="month"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="bg-transparent text-xs font-semibold text-trust-blue focus:outline-none"
            />
          </div>

          <button
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-trust-blue/20 bg-white/80 text-trust-blue text-xs font-semibold hover:bg-white transition-colors shadow-sm"
          >
            <Download className="w-4 h-4 text-brand-gold" />
            Export CSV
          </button>

          <button
            onClick={handleSaveRun}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-trust-blue text-white text-xs font-semibold shadow hover:bg-trust-blue/90 transition-all"
          >
            <CheckCircle2 className="w-4 h-4" />
            Record Payroll Run
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Payroll run for {selectedPeriod} recorded successfully in company records.</span>
        </div>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm bg-white/60">
          <GlassOverlay variant="light" withRefraction={false} />
          <p className="text-xs font-semibold uppercase text-trust-blue/70">Total Gross Salary</p>
          <h3 className="text-2xl font-display font-bold text-trust-blue mt-1">
            ₦{totalGross.toLocaleString()}
          </h3>
          <p className="text-[11px] text-trust-blue/60 mt-2">{activeStaff.length} active employees</p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm bg-white/60">
          <GlassOverlay variant="light" withRefraction={false} />
          <p className="text-xs font-semibold uppercase text-trust-blue/70">Total Net Emoluments</p>
          <h3 className="text-2xl font-display font-bold text-emerald-700 mt-1">
            ₦{totalNet.toLocaleString()}
          </h3>
          <p className="text-[11px] text-emerald-600 mt-2">Disbursement obligation</p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm bg-white/60">
          <GlassOverlay variant="light" withRefraction={false} />
          <p className="text-xs font-semibold uppercase text-trust-blue/70">Est. PAYE Remittance</p>
          <h3 className="text-2xl font-display font-bold text-brand-gold mt-1">
            ₦{totalPaye.toLocaleString()}
          </h3>
          <p className="text-[11px] text-trust-blue/60 mt-2">Remit to LIRS / State IRS by 10th</p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm bg-white/60">
          <GlassOverlay variant="light" withRefraction={false} />
          <p className="text-xs font-semibold uppercase text-trust-blue/70">Pension Remittance (18%)</p>
          <h3 className="text-2xl font-display font-bold text-trust-blue mt-1">
            ₦{(totalEePension + totalErPension).toLocaleString()}
          </h3>
          <p className="text-[11px] text-trust-blue/60 mt-2">Ee: ₦{totalEePension.toLocaleString()} | Er: ₦{totalErPension.toLocaleString()}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border-grey/60 space-x-4">
        <button
          onClick={() => setActiveTab('current')}
          className={`pb-2.5 text-xs font-semibold transition-colors flex items-center gap-1.5 ${
            activeTab === 'current'
              ? 'border-b-2 border-trust-blue text-trust-blue'
              : 'text-trust-blue/60 hover:text-trust-blue'
          }`}
        >
          <FileSpreadsheet className="w-4 h-4" />
          Current Payroll Sheet ({selectedPeriod})
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`pb-2.5 text-xs font-semibold transition-colors flex items-center gap-1.5 ${
            activeTab === 'history'
              ? 'border-b-2 border-trust-blue text-trust-blue'
              : 'text-trust-blue/60 hover:text-trust-blue'
          }`}
        >
          <History className="w-4 h-4" />
          Payroll History ({payrollRuns.length})
        </button>
      </div>

      {activeTab === 'current' ? (
        /* Payroll Table */
        <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/60 space-y-4">
          <GlassOverlay variant="light" withRefraction={false} />

          <div className="relative z-10 overflow-x-auto rounded-2xl border border-white/90 bg-white/80 shadow-inner">
            <table className="w-full text-left text-xs text-trust-blue">
              <thead className="bg-trust-blue/5 border-b border-white/80 font-semibold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4">Employee</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Gross Salary</th>
                  <th className="py-3 px-4">Pension (8%)</th>
                  <th className="py-3 px-4">Er Pension (10%)</th>
                  <th className="py-3 px-4">NHF (1.5%)</th>
                  <th className="py-3 px-4">PAYE</th>
                  <th className="py-3 px-4">Deductions</th>
                  <th className="py-3 px-4">Net Pay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/80">
                {liveEntries.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-12 text-center text-trust-blue/60">
                      No active employees found to generate payroll.
                    </td>
                  </tr>
                ) : (
                  liveEntries.map((entry) => (
                    <tr key={entry.staffId} className="hover:bg-white transition-colors">
                      <td className="py-3 px-4 font-semibold text-trust-blue">{entry.staffName}</td>
                      <td className="py-3 px-4 text-trust-blue/70">{entry.department}</td>
                      <td className="py-3 px-4 font-semibold">₦{entry.grossSalary.toLocaleString()}</td>
                      <td className="py-3 px-4 text-trust-blue/80">₦{entry.employeePension.toLocaleString()}</td>
                      <td className="py-3 px-4 text-brand-gold font-medium">₦{entry.employerPension.toLocaleString()}</td>
                      <td className="py-3 px-4 text-trust-blue/80">₦{entry.nhf.toLocaleString()}</td>
                      <td className="py-3 px-4 text-trust-blue/80">₦{entry.monthlyPaye.toLocaleString()}</td>
                      <td className="py-3 px-4 text-red-600 font-medium">₦{entry.totalDeductions.toLocaleString()}</td>
                      <td className="py-3 px-4 font-bold text-emerald-700">₦{entry.netPay.toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
              {liveEntries.length > 0 && (
                <tfoot className="bg-trust-blue text-white font-semibold border-t-2 border-brand-gold">
                  <tr>
                    <td className="py-3.5 px-4" colSpan={2}>
                      TOTALS (All Active Staff)
                    </td>
                    <td className="py-3.5 px-4">₦{totalGross.toLocaleString()}</td>
                    <td className="py-3.5 px-4">₦{totalEePension.toLocaleString()}</td>
                    <td className="py-3.5 px-4 text-brand-gold">₦{totalErPension.toLocaleString()}</td>
                    <td className="py-3.5 px-4">₦{totalNhf.toLocaleString()}</td>
                    <td className="py-3.5 px-4">₦{totalPaye.toLocaleString()}</td>
                    <td className="py-3.5 px-4">₦{(totalEePension + totalNhf + totalPaye).toLocaleString()}</td>
                    <td className="py-3.5 px-4 text-brand-gold font-bold">₦{totalNet.toLocaleString()}</td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      ) : (
        /* Payroll History */
        <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/60 space-y-4">
          <GlassOverlay variant="light" withRefraction={false} />
          <div className="relative z-10 space-y-3">
            {payrollRuns.length === 0 ? (
              <div className="py-12 text-center text-trust-blue/60">
                No past payroll runs recorded yet. Click "Record Payroll Run" above to save one.
              </div>
            ) : (
              payrollRuns.map((run) => (
                <div
                  key={run.id}
                  className="p-4 rounded-2xl bg-white/80 border border-white/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-trust-blue">{run.period}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                        Disbursed
                      </span>
                    </div>
                    <p className="text-xs text-trust-blue/60">
                      Executed on {new Date(run.createdAt).toLocaleDateString()} • {run.entries?.length || 0} employees
                    </p>
                  </div>

                  <div className="flex items-center gap-6 text-xs">
                    <div>
                      <span className="text-trust-blue/60 block">Gross:</span>
                      <span className="font-semibold text-trust-blue">₦{run.totalGross.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-trust-blue/60 block">PAYE:</span>
                      <span className="font-semibold text-brand-gold">₦{run.totalPaye.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-trust-blue/60 block">Net Pay:</span>
                      <span className="font-bold text-emerald-700">₦{run.totalNet.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
