'use client';

import React, { useState, useEffect } from 'react';
import {
  Wallet,
  CheckCircle2,
  XCircle,
  Clock,
  DollarSign,
  AlertTriangle,
  FileCheck,
  Search,
  Filter,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  CompanyTenant,
  StaffProfile,
  EmployeeWalletRequest,
  HrExtendedStore,
} from '@/lib/hr-center';

interface AdminWalletProps {
  company: CompanyTenant;
  staffList: StaffProfile[];
}

export default function AdminWallet({ company, staffList }: AdminWalletProps) {
  const [requests, setRequests] = useState<EmployeeWalletRequest[]>([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const loadRequests = () => {
    if (company?.id) {
      const data = HrExtendedStore.getCompanyWalletRequests(company.id);
      setRequests(data);
    }
  };

  useEffect(() => {
    loadRequests();
  }, [company?.id]);

  const handleUpdateStatus = (id: string, newStatus: EmployeeWalletRequest['status']) => {
    HrExtendedStore.updateWalletStatus(id, newStatus);
    loadRequests();
  };

  const getStaffSalary = (staffId: string) => {
    const s = staffList.find((member) => member.id === staffId);
    return s?.salary || 0;
  };

  const filteredRequests = requests.filter((r) => {
    const matchesSearch =
      r.staffName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.reason.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingCount = requests.filter((r) => r.status === 'Pending').length;
  const approvedCount = requests.filter((r) => r.status === 'Approved').length;
  const totalDisbursed = requests
    .filter((r) => r.status === 'Disbursed')
    .reduce((sum, r) => sum + r.amount, 0);

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
          <Wallet className="w-6 h-6 text-brand-gold" />
          Employee Requisitions & Wallet Disbursements
        </h2>
        <p className="text-xs text-trust-blue/70">
          Administer salary advances, expense reimbursements, travel stipends, and medical expense authorizations.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm bg-white/70">
          <GlassOverlay variant="light" withRefraction={false} />
          <p className="text-xs font-semibold uppercase tracking-wider text-trust-blue/70">
            Pending Claims
          </p>
          <h3 className="text-3xl font-display font-bold text-amber-600 mt-1">
            {pendingCount}
          </h3>
          <p className="text-[11px] text-amber-700 mt-2 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Requires finance authorization
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm bg-white/70">
          <GlassOverlay variant="light" withRefraction={false} />
          <p className="text-xs font-semibold uppercase tracking-wider text-trust-blue/70">
            Approved For Payout
          </p>
          <h3 className="text-3xl font-display font-bold text-trust-blue mt-1">
            {approvedCount}
          </h3>
          <p className="text-[11px] text-trust-blue/60 mt-2">
            Ready for banking batch execution
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm bg-white/70">
          <GlassOverlay variant="light" withRefraction={false} />
          <p className="text-xs font-semibold uppercase tracking-wider text-trust-blue/70">
            Total Disbursed (YTD)
          </p>
          <h3 className="text-3xl font-display font-bold text-emerald-700 mt-1">
            ₦{totalDisbursed.toLocaleString()}
          </h3>
          <p className="text-[11px] text-emerald-600 mt-2 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Completed reconciliations
          </p>
        </div>
      </div>

      {/* Table Card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4">
        <GlassOverlay variant="light" withRefraction={false} />

        {/* Filter bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-trust-blue/40" />
              <input
                type="text"
                placeholder="Search by staff, claim type, reason..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-xl border border-white/90 bg-white/90 text-xs text-trust-blue placeholder:text-trust-blue/40 focus:outline-none focus:ring-2 focus:ring-trust-blue w-60 sm:w-72 shadow-inner"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-white/90 bg-white/90 text-xs font-medium text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue shadow-inner"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending Review</option>
              <option value="Approved">Approved</option>
              <option value="Disbursed">Disbursed</option>
              <option value="Declined">Declined</option>
            </select>
          </div>

          <span className="text-xs text-trust-blue/60 font-medium">
            Showing {filteredRequests.length} requisition(s)
          </span>
        </div>

        {/* Table */}
        <div className="relative z-10 overflow-x-auto rounded-2xl border border-white/90 bg-white/80 shadow-inner">
          <table className="w-full text-left text-xs text-trust-blue">
            <thead className="bg-trust-blue/5 border-b border-white/80 font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">Claim Type</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Statutory Threshold</th>
                <th className="py-3.5 px-4">Purpose</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Admin Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/80">
              {filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-trust-blue/60">
                    No requisitions found matching your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredRequests.map((req) => {
                  const salary = getStaffSalary(req.staffId);
                  const isAdvance = req.type === 'Salary Advance';
                  const maxAllowed = salary * 0.5;
                  const exceedsLimit = isAdvance && salary > 0 && req.amount > maxAllowed;

                  return (
                    <tr key={req.id} className="hover:bg-white transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-sm text-trust-blue">{req.staffName}</div>
                        <div className="text-[11px] text-trust-blue/60">
                          Base Gross: ₦{Number(salary).toLocaleString()}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-trust-blue/10 text-trust-blue">
                          {req.type}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-sm text-trust-blue">
                        ₦{req.amount.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4">
                        {isAdvance ? (
                          exceedsLimit ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded-md">
                              <AlertTriangle className="w-3 h-3" /> Exceeds 50% Cap
                            </span>
                          ) : (
                            <span className="text-[10px] font-semibold text-emerald-700">
                              Within 50% Cap (₦{Math.round(maxAllowed).toLocaleString()})
                            </span>
                          )
                        ) : (
                          <span className="text-[10px] text-trust-blue/50">Receipt Verification</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-trust-blue/80 max-w-xs truncate">
                        {req.reason}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            req.status === 'Disbursed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : req.status === 'Approved'
                              ? 'bg-blue-100 text-blue-800'
                              : req.status === 'Declined'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {req.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {req.status === 'Pending' && (
                            <>
                              <button
                                onClick={() => handleUpdateStatus(req.id, 'Approved')}
                                className="px-2.5 py-1 rounded-lg bg-trust-blue text-white text-[11px] font-semibold hover:bg-trust-blue/90"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleUpdateStatus(req.id, 'Declined')}
                                className="px-2.5 py-1 rounded-lg border border-red-200 text-red-700 text-[11px] font-semibold hover:bg-red-50"
                              >
                                Decline
                              </button>
                            </>
                          )}
                          {req.status === 'Approved' && (
                            <button
                              onClick={() => handleUpdateStatus(req.id, 'Disbursed')}
                              className="px-2.5 py-1 rounded-lg bg-emerald-700 text-white text-[11px] font-semibold hover:bg-emerald-800 flex items-center gap-1"
                            >
                              <DollarSign className="w-3.5 h-3.5" /> Mark Disbursed
                            </button>
                          )}
                          {(req.status === 'Disbursed' || req.status === 'Declined') && (
                            <span className="text-[11px] text-trust-blue/40 italic">Finalized</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

