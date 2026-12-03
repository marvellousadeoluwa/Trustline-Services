'use client';

import React, { useState } from 'react';
import {
  FileSignature,
  FileText,
  CheckCircle2,
  Download,
  Eye,
  ShieldCheck,
  X,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  EmployeeSession,
  EmployeeStore,
  CompanyAgreement,
} from '@/lib/hr-center';

interface EmployeeAgreementsProps {
  session: EmployeeSession;
}

export default function EmployeeAgreements({ session }: EmployeeAgreementsProps) {
  const { employee, company } = session;

  const agreements = EmployeeStore.getAgreements(employee.id);
  const [selectedAgreement, setSelectedAgreement] = useState<CompanyAgreement | null>(null);

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
          <FileSignature className="w-6 h-6 text-brand-gold" />
          Executed Agreements & Employment Contracts
        </h2>
        <p className="text-xs text-trust-blue/70">
          Permanent digital repository of your signed corporate covenants, NDAs, and appointment documentation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {agreements.map((agr) => (
          <div
            key={agr.id}
            className="p-5 rounded-2xl bg-white/70 border border-white/90 shadow-sm space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-trust-blue/10 text-trust-blue">
                  {agr.type}
                </span>
                <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {agr.status}
                </span>
              </div>

              <h3 className="font-bold text-sm text-trust-blue">{agr.title}</h3>
              <p className="text-xs text-trust-blue/60">
                Parties: <strong>{company.name}</strong> &amp; <strong>{employee.name}</strong>
              </p>
            </div>

            <div className="pt-3 border-t border-border-grey/50 flex items-center justify-between text-xs">
              <span className="text-[10px] text-trust-blue/50">
                Executed: {agr.signedAt ? new Date(agr.signedAt).toLocaleDateString() : 'Pending'}
              </span>

              <button
                onClick={() => setSelectedAgreement(agr)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-trust-blue text-white text-xs font-semibold shadow hover:bg-trust-blue/90"
              >
                <Eye className="w-3.5 h-3.5" />
                View Document
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: View Agreement Document */}
      {selectedAgreement && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm"
            onClick={() => setSelectedAgreement(null)}
          />

          <div className="relative w-full max-w-lg rounded-3xl border border-white/80 p-6 sm:p-8 shadow-2xl bg-white z-10 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b pb-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-trust-blue/10 text-trust-blue">
                  {selectedAgreement.type}
                </span>
                <h3 className="text-xl font-display font-bold text-trust-blue mt-1">
                  {selectedAgreement.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedAgreement(null)}
                className="p-1 text-trust-blue/60 hover:text-trust-blue"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-3 leading-relaxed text-trust-blue/80">
              <p>
                <strong>MEMORANDUM OF AGREEMENT</strong> executed by and between{' '}
                <strong>{company.name}</strong> and <strong>{employee.name}</strong> ({employee.role}).
              </p>
              <p>
                <strong>1. Appointment &amp; Compensation:</strong> The employee is engaged under full compliance with the laws of the Federal Republic of Nigeria (Labour Act, Cap L1 LFN 2004) with gross monthly remuneration of ₦{Number(employee.salary).toLocaleString()} subject to statutory PAYE tax, pension fund deductions (8%), and statutory contributions.
              </p>
              <p>
                <strong>2. Confidentiality &amp; IP:</strong> All proprietary business methods, client data, and trade secrets remain the sole intellectual property of the Company under the Nigeria Data Protection Act 2023.
              </p>
              <div className="pt-2 border-t border-slate-300 flex items-center justify-between text-[11px] font-semibold text-emerald-800">
                <span>Digitally Signed &amp; Timestamped</span>
                <span>{new Date(selectedAgreement.signedAt || Date.now()).toLocaleString()}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setSelectedAgreement(null)}
                className="px-5 py-2 rounded-xl bg-trust-blue text-white text-xs font-semibold shadow"
              >
                Close Agreement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

