'use client';

import React, { useState, useEffect } from 'react';
import {
  ScrollText,
  CheckCircle2,
  Clock,
  Eye,
  ShieldCheck,
  X,
  FileCheck,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  EmployeeSession,
  CompanyPolicy,
  HrExtendedStore,
} from '@/lib/hr-center';

interface EmployeePoliciesProps {
  session: EmployeeSession;
}

export default function EmployeePolicies({ session }: EmployeePoliciesProps) {
  const { employee, company } = session;

  const [policies, setPolicies] = useState<CompanyPolicy[]>([]);
  const [activePolicy, setActivePolicy] = useState<CompanyPolicy | null>(null);
  const [acknowledgedIds, setAcknowledgedIds] = useState<Set<string>>(new Set());

  const loadData = () => {
    const list = HrExtendedStore.getPolicies(company.id);
    setPolicies(list);

    // Check acknowledgements
    const acks = new Set<string>();
    list.forEach((p) => {
      const records = HrExtendedStore.getAcknowledgements(p.id);
      if (records.some((r) => r.staffId === employee.id)) {
        acks.add(p.id);
      }
    });
    setAcknowledgedIds(acks);
  };

  useEffect(() => {
    loadData();
  }, [company.id, employee.id]);

  const handleAcknowledge = (policy: CompanyPolicy) => {
    HrExtendedStore.saveAcknowledgement({
      id: `ack_${Date.now()}_${policy.id}`,
      policyId: policy.id,
      staffId: employee.id,
      staffName: employee.name,
      acknowledgedAt: new Date().toISOString(),
    });

    loadData();
    setActivePolicy(null);
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
          <ScrollText className="w-6 h-6 text-brand-gold" />
          Company Policies & Compliance Standards
        </h2>
        <p className="text-xs text-trust-blue/70">
          Review employee handbooks, confidentiality guidelines, and statutory workplace conduct obligations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {policies.length === 0 ? (
          <div className="col-span-full py-16 text-center text-trust-blue/60 bg-white/50 border border-white/80 rounded-3xl">
            <ScrollText className="w-8 h-8 text-trust-blue/30 mx-auto mb-2" />
            No published policies currently active.
          </div>
        ) : (
          policies.map((p) => {
            const isAck = acknowledgedIds.has(p.id);
            return (
              <div
                key={p.id}
                className="p-5 rounded-2xl bg-white/70 border border-white/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-trust-blue/10 text-trust-blue">
                      {p.type}
                    </span>
                    <span className="text-[10px] font-bold text-trust-blue/50">v{p.version}</span>
                  </div>

                  <h3 className="font-bold text-sm text-trust-blue">{p.title}</h3>
                  <p className="text-xs text-trust-blue/70 line-clamp-3 leading-relaxed">
                    {p.content}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-border-grey/50 flex items-center justify-between text-xs">
                  {isAck ? (
                    <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Acknowledged
                    </span>
                  ) : p.requiresAcknowledgement ? (
                    <span className="text-[10px] font-bold text-amber-600 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> Sign-off Required
                    </span>
                  ) : (
                    <span className="text-[10px] text-trust-blue/50">Reference Document</span>
                  )}

                  <button
                    onClick={() => setActivePolicy(p)}
                    className="text-xs font-semibold text-brand-gold hover:underline flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" /> Read
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* View Policy Modal with Acknowledge Button */}
      {activePolicy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm" onClick={() => setActivePolicy(null)} />
          <div className="relative w-full max-w-xl rounded-3xl border border-white/80 p-6 sm:p-8 shadow-2xl bg-white z-10 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b pb-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-trust-blue/10 text-trust-blue">
                  {activePolicy.type} • v{activePolicy.version}
                </span>
                <h3 className="text-xl font-display font-bold text-trust-blue mt-1">
                  {activePolicy.title}
                </h3>
              </div>
              <button onClick={() => setActivePolicy(null)} className="p-1 text-trust-blue/60 hover:text-trust-blue">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="prose prose-sm text-xs text-trust-blue/80 whitespace-pre-wrap leading-relaxed py-2">
              {activePolicy.content}
            </div>

            <div className="pt-3 border-t flex items-center justify-between">
              {acknowledgedIds.has(activePolicy.id) ? (
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> You digitally signed this policy.
                </span>
              ) : activePolicy.requiresAcknowledgement ? (
                <button
                  onClick={() => handleAcknowledge(activePolicy)}
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold shadow hover:bg-emerald-800 flex items-center gap-1.5"
                >
                  <FileCheck className="w-4 h-4" />
                  I Acknowledge & Agree to Terms
                </button>
              ) : (
                <span className="text-xs text-trust-blue/50">For information only.</span>
              )}

              <button
                onClick={() => setActivePolicy(null)}
                className="px-5 py-2 rounded-xl bg-trust-blue text-white text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

