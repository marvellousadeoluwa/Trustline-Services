'use client';

import React, { useState } from 'react';
import {
  Settings,
  Building2,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Globe,
  Mail,
  Save,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  CompanyTenant,
  HrAuthSession,
} from '@/lib/hr-center';

interface SettingsPanelProps {
  company: CompanyTenant;
  session: HrAuthSession;
}

export default function SettingsPanel({ company, session }: SettingsPanelProps) {
  const [name, setName] = useState(company.name);
  const [industry, setIndustry] = useState(company.industry);
  const [companySize, setCompanySize] = useState(company.companySize);
  const [saved, setSaved] = useState(false);

  // Compliance checklist stored in local state/storage
  const storageKey = `trustline_compliance_${company.id}`;
  const [compliance, setCompliance] = useState<Record<string, boolean>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(storageKey);
        if (stored) return JSON.parse(stored);
      } catch {}
    }
    return {
      paye: true,
      pension: true,
      nhf: false,
      nsitf: false,
      itf: false,
      ndpa: true,
    };
  });

  const toggleCompliance = (key: string) => {
    const updated = { ...compliance, [key]: !compliance[key] };
    setCompliance(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
          <Settings className="w-6 h-6 text-brand-gold" />
          Company Settings & Statutory Framework
        </h2>
        <p className="text-xs text-trust-blue/70">
          Manage corporate credentials, tenant routing, and audit defensibility parameters.
        </p>
      </div>

      {saved && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Organization settings saved successfully.</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Form */}
        <div className="lg:col-span-2 relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/60 space-y-5">
          <GlassOverlay variant="light" withRefraction={false} />

          <form onSubmit={handleSaveSettings} className="relative z-10 space-y-4 text-xs">
            <h3 className="text-base font-bold text-trust-blue border-b pb-2">
              Corporate Profile Information
            </h3>

            <div>
              <label className="block font-semibold text-trust-blue mb-1">Company Registered Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-trust-blue mb-1">Industry Sector</label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                >
                  <option value="Logistics & Supply Chain">Logistics & Supply Chain</option>
                  <option value="Fintech & Financial Services">Fintech & Finance</option>
                  <option value="Manufacturing & Retail">Manufacturing & Retail</option>
                  <option value="Education & Healthcare">Education & Healthcare</option>
                  <option value="NGO & Micro-enterprise">NGO & Micro-enterprise</option>
                  <option value="Professional Services">Professional Services</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">Organization Size</label>
                <select
                  value={companySize}
                  onChange={(e) => setCompanySize(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                >
                  <option value="1 - 10 staff">1 - 10 staff</option>
                  <option value="10 - 50 staff">10 - 50 staff</option>
                  <option value="50 - 150 staff">50 - 150 staff</option>
                  <option value="150+ staff">150+ staff</option>
                </select>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-trust-blue/5 border border-trust-blue/10 space-y-2 mt-4">
              <span className="font-semibold text-trust-blue flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-trust-blue/60" />
                Immutable Multi-Tenant Routing
              </span>
              <p className="text-[11px] text-trust-blue/70">
                Your company workspace subdomain is permanently anchored to:{' '}
                <strong className="text-trust-blue font-mono">
                  https://{company.subdomain}.trustlineprofessional.com
                </strong>
                . To request a vanity DNS change, please contact Trustline Support.
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-trust-blue text-white font-semibold shadow hover:bg-trust-blue/90"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </form>
        </div>

        {/* Right 1 Col: Nigerian Statutory Compliance Checklist */}
        <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/60 space-y-4">
          <GlassOverlay variant="light" withRefraction={false} />

          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-sm text-trust-blue">
                Nigerian Statutory Compliance
              </h3>
            </div>
            <p className="text-[11px] text-trust-blue/70">
              Audit readiness checklist under Nigerian Corporate & Labour governance laws.
            </p>

            <div className="space-y-2.5 pt-2 text-xs">
              <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 border border-white/90 cursor-pointer">
                <input
                  type="checkbox"
                  checked={compliance.paye}
                  onChange={() => toggleCompliance('paye')}
                  className="mt-0.5 rounded text-trust-blue focus:ring-trust-blue"
                />
                <div>
                  <span className="font-semibold text-trust-blue block">State PAYE Tax Filing</span>
                  <span className="text-[10px] text-trust-blue/60">Registered with LIRS/State IRS</span>
                </div>
              </label>

              <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 border border-white/90 cursor-pointer">
                <input
                  type="checkbox"
                  checked={compliance.pension}
                  onChange={() => toggleCompliance('pension')}
                  className="mt-0.5 rounded text-trust-blue focus:ring-trust-blue"
                />
                <div>
                  <span className="font-semibold text-trust-blue block">PenCom Pension Compliance</span>
                  <span className="text-[10px] text-trust-blue/60">PRA 2014 Employer code active</span>
                </div>
              </label>

              <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 border border-white/90 cursor-pointer">
                <input
                  type="checkbox"
                  checked={compliance.nhf}
                  onChange={() => toggleCompliance('nhf')}
                  className="mt-0.5 rounded text-trust-blue focus:ring-trust-blue"
                />
                <div>
                  <span className="font-semibold text-trust-blue block">National Housing Fund (NHF)</span>
                  <span className="text-[10px] text-trust-blue/60">Remitting to FMBN</span>
                </div>
              </label>

              <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 border border-white/90 cursor-pointer">
                <input
                  type="checkbox"
                  checked={compliance.nsitf}
                  onChange={() => toggleCompliance('nsitf')}
                  className="mt-0.5 rounded text-trust-blue focus:ring-trust-blue"
                />
                <div>
                  <span className="font-semibold text-trust-blue block">NSITF ECA Scheme (1%)</span>
                  <span className="text-[10px] text-trust-blue/60">Employee Compensation Act</span>
                </div>
              </label>

              <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/80 border border-white/90 cursor-pointer">
                <input
                  type="checkbox"
                  checked={compliance.ndpa}
                  onChange={() => toggleCompliance('ndpa')}
                  className="mt-0.5 rounded text-trust-blue focus:ring-trust-blue"
                />
                <div>
                  <span className="font-semibold text-trust-blue block">NDPA 2023 Employee Privacy</span>
                  <span className="text-[10px] text-trust-blue/60">NDPC Data processing audit filed</span>
                </div>
              </label>
            </div>

            <div className="pt-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-brand-gold/15 text-brand-gold border border-brand-gold/30">
                People Shield Audit-Ready
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
