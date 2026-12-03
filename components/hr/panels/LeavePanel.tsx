'use client';

import React, { useState, useEffect } from 'react';
import {
  CalendarClock,
  Plus,
  CheckCircle2,
  XCircle,
  Clock,
  Filter,
  User,
  AlertCircle,
  X,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  CompanyTenant,
  StaffProfile,
  LeaveRequest,
  LeaveType,
  LeaveStatus,
  HrExtendedStore,
} from '@/lib/hr-center';

interface LeavePanelProps {
  company: CompanyTenant;
  staffList: StaffProfile[];
}

const LEAVE_TYPES: LeaveType[] = [
  'Annual',
  'Sick',
  'Maternity',
  'Paternity',
  'Compassionate',
  'Unpaid',
];

export default function LeavePanel({ company, staffList }: LeavePanelProps) {
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [selectedStaffId, setSelectedStaffId] = useState('');
  const [leaveType, setLeaveType] = useState<LeaveType>('Annual');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');

  const loadRequests = () => {
    if (company?.id) {
      const data = HrExtendedStore.getLeaveRequests(company.id);
      setRequests(data);
    }
  };

  useEffect(() => {
    loadRequests();
  }, [company?.id]);

  const handleStatusChange = (id: string, newStatus: LeaveStatus) => {
    HrExtendedStore.updateLeaveStatus(id, newStatus);
    loadRequests();
  };

  const calculateDays = (start: string, end: string) => {
    if (!start || !end) return 1;
    const diff = new Date(end).getTime() - new Date(start).getTime();
    return Math.max(1, Math.round(diff / (1000 * 60 * 60 * 24)) + 1);
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const staff = staffList.find((s) => s.id === selectedStaffId);
    if (!staff) return;

    const days = calculateDays(startDate, endDate);

    const newReq: LeaveRequest = {
      id: `leave_${Date.now()}`,
      companyId: company.id,
      staffId: staff.id,
      staffName: staff.name,
      type: leaveType,
      startDate,
      endDate,
      days,
      reason,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    HrExtendedStore.saveLeaveRequest(newReq);
    loadRequests();
    setIsModalOpen(false);

    // Reset
    setSelectedStaffId('');
    setStartDate('');
    setEndDate('');
    setReason('');
  };

  const filteredRequests = requests.filter((r) => {
    if (filterStatus === 'All') return true;
    return r.status === filterStatus;
  });

  const pendingCount = requests.filter((r) => r.status === 'Pending').length;
  const approvedCount = requests.filter((r) => r.status === 'Approved').length;
  const declinedCount = requests.filter((r) => r.status === 'Declined').length;

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <CalendarClock className="w-6 h-6 text-brand-gold" />
            Leave Management & Absence Approvals
          </h2>
          <p className="text-xs text-trust-blue/70">
            Enforce Nigerian statutory leave entitlements (Labour Act: 6-12 days minimum annual leave, 12 weeks maternity).
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold shadow hover:bg-trust-blue/90 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Log Leave Request
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white/70 border border-white/90 shadow-sm">
          <span className="text-xs text-trust-blue/70 font-semibold uppercase">Total Requests</span>
          <h4 className="text-2xl font-bold text-trust-blue mt-1">{requests.length}</h4>
        </div>
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 shadow-sm">
          <span className="text-xs text-amber-800 font-semibold uppercase">Pending Review</span>
          <h4 className="text-2xl font-bold text-amber-700 mt-1">{pendingCount}</h4>
        </div>
        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 shadow-sm">
          <span className="text-xs text-emerald-800 font-semibold uppercase">Approved</span>
          <h4 className="text-2xl font-bold text-emerald-700 mt-1">{approvedCount}</h4>
        </div>
        <div className="p-4 rounded-2xl bg-red-50/70 border border-red-200 shadow-sm">
          <span className="text-xs text-red-800 font-semibold uppercase">Declined</span>
          <h4 className="text-2xl font-bold text-red-700 mt-1">{declinedCount}</h4>
        </div>
      </div>

      {/* Requests Table Card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/60 space-y-4">
        <GlassOverlay variant="light" withRefraction={false} />

        {/* Filter bar */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-trust-blue">Filter:</span>
            {['All', 'Pending', 'Approved', 'Declined'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  filterStatus === status
                    ? 'bg-trust-blue text-white shadow-sm'
                    : 'bg-white/80 text-trust-blue/70 hover:bg-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          <span className="text-xs text-trust-blue/60">{filteredRequests.length} record(s)</span>
        </div>

        {/* Table */}
        <div className="relative z-10 overflow-x-auto rounded-2xl border border-white/90 bg-white/80 shadow-inner">
          <table className="w-full text-left text-xs text-trust-blue">
            <thead className="bg-trust-blue/5 border-b border-white/80 font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Staff Member</th>
                <th className="py-3 px-4">Leave Type</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Days</th>
                <th className="py-3 px-4">Reason</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/80">
              {filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-trust-blue/60">
                    No leave requests found for this filter.
                  </td>
                </tr>
              ) : (
                filteredRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-white transition-colors">
                    <td className="py-3 px-4 font-semibold text-trust-blue">{req.staffName}</td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-trust-blue/10 text-trust-blue">
                        {req.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-trust-blue/80">
                      {req.startDate} → {req.endDate}
                    </td>
                    <td className="py-3 px-4 font-semibold">{req.days} day(s)</td>
                    <td className="py-3 px-4 text-trust-blue/70 max-w-xs truncate">{req.reason || '—'}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          req.status === 'Approved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : req.status === 'Declined'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {req.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {req.status === 'Pending' ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleStatusChange(req.id, 'Approved')}
                            className="p-1 rounded-lg text-emerald-700 hover:bg-emerald-50 transition-colors"
                            title="Approve"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleStatusChange(req.id, 'Declined')}
                            className="p-1 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                            title="Decline"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-trust-blue/40 italic">Decided</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: New Leave Request */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-md rounded-3xl border border-white/80 p-6 shadow-2xl bg-white z-10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-trust-blue">Log Leave Request</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-trust-blue/60 hover:text-trust-blue">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRequest} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-trust-blue mb-1">Select Employee *</label>
                <select
                  required
                  value={selectedStaffId}
                  onChange={(e) => setSelectedStaffId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                >
                  <option value="">-- Choose Employee --</option>
                  {staffList.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.department})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">Leave Type *</label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value as LeaveType)}
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                >
                  {LEAVE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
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
                <label className="block font-semibold text-trust-blue mb-1">Reason / Notes</label>
                <textarea
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="e.g. Annual scheduled rest, medical review..."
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
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
