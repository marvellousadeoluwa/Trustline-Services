'use client';

import React, { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  Briefcase,
  Building,
  CreditCard,
  ShieldCheck,
  Save,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  EmployeeSession,
  HrStore,
  calculateNigerianPayroll,
  EmployeeStore,
} from '@/lib/hr-center';

interface EmployeeProfileProps {
  session: EmployeeSession;
  onProfileUpdate: (updatedSession: EmployeeSession) => void;
}

export default function EmployeeProfile({
  session,
  onProfileUpdate,
}: EmployeeProfileProps) {
  const { employee, company } = session;

  const [phone, setPhone] = useState(employee.phone || '');
  const [saved, setSaved] = useState(false);

  const pay = calculateNigerianPayroll(Number(employee.salary) || 0);

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedStaff = {
      ...employee,
      phone: phone.trim(),
    };

    HrStore.saveStaffProfile(updatedStaff);
    const updatedSession = {
      ...session,
      employee: updatedStaff,
    };
    EmployeeStore.saveSession(updatedSession);
    onProfileUpdate(updatedSession);

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
          <User className="w-6 h-6 text-brand-gold" />
          Employee Profile & Records Dossier
        </h2>
        <p className="text-xs text-trust-blue/70">
          Review your verified employment dossier, tax jurisdiction, and pension RSA compliance records.
        </p>
      </div>

      {saved && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Contact information updated successfully in company records.</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Avatar & Quick Info */}
        <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4 text-center">
          <GlassOverlay variant="light" withRefraction={false} />
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-trust-blue to-brand-gold flex items-center justify-center text-white font-display font-bold text-3xl shadow-lg mx-auto">
            {employee.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-trust-blue">{employee.name}</h3>
            <p className="text-xs text-trust-blue/70">{employee.role}</p>
            <span className="inline-block mt-2 px-3 py-0.5 rounded-full text-[11px] font-bold bg-trust-blue/10 text-trust-blue">
              {employee.department}
            </span>
          </div>

          <div className="pt-4 border-t border-border-grey/50 text-left text-xs space-y-2">
            <div className="flex items-center gap-2 text-trust-blue/80">
              <Mail className="w-4 h-4 text-trust-blue/50" />
              <span className="truncate">{employee.email}</span>
            </div>
            <div className="flex items-center gap-2 text-trust-blue/80">
              <Phone className="w-4 h-4 text-trust-blue/50" />
              <span>{employee.phone || 'No phone recorded'}</span>
            </div>
            <div className="flex items-center gap-2 text-trust-blue/80">
              <Building className="w-4 h-4 text-trust-blue/50" />
              <span>{company.name}</span>
            </div>
            <div className="flex items-center gap-2 text-trust-blue/80">
              <Calendar className="w-4 h-4 text-trust-blue/50" />
              <span>Started: {employee.startDate}</span>
            </div>
          </div>
        </div>

        {/* Right 2 Columns: Detailed Record & Editable Contact */}
        <div className="lg:col-span-2 space-y-6">
          {/* Statutory Identifiers */}
          <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4">
            <GlassOverlay variant="light" withRefraction={false} />
            <div className="flex items-center gap-2 border-b border-border-grey/50 pb-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-sm text-trust-blue">
                Nigerian Statutory Tax & Pension Records
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-white/80 border border-white/90">
                <span className="text-[11px] text-trust-blue/60 block">Tax Jurisdiction</span>
                <span className="font-bold text-trust-blue text-sm">{employee.taxState}</span>
                <p className="text-[10px] text-trust-blue/50 mt-1">
                  Monthly PAYE deducted at statutory PITA rates
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/80 border border-white/90">
                <span className="text-[11px] text-trust-blue/60 block">RSA Pension PIN (PenCom)</span>
                <span className="font-bold text-trust-blue text-sm">
                  {employee.pensionPin || 'Pending submission to HR'}
                </span>
                <p className="text-[10px] text-trust-blue/50 mt-1">
                  PRA 2014 compliant (8% employee + 10% employer)
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/80 border border-white/90">
                <span className="text-[11px] text-trust-blue/60 block">National Housing Fund (NHF)</span>
                <span className="font-bold text-trust-blue text-sm">
                  {employee.nhfNumber || 'Pending submission to HR'}
                </span>
                <p className="text-[10px] text-trust-blue/50 mt-1">
                  Federal Mortgage Bank of Nigeria (FMBN) scheme
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/80 border border-white/90">
                <span className="text-[11px] text-trust-blue/60 block">Employment Arrangement</span>
                <span className="font-bold text-trust-blue text-sm">{employee.employmentType}</span>
                <p className="text-[10px] text-trust-blue/50 mt-1">
                  Contract Status: <strong className="text-emerald-700">{employee.status}</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Update Contact Details */}
          <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4">
            <h3 className="font-bold text-sm text-trust-blue border-b border-border-grey/50 pb-2">
              Self-Service Contact Details
            </h3>

            <form onSubmit={handleSaveContact} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Work Email (Immutable)</label>
                  <input
                    type="email"
                    disabled
                    value={employee.email}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey bg-slate-100 text-trust-blue/60 cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-trust-blue text-white font-semibold shadow hover:bg-trust-blue/90"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

