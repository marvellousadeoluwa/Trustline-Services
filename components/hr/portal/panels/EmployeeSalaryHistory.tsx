'use client';

import React, { useState } from 'react';
import {
  DollarSign,
  Download,
  FileText,
  Printer,
  ShieldCheck,
  CheckCircle2,
  Eye,
  X,
  CreditCard,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  EmployeeSession,
  calculateNigerianPayroll,
  HrExtendedStore,
} from '@/lib/hr-center';

interface EmployeeSalaryHistoryProps {
  session: EmployeeSession;
}

export default function EmployeeSalaryHistory({
  session,
}: EmployeeSalaryHistoryProps) {
  const { employee, company } = session;

  const [selectedPayslipPeriod, setSelectedPayslipPeriod] = useState<string | null>(null);

  const runs = HrExtendedStore.getPayrollRuns(company.id);
  const pay = calculateNigerianPayroll(Number(employee.salary) || 0);

  // Generate historical or active payslip records
  const payslips = runs.length > 0
    ? runs.map((r) => ({
        period: r.period,
        date: r.createdAt,
        gross: employee.salary,
        net: pay.netPay,
        paye: pay.monthlyPaye,
        pension: pay.employeePension,
        nhf: pay.nhf,
      }))
    : [
        {
          period: new Date().toISOString().slice(0, 7),
          date: new Date().toISOString(),
          gross: employee.salary,
          net: pay.netPay,
          paye: pay.monthlyPaye,
          pension: pay.employeePension,
          nhf: pay.nhf,
        },
      ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-brand-gold" />
            Salary History & Statutory Payslips
          </h2>
          <p className="text-xs text-trust-blue/70">
            Certified monthly earnings statements with Nigerian statutory PITA, Pension (PRA 2014), and NHF breakdowns.
          </p>
        </div>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white/70 border border-white/90 shadow-sm">
          <span className="text-xs font-semibold text-trust-blue/70 uppercase">
            Contract Gross Salary
          </span>
          <h3 className="text-2xl font-bold text-trust-blue mt-1">
            ₦{Number(employee.salary).toLocaleString()}
          </h3>
          <p className="text-[11px] text-trust-blue/50 mt-1">Monthly base emoluments</p>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 shadow-sm">
          <span className="text-xs font-semibold text-emerald-800 uppercase">
            Monthly Net Take-Home
          </span>
          <h3 className="text-2xl font-bold text-emerald-700 mt-1">
            ₦{pay.netPay.toLocaleString()}
          </h3>
          <p className="text-[11px] text-emerald-600/80 mt-1">Direct bank disbursement</p>
        </div>

        <div className="p-5 rounded-2xl bg-white/70 border border-white/90 shadow-sm">
          <span className="text-xs font-semibold text-trust-blue/70 uppercase">
            Total Monthly Deductions
          </span>
          <h3 className="text-2xl font-bold text-red-600 mt-1">
            ₦{pay.totalDeductions.toLocaleString()}
          </h3>
          <p className="text-[11px] text-trust-blue/50 mt-1">
            PAYE (₦{pay.monthlyPaye.toLocaleString()}) + Pension + NHF
          </p>
        </div>
      </div>

      {/* Payslip Records Table */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4">
        <GlassOverlay variant="light" withRefraction={false} />
        <h3 className="font-bold text-sm text-trust-blue relative z-10">Monthly Remittance Dossiers</h3>

        <div className="relative z-10 overflow-x-auto rounded-2xl border border-white/90 bg-white/80 shadow-inner">
          <table className="w-full text-left text-xs text-trust-blue">
            <thead className="bg-trust-blue/5 border-b border-white/80 font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Pay Period</th>
                <th className="py-3.5 px-4">Gross Emolument</th>
                <th className="py-3.5 px-4">PAYE Tax</th>
                <th className="py-3.5 px-4">8% Pension</th>
                <th className="py-3.5 px-4">1.5% NHF</th>
                <th className="py-3.5 px-4 font-bold text-emerald-700">Net Take-Home</th>
                <th className="py-3.5 px-4 text-right">Payslip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/80">
              {payslips.map((p, idx) => (
                <tr key={idx} className="hover:bg-white transition-colors">
                  <td className="py-3.5 px-4 font-bold text-trust-blue">{p.period}</td>
                  <td className="py-3.5 px-4 font-semibold">₦{Number(p.gross).toLocaleString()}</td>
                  <td className="py-3.5 px-4 text-trust-blue/80">₦{p.paye.toLocaleString()}</td>
                  <td className="py-3.5 px-4 text-trust-blue/80">₦{p.pension.toLocaleString()}</td>
                  <td className="py-3.5 px-4 text-trust-blue/80">₦{p.nhf.toLocaleString()}</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-700">
                    ₦{p.net.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setSelectedPayslipPeriod(p.period)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-trust-blue/20 bg-white text-trust-blue text-xs font-semibold hover:bg-trust-blue hover:text-white transition-colors shadow-sm"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View Payslip
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payslip Modal Dossier */}
      {selectedPayslipPeriod && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 print:p-0">
          <div
            className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm print:hidden"
            onClick={() => setSelectedPayslipPeriod(null)}
          />

          <div className="relative w-full max-w-lg rounded-3xl border border-white/80 p-6 sm:p-8 shadow-2xl bg-white z-10 space-y-6">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b pb-4">
              <div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-trust-blue/10 text-trust-blue">
                  Official Remittance Advice
                </span>
                <h3 className="text-xl font-display font-bold text-trust-blue mt-1">
                  Payslip — {selectedPayslipPeriod}
                </h3>
                <p className="text-xs text-trust-blue/60">{company.name}</p>
              </div>
              <button
                onClick={() => setSelectedPayslipPeriod(null)}
                className="p-1 text-trust-blue/60 hover:text-trust-blue print:hidden"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Employee Particulars */}
            <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
              <div>
                <span className="text-[10px] text-trust-blue/60 block">Employee:</span>
                <strong className="text-trust-blue">{employee.name}</strong>
              </div>
              <div>
                <span className="text-[10px] text-trust-blue/60 block">Role & Dept:</span>
                <strong className="text-trust-blue">{employee.role}</strong>
              </div>
              <div>
                <span className="text-[10px] text-trust-blue/60 block">Tax Jurisdiction:</span>
                <strong className="text-trust-blue">{employee.taxState}</strong>
              </div>
              <div>
                <span className="text-[10px] text-trust-blue/60 block">RSA PIN:</span>
                <strong className="text-trust-blue">{employee.pensionPin || 'Pending'}</strong>
              </div>
            </div>

            {/* Itemized Deductions */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-border-grey/50">
                <span className="text-trust-blue/80">Gross Monthly Emolument:</span>
                <span className="font-bold text-trust-blue">
                  ₦{Number(employee.salary).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between py-1 text-trust-blue/70">
                <span>Employee Pension Contribution (8%):</span>
                <span className="text-red-600">- ₦{pay.employeePension.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-1 text-trust-blue/70">
                <span>National Housing Fund (NHF 1.5%):</span>
                <span className="text-red-600">- ₦{pay.nhf.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-1 text-trust-blue/70">
                <span>Personal Income Tax (PAYE):</span>
                <span className="text-red-600">- ₦{pay.monthlyPaye.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-1 text-trust-blue/60">
                <span>Employer Pension (10% Co. Paid):</span>
                <span className="text-brand-gold font-medium">
                  + ₦{pay.employerPension.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between py-2 border-t-2 border-trust-blue text-sm font-bold bg-emerald-50 px-3 rounded-xl mt-2">
                <span className="text-emerald-900">Net Take-Home Pay:</span>
                <span className="text-emerald-700">₦{pay.netPay.toLocaleString()}</span>
              </div>
            </div>

            {/* Print & Close */}
            <div className="pt-2 flex items-center justify-end gap-2 print:hidden">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-trust-blue/30 text-trust-blue font-semibold text-xs hover:bg-trust-blue/5"
              >
                <Printer className="w-4 h-4" />
                Print / Save PDF
              </button>
              <button
                onClick={() => setSelectedPayslipPeriod(null)}
                className="px-5 py-2 rounded-xl bg-trust-blue text-white font-semibold text-xs shadow hover:bg-trust-blue/90"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

