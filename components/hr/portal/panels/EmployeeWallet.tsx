'use client';

import React, { useState, useEffect } from 'react';
import {
  Wallet,
  Plus,
  CreditCard,
  ArrowDownLeft,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  X,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  EmployeeSession,
  EmployeeStore,
  EmployeeWalletRequest,
} from '@/lib/hr-center';

interface EmployeeWalletProps {
  session: EmployeeSession;
}

export default function EmployeeWallet({ session }: EmployeeWalletProps) {
  const { employee, company } = session;

  const [requests, setRequests] = useState<EmployeeWalletRequest[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form
  const [type, setType] = useState<EmployeeWalletRequest['type']>('Salary Advance');
  const [amount, setAmount] = useState<number>(50000);
  const [reason, setReason] = useState('');

  const loadRequests = () => {
    const list = EmployeeStore.getWalletRequests(employee.id);
    setRequests(list);
  };

  useEffect(() => {
    loadRequests();
  }, [employee.id]);

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: EmployeeWalletRequest = {
      id: `wal_${Date.now()}`,
      companyId: company.id,
      staffId: employee.id,
      staffName: employee.name,
      type,
      amount: Number(amount) || 0,
      reason: reason.trim(),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    EmployeeStore.saveWalletRequest(newReq);
    loadRequests();
    setIsModalOpen(false);

    // Reset
    setAmount(50000);
    setReason('');
  };

  const totalDisbursed = requests
    .filter((r) => r.status === 'Disbursed')
    .reduce((sum, r) => sum + r.amount, 0);

  const pendingAmount = requests
    .filter((r) => r.status === 'Pending')
    .reduce((sum, r) => sum + r.amount, 0);

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <Wallet className="w-6 h-6 text-brand-gold" />
            Employee Wallet & Requisitions
          </h2>
          <p className="text-xs text-trust-blue/70">
            Request salary advances, business expense reimbursements, or travel per-diem disbursements.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold shadow hover:bg-trust-blue/90 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Request Advance / Expense
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white/70 border border-white/90 shadow-sm">
          <span className="text-xs font-semibold text-trust-blue/70 uppercase">
            Advance Eligibility
          </span>
          <h3 className="text-2xl font-bold text-trust-blue mt-1">
            ₦{Math.round(Number(employee.salary) * 0.5).toLocaleString()}
          </h3>
          <p className="text-[11px] text-trust-blue/50 mt-1">Up to 50% of monthly gross</p>
        </div>

        <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 shadow-sm">
          <span className="text-xs font-semibold text-amber-800 uppercase">
            Pending Claims Review
          </span>
          <h3 className="text-2xl font-bold text-amber-700 mt-1">
            ₦{pendingAmount.toLocaleString()}
          </h3>
          <p className="text-[11px] text-amber-600/80 mt-1">
            {requests.filter((r) => r.status === 'Pending').length} request(s) awaiting finance
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 shadow-sm">
          <span className="text-xs font-semibold text-emerald-800 uppercase">
            Total Disbursed (YTD)
          </span>
          <h3 className="text-2xl font-bold text-emerald-700 mt-1">
            ₦{totalDisbursed.toLocaleString()}
          </h3>
          <p className="text-[11px] text-emerald-600/80 mt-1">Processed reimbursements</p>
        </div>
      </div>

      {/* Requests History */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4">
        <h3 className="font-bold text-sm text-trust-blue">Requisition & Claim History</h3>

        <div className="relative z-10 overflow-x-auto rounded-2xl border border-white/90 bg-white/80 shadow-inner">
          <table className="w-full text-left text-xs text-trust-blue">
            <thead className="bg-trust-blue/5 border-b border-white/80 font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Request Type</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Purpose / Memo</th>
                <th className="py-3.5 px-4">Date Submitted</th>
                <th className="py-3.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/80">
              {requests.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-trust-blue/60">
                    No wallet requests or reimbursement claims submitted yet.
                  </td>
                </tr>
              ) : (
                requests.map((r) => (
                  <tr key={r.id} className="hover:bg-white transition-colors">
                    <td className="py-3.5 px-4 font-bold text-trust-blue">{r.type}</td>
                    <td className="py-3.5 px-4 font-bold text-emerald-700">
                      ₦{r.amount.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-trust-blue/80 max-w-xs truncate">
                      {r.reason}
                    </td>
                    <td className="py-3.5 px-4 text-trust-blue/50">
                      {new Date(r.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          r.status === 'Disbursed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : r.status === 'Approved'
                            ? 'bg-blue-100 text-blue-800'
                            : r.status === 'Declined'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Request */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-md rounded-3xl border border-white/80 p-6 shadow-2xl bg-white z-10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-trust-blue">Submit Wallet Claim</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-trust-blue/60 hover:text-trust-blue">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRequest} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-trust-blue mb-1">Claim Type *</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                >
                  <option value="Salary Advance">Salary Advance (Earned Wage)</option>
                  <option value="Expense Reimbursement">Expense Reimbursement (Receipts attached)</option>
                  <option value="Medical Allowance">Medical Allowance / Health HMO claim</option>
                  <option value="Travel Stipend">Travel Stipend / Logistics Per-Diem</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">Requested Amount (₦) *</label>
                <input
                  type="number"
                  required
                  min={1000}
                  step={500}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue font-bold text-sm"
                />
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">Reason / Justification *</label>
                <textarea
                  required
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Detail expense receipts, purpose of travel, or emergency advance reason..."
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-border-grey font-semibold text-trust-blue"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-trust-blue text-white font-semibold shadow hover:bg-trust-blue/90"
                >
                  Submit Requisition
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

