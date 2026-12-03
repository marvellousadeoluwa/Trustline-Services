'use client';

import React, { useState, useEffect } from 'react';
import {
  DoorOpen,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ShieldCheck,
  FileText,
  User,
  X,
  ListChecks,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  CompanyTenant,
  StaffProfile,
  ExitRequest,
  HrExtendedStore,
  calculateNigerianPayroll,
} from '@/lib/hr-center';

interface AdminOffboardingProps {
  company: CompanyTenant;
  staffList: StaffProfile[];
}

export default function AdminOffboarding({ company, staffList }: AdminOffboardingProps) {
  const [exitRequests, setExitRequests] = useState<ExitRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<ExitRequest | null>(null);

  // Checklist stored locally per exit request id
  const [checklist, setChecklist] = useState<Record<string, Record<string, boolean>>>({});

  const loadRequests = () => {
    if (company?.id) {
      const data = HrExtendedStore.getCompanyExitRequests(company.id);
      setExitRequests(data);
    }
  };

  useEffect(() => {
    loadRequests();
  }, [company?.id]);

  const handleUpdateStatus = (id: string, newStatus: ExitRequest['status']) => {
    HrExtendedStore.updateExitStatus(id, newStatus);
    loadRequests();
    if (selectedRequest?.id === id) {
      setSelectedRequest({ ...selectedRequest, status: newStatus });
    }
  };

  const toggleChecklistItem = (requestId: string, itemKey: string) => {
    setChecklist((prev) => ({
      ...prev,
      [requestId]: {
        ...(prev[requestId] || {}),
        [itemKey]: !(prev[requestId]?.[itemKey] || false),
      },
    }));
  };

  const getStaffDetails = (staffId: string) => {
    return staffList.find((s) => s.id === staffId);
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
          <DoorOpen className="w-6 h-6 text-brand-gold" />
          Employee Exits, Resignations & Offboarding Workflow
        </h2>
        <p className="text-xs text-trust-blue/70">
          Supervise contract terminations, statutory terminal benefits, leave liquidations (Labour Act Sec 11), and hardware revocations.
        </p>
      </div>

      {/* Requests Queue */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4">
        <GlassOverlay variant="light" withRefraction={false} />

        <div className="flex items-center justify-between relative z-10 border-b border-border-grey/50 pb-3">
          <h3 className="font-bold text-sm text-trust-blue flex items-center gap-2">
            <ListChecks className="w-4 h-4 text-brand-gold" />
            Active Resignation &amp; Exit Queue ({exitRequests.length})
          </h3>
        </div>

        <div className="space-y-4 relative z-10">
          {exitRequests.length === 0 ? (
            <div className="py-16 text-center text-trust-blue/60 bg-white/50 border border-white/80 rounded-2xl">
              <DoorOpen className="w-8 h-8 text-trust-blue/30 mx-auto mb-2" />
              No employee departure notices or exit requests on file.
            </div>
          ) : (
            exitRequests.map((req) => {
              const staff = getStaffDetails(req.staffId);
              const items = checklist[req.id] || {};
              const checkedCount = Object.values(items).filter(Boolean).length;

              return (
                <div
                  key={req.id}
                  className="p-5 rounded-2xl bg-white/80 border border-white/90 shadow-sm space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-trust-blue">{req.staffName}</h4>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-trust-blue/10 text-trust-blue">
                          {staff?.role || 'Staff Member'}
                        </span>
                      </div>
                      <p className="text-xs text-trust-blue/60 mt-0.5">
                        Notice Submitted: {req.resignationDate} • Intended Last Day:{' '}
                        <strong className="text-trust-blue">{req.lastWorkingDay}</strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          req.status === 'Completed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : req.status === 'Approved'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {req.status}
                      </span>
                      <button
                        onClick={() => setSelectedRequest(req)}
                        className="px-3 py-1.5 rounded-xl bg-trust-blue text-white text-xs font-semibold shadow hover:bg-trust-blue/90"
                      >
                        Manage Exit Dossier
                      </button>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-trust-blue/80 flex flex-col sm:flex-row justify-between gap-2">
                    <div>
                      <strong className="text-trust-blue">Stated Reason: </strong>
                      {req.reason}
                    </div>
                    <div>
                      <span className="text-[11px] text-trust-blue/60 font-semibold">
                        Checklist Completion: {checkedCount}/5 items signed off
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Modal: Full Offboarding Dossier */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm"
            onClick={() => setSelectedRequest(null)}
          />

          <div className="relative w-full max-w-xl rounded-3xl border border-white/80 p-6 sm:p-8 shadow-2xl bg-white z-10 space-y-5 max-h-[90vh] overflow-y-auto">
            <GlassOverlay variant="light" withRefraction={true} />

            <div className="flex items-start justify-between border-b pb-3 relative z-10">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                  Offboarding Case #{selectedRequest.id.slice(-6)}
                </span>
                <h3 className="text-xl font-display font-bold text-trust-blue mt-1">
                  {selectedRequest.staffName}
                </h3>
                <p className="text-xs text-trust-blue/60">
                  Last Working Day: <strong>{selectedRequest.lastWorkingDay}</strong>
                </p>
              </div>
              <button
                onClick={() => setSelectedRequest(null)}
                className="p-1 text-trust-blue/60 hover:text-trust-blue"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Handover & Feedback */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1 relative z-10">
              <strong className="text-trust-blue block">Departure Feedback & Handover Plan:</strong>
              <p className="text-trust-blue/80 whitespace-pre-wrap leading-relaxed">
                {selectedRequest.feedback || 'No specific handover feedback provided.'}
              </p>
            </div>

            {/* Nigerian Statutory Offboarding Checklist */}
            <div className="space-y-3 relative z-10">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-gold" />
                <h4 className="font-bold text-xs text-trust-blue uppercase tracking-wider">
                  Mandatory Statutory Offboarding Checklist
                </h4>
              </div>

              <div className="space-y-2 text-xs">
                {[
                  {
                    key: 'severance',
                    title: 'Terminal Emoluments & Final Salary Calculated',
                    desc: 'Prorated monthly salary plus severance settlement computed.',
                  },
                  {
                    key: 'leave_liquidation',
                    title: 'Liquidate Unutilized Annual Leave (Sec 11 Labour Act)',
                    desc: 'Cash payout calculation for remaining approved leave balance.',
                  },
                  {
                    key: 'hardware_return',
                    title: 'Company Hardware & Access Badge Recovered',
                    desc: 'Laptops, mobile devices, keys, and security tokens returned.',
                  },
                  {
                    key: 'tax_clearance',
                    title: 'Issue Final PAYE & PenCom Pension Statement',
                    desc: 'Employee statement of tax deducted under LIRS / State IRS.',
                  },
                  {
                    key: 'system_revocation',
                    title: 'Revoke Email, ERP, and Database Credentials',
                    desc: 'Security deprovisioning compliant with NDPA 2023 regulations.',
                  },
                ].map((item) => {
                  const isChecked = checklist[selectedRequest.id]?.[item.key] || false;
                  return (
                    <label
                      key={item.key}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-white/90 border border-border-grey/70 cursor-pointer hover:bg-slate-50 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleChecklistItem(selectedRequest.id, item.key)}
                        className="mt-0.5 rounded text-trust-blue focus:ring-trust-blue"
                      />
                      <div>
                        <span className="font-bold text-trust-blue block">{item.title}</span>
                        <span className="text-[11px] text-trust-blue/60">{item.desc}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Status Controls */}
            <div className="pt-3 border-t flex flex-wrap items-center justify-between gap-2 relative z-10">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-trust-blue">Status:</span>
                {(['Submitted', 'Under Review', 'Approved', 'Completed'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => handleUpdateStatus(selectedRequest.id, st)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                      selectedRequest.status === st
                        ? 'bg-trust-blue text-white shadow-sm'
                        : 'bg-slate-100 text-trust-blue/70 hover:bg-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setSelectedRequest(null)}
                className="px-4 py-2 rounded-xl bg-trust-blue text-white text-xs font-semibold shadow hover:bg-trust-blue/90"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

