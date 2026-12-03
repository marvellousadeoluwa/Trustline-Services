'use client';

import React, { useState, useEffect } from 'react';
import {
  ScrollText,
  Plus,
  ShieldCheck,
  CheckCircle2,
  FileText,
  X,
  ExternalLink,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  CompanyTenant,
  CompanyPolicy,
  HrExtendedStore,
} from '@/lib/hr-center';

interface PoliciesPanelProps {
  company: CompanyTenant;
}

const POLICY_TYPES = [
  'Leave Policy',
  'Remote Work',
  'Anti-Harassment',
  'Code of Conduct',
  'NDA',
  'IT Policy',
  'General',
] as const;

export default function PoliciesPanel({ company }: PoliciesPanelProps) {
  const [policies, setPolicies] = useState<CompanyPolicy[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<CompanyPolicy | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [type, setType] = useState<CompanyPolicy['type']>('Code of Conduct');
  const [content, setContent] = useState('');
  const [version, setVersion] = useState('1.0');
  const [requiresAck, setRequiresAck] = useState(true);

  const loadPolicies = () => {
    if (company?.id) {
      setPolicies(HrExtendedStore.getPolicies(company.id));
    }
  };

  useEffect(() => {
    loadPolicies();
  }, [company?.id]);

  const handleCreatePolicy = (e: React.FormEvent) => {
    e.preventDefault();
    const newPolicy: CompanyPolicy = {
      id: `pol_${Date.now()}`,
      companyId: company.id,
      title: title.trim(),
      type,
      content: content.trim(),
      version: version.trim() || '1.0',
      isActive: true,
      requiresAcknowledgement: requiresAck,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    HrExtendedStore.savePolicy(newPolicy);
    loadPolicies();
    setIsModalOpen(false);

    // Reset
    setTitle('');
    setContent('');
    setVersion('1.0');
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <ScrollText className="w-6 h-6 text-brand-gold" />
            Company Policies & Employee Handbooks
          </h2>
          <p className="text-xs text-trust-blue/70">
            Publish legally binding workplace handbooks, NDAs, and conduct guidelines governed by Nigerian Labour Act & NDPA 2023.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold shadow hover:bg-trust-blue/90 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Draft New Policy
        </button>
      </div>

      {/* Grid of Policies */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {policies.length === 0 ? (
          <div className="col-span-full py-16 text-center text-trust-blue/60 bg-white/50 border border-white/80 rounded-3xl">
            <ScrollText className="w-8 h-8 text-trust-blue/30 mx-auto mb-2" />
            No active policies published. Click "Draft New Policy" to create your first standard.
          </div>
        ) : (
          policies.map((p) => (
            <div
              key={p.id}
              className="relative overflow-hidden rounded-2xl border border-white/90 p-5 shadow-sm bg-white/70 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-trust-blue/10 text-trust-blue">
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
                {p.requiresAcknowledgement ? (
                  <span className="text-[10px] font-semibold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Mandated Ack
                  </span>
                ) : (
                  <span className="text-[10px] text-trust-blue/40">Reference only</span>
                )}

                <button
                  onClick={() => setActivePolicy(p)}
                  className="text-xs font-semibold text-brand-gold hover:underline"
                >
                  Read Policy →
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal: View Policy Document */}
      {activePolicy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm" onClick={() => setActivePolicy(null)} />
          <div className="relative w-full max-w-xl rounded-3xl border border-white/80 p-6 shadow-2xl bg-white z-10 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b pb-3">
              <div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-trust-blue/10 text-trust-blue">
                  {activePolicy.type} • v{activePolicy.version}
                </span>
                <h3 className="text-xl font-bold text-trust-blue mt-1">{activePolicy.title}</h3>
              </div>
              <button onClick={() => setActivePolicy(null)} className="p-1 text-trust-blue/60 hover:text-trust-blue">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="prose prose-sm text-xs text-trust-blue/80 whitespace-pre-wrap leading-relaxed py-2">
              {activePolicy.content}
            </div>

            <div className="pt-3 border-t flex justify-end">
              <button
                onClick={() => setActivePolicy(null)}
                className="px-5 py-2 rounded-xl bg-trust-blue text-white text-xs font-semibold shadow"
              >
                Close Policy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Draft Policy */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-lg rounded-3xl border border-white/80 p-6 shadow-2xl bg-white z-10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-trust-blue">Draft Corporate Policy</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-trust-blue/60 hover:text-trust-blue">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePolicy} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-trust-blue mb-1">Policy Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Remote Work & Confidentiality Policy"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Policy Category</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  >
                    {POLICY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Version</label>
                  <input
                    type="text"
                    value={version}
                    onChange={(e) => setVersion(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">Policy Terms & Body *</label>
                <textarea
                  required
                  rows={6}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Outline the rules, employee responsibilities, disciplinary actions, and legal adherence..."
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                />
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer font-semibold text-trust-blue">
                  <input
                    type="checkbox"
                    checked={requiresAck}
                    onChange={(e) => setRequiresAck(e.target.checked)}
                    className="rounded text-trust-blue focus:ring-trust-blue"
                  />
                  Require Digital Employee Acknowledgement & Signature
                </label>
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
                  Publish Policy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
