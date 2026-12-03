'use client';

import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Plus,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  X,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  EmployeeSession,
  LeaveRequest,
  LeaveType,
  HrExtendedStore,
} from '@/lib/hr-center';

interface EmployeeLeavesProps {
  session: EmployeeSession;
}

const LEAVE_TYPES: LeaveType[] = [
  'Annual',
  'Sick',
  'Maternity',
  'Paternity',
  'Compassionate',
  'Unpaid',
];

export default function EmployeeLeaves({ session }: EmployeeLeavesProps) {
  const { employee, company } = session;
  const currentYear = new Date().getFullYear().toString();

  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form
  const [type, setType] = useState<LeaveType>('Annual');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');

  const loadLeaves = () => {
    const list = HrExtendedStore.getStaffLeaveRequests(employee.id);
    setLeaves(list);
  };

  useEffect(() => {
    loadLeaves();
  }, [employee.id]);

  const leaveBalance = HrExtendedStore.getAnnualLeaveBalance(employee.id, currentYear);

  const calculateDays = (start: string, end: string) => {
    if (!start || !end) return 1;
    const diff = new Date(end).getTime() - new Date(start).getTime();
    return Math.max(1, Math.round(diff / (1000 * 60 * 60 * 24)) + 1);
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    const days = calculateDays(startDate, endDate);

    const newReq: LeaveRequest = {
      id: `leave_${Date.now()}`,
      companyId: company.id,
      staffId: employee.id,
      staffName: employee.name,
      type,
      startDate,
      endDate,
      days,
      reason: reason.trim(),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    HrExtendedStore.saveLeaveRequest(newReq);
    loadLeaves();
    setIsModalOpen(false);

    // Reset
    setStartDate('');
    setEndDate('');
    setReason('');
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <Calendar className="w-6 h-6 text-brand-gold" />
            Leaves & Absence Applications
          </h2>
          <p className="text-xs text-trust-blue/70">
            Apply for annual scheduled holidays, medical leaves, or personal leave with real-time tracking.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold shadow hover:bg-trust-blue/90 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Apply for Leave
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white/70 border border-white/90 shadow-sm">
          <span className="text-xs font-semibold text-trust-blue/70 uppercase">
            Annual Leave Entitlement
          </span>
          <h3 className="text-2xl font-bold text-trust-blue mt-1">
            20 <span className="text-xs font-normal text-trust-blue/60">Days Total</span>
          </h3>
          <p className="text-[11px] text-trust-blue/50 mt-1">Labour Act standard allowance</p>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 shadow-sm">
          <span className="text-xs font-semibold text-emerald-800 uppercase">
            Available Remaining Balance
          </span>
          <h3 className="text-2xl font-bold text-emerald-700 mt-1">
            {leaveBalance} <span className="text-xs font-normal text-emerald-600">Days</span>
          </h3>
          <p className="text-[11px] text-emerald-600/80 mt-1">Active for {currentYear}</p>
        </div>

        <div className="p-5 rounded-2xl bg-white/70 border border-white/90 shadow-sm">
          <span className="text-xs font-semibold text-trust-blue/70 uppercase">
            Applications Filed
          </span>
          <h3 className="text-2xl font-bold text-trust-blue mt-1">{leaves.length}</h3>
          <p className="text-[11px] text-trust-blue/50 mt-1">
            {leaves.filter((l) => l.status === 'Pending').length} pending review
          </p>
        </div>
      </div>

      {/* Leaves History Table */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4">
        <GlassOverlay variant="light" withRefraction={false} />

        <div className="relative z-10 overflow-x-auto rounded-2xl border border-white/90 bg-white/80 shadow-inner">
          <table className="w-full text-left text-xs text-trust-blue">
            <thead className="bg-trust-blue/5 border-b border-white/80 font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4">Period</th>
                <th className="py-3.5 px-4">Duration</th>
                <th className="py-3.5 px-4">Reason</th>
                <th className="py-3.5 px-4">Date Applied</th>
                <th className="py-3.5 px-4 text-right">Approval Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/80">
              {leaves.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-trust-blue/60">
                    No leave requests found. Click "Apply for Leave" above.
                  </td>
                </tr>
              ) : (
                leaves.map((item) => (
                  <tr key={item.id} className="hover:bg-white transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-trust-blue/10 text-trust-blue">
                        {item.type}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-trust-blue">
                      {item.startDate} → {item.endDate}
                    </td>
                    <td className="py-3.5 px-4 font-semibold">{item.days} day(s)</td>
                    <td className="py-3.5 px-4 text-trust-blue/70 max-w-xs truncate">
                      {item.reason || '—'}
                    </td>
                    <td className="py-3.5 px-4 text-trust-blue/50">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          item.status === 'Approved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.status === 'Declined'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Apply */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-md rounded-3xl border border-white/80 p-6 shadow-2xl bg-white z-10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-trust-blue">Submit Leave Request</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-trust-blue/60 hover:text-trust-blue">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleApply} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-trust-blue mb-1">Leave Category *</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as LeaveType)}
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                >
                  {LEAVE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t} Leave
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Start Date *</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">End Date *</label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">Reason / Handover Notes *</label>
                <textarea
                  required
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Detail reason for absence and colleague covering tasks..."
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
                  Send Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

