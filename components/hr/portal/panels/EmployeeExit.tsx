'use client';

import React, { useState, useEffect } from 'react';
import {
  DoorOpen,
  Send,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  EmployeeSession,
  EmployeeStore,
  ExitRequest,
} from '@/lib/hr-center';

interface EmployeeExitProps {
  session: EmployeeSession;
}

export default function EmployeeExit({ session }: EmployeeExitProps) {
  const { employee, company } = session;

  const [exitRequests, setExitRequests] = useState<ExitRequest[]>([]);
  const [resignationDate, setResignationDate] = useState(new Date().toISOString().split('T')[0]);
  const [lastWorkingDay, setLastWorkingDay] = useState('');
  const [reason, setReason] = useState('');
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const loadRequests = () => {
    const list = EmployeeStore.getExitRequests(employee.id);
    setExitRequests(list);
  };

  useEffect(() => {
    loadRequests();
  }, [employee.id]);

  const handleSubmitExit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lastWorkingDay) return;

    const req: ExitRequest = {
      id: `exit_${Date.now()}`,
      companyId: company.id,
      staffId: employee.id,
      staffName: employee.name,
      resignationDate,
      lastWorkingDay,
      reason: reason.trim(),
      feedback: feedback.trim() || undefined,
      status: 'Submitted',
      createdAt: new Date().toISOString(),
    };

    EmployeeStore.saveExitRequest(req);
    loadRequests();
    setSubmitted(true);
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
          <DoorOpen className="w-6 h-6 text-brand-gold" />
          Company Exit & Offboarding Services
        </h2>
        <p className="text-xs text-trust-blue/70">
          Formalize contract termination, resignation notices, asset returns, and final terminal emolument calculations.
        </p>
      </div>

      {submitted && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <strong className="block font-bold">Resignation Notice Transmitted to HR Admin</strong>
            <span>Your formal notice has been logged and the offboarding handover workflow initiated.</span>
          </div>
        </div>
      )}

      {exitRequests.length > 0 ? (
        <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4">
          <h3 className="font-bold text-sm text-trust-blue">Active Exit Request Status</h3>

          {exitRequests.map((req) => (
            <div key={req.id} className="p-4 rounded-2xl bg-white/80 border border-white/90 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-trust-blue">
                  Proposed Last Day: {req.lastWorkingDay}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                  {req.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs text-trust-blue/80">
                <div>
                  <span className="text-[10px] text-trust-blue/60 block">Notice Date:</span>
                  <span>{req.resignationDate}</span>
                </div>
                <div>
                  <span className="text-[10px] text-trust-blue/60 block">Primary Reason:</span>
                  <span>{req.reason}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-trust-blue/5 border border-trust-blue/10 text-xs text-trust-blue/70">
                <strong>Next Steps:</strong> HR will arrange an exit interview, company equipment handover, and final PAYE/pension clearance certificate.
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Resignation Form */}
          <div className="lg:col-span-2 relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4">
            <h3 className="font-bold text-sm text-trust-blue border-b border-border-grey/50 pb-2">
              Submit Formal Notice of Resignation
            </h3>

            <form onSubmit={handleSubmitExit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Notice Date</label>
                  <input
                    type="date"
                    required
                    value={resignationDate}
                    onChange={(e) => setResignationDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-trust-blue mb-1">
                    Proposed Last Working Day *
                  </label>
                  <input
                    type="date"
                    required
                    value={lastWorkingDay}
                    onChange={(e) => setLastWorkingDay(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">Primary Reason for Departure *</label>
                <select
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                >
                  <option value="">-- Choose Reason --</option>
                  <option value="New Career Opportunity">New Career Opportunity</option>
                  <option value="Relocation / Emigration (Japa)">Relocation / Emigration</option>
                  <option value="Further Education / Professional Certification">Further Education / Studies</option>
                  <option value="Personal / Health Reasons">Personal / Family / Health</option>
                  <option value="Retirement">Retirement</option>
                  <option value="Career Change / Entrepreneurship">Career Change / Starting Business</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">Exit Feedback & Handover Plan</label>
                <textarea
                  rows={4}
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Outline key projects for handover and optional feedback on your experience at the company..."
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-red-600 text-white font-semibold shadow hover:bg-red-700"
                >
                  <Send className="w-4 h-4" />
                  Submit Formal Resignation
                </button>
              </div>
            </form>
          </div>

          {/* Statutory Offboarding Info */}
          <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-brand-gold" />
              <h3 className="font-bold text-sm text-trust-blue">Statutory Notice Guide</h3>
            </div>

            <p className="text-xs text-trust-blue/80 leading-relaxed">
              Under Nigerian Labour Act Section 11, statutory notice requirements depend on length of service:
            </p>

            <ul className="text-xs space-y-2 text-trust-blue/70">
              <li className="p-2 rounded-xl bg-white/80 border border-white/90">
                <strong>Under 3 months:</strong> 1 day notice
              </li>
              <li className="p-2 rounded-xl bg-white/80 border border-white/90">
                <strong>Up to 2 years:</strong> 1 week notice
              </li>
              <li className="p-2 rounded-xl bg-white/80 border border-white/90">
                <strong>2 to 5 years:</strong> 2 weeks notice
              </li>
              <li className="p-2 rounded-xl bg-white/80 border border-white/90">
                <strong>5+ years:</strong> 1 month notice
              </li>
            </ul>

            <div className="p-3 rounded-xl bg-amber-50 text-[11px] text-amber-800 border border-amber-200">
              All unutilized annual leave days will be computed and liquidated in your final terminal severance package.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

