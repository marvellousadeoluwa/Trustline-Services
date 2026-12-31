'use client';

import React, { useState, useEffect } from 'react';
import {
  Settings,
  Download,
  RefreshCw,
  ShieldCheck,
  Globe,
  Mail,
  Phone,
  CheckCircle2,
  Building2,
  Save,
} from 'lucide-react';
import {
  SITE_NAME,
  SITE_URL,
  CONTACT_EMAIL,
  DPO_EMAIL,
  PHONE_DISPLAY,
  HERO_MEDIA_CONFIG,
  DEFAULT_FIRM_CREDENTIALS,
  FirmCredentialsProfile,
  FirmProfileStore,
} from '@/lib/site';
import { HrStore, HrExtendedStore } from '@/lib/hr-center';
import { BlogStore } from '@/lib/blog-data';
import { ProofStore } from '@/lib/proof-data';

interface BackofficeSettingsProps {
  onRefresh: () => void;
}

export default function BackofficeSettings({ onRefresh }: BackofficeSettingsProps) {
  const [notice, setNotice] = useState('');
  const [profile, setProfile] = useState<FirmCredentialsProfile>(DEFAULT_FIRM_CREDENTIALS);

  useEffect(() => {
    setProfile(FirmProfileStore.getProfile());
  }, []);

  const handleSaveCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    FirmProfileStore.saveProfile(profile);
    setNotice('Firm credentials, licensing disclosures, and office details saved.');
  };

  const handleExportSnapshot = () => {
    const snapshot = {
      exportedAt: new Date().toISOString(),
      firmCredentials: FirmProfileStore.getProfile(),
      companies: HrStore.getCompanies(),
      staff: HrStore.getStaff(),
      payrollRuns: HrExtendedStore.getAllPayrollRuns(),
      tickets: HrExtendedStore.getAllTickets(),
      blogPosts: BlogStore.getPosts(true),
      proofContent: ProofStore.getContent(),
      newsletterSubscribers: BlogStore.getSubscribers(),
      consultations: BlogStore.getConsultations(),
    };

    const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trustline-backoffice-snapshot-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice('Platform JSON snapshot downloaded successfully.');
  };

  const handleResetDemoCache = () => {
    if (
      !confirm(
        'Reset local browser demo data (Companies, Staff, Blog edits, Tickets) back to factory seed defaults?'
      )
    ) {
      return;
    }

    const keys = [
      'trustline_hr_companies',
      'trustline_hr_staff',
      'trustline_hr_payroll_runs',
      'trustline_hr_leave_requests',
      'trustline_hr_attendance',
      'trustline_hr_notices',
      'trustline_hr_tickets',
      'trustline_hr_policies',
      'trustline_hr_wallet_requests',
      'trustline_hr_exit_requests',
      'trustline_blog_posts',
      'trustline_blog_subscribers',
      'trustline_consultation_leads',
      'trustline_firm_credentials_profile',
      'trustline_proof_data',
    ];
    keys.forEach((k) => localStorage.removeItem(k));
    setProfile(DEFAULT_FIRM_CREDENTIALS);
    onRefresh();
    setNotice('Local demo seed data restored to factory defaults.');
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      <div>
        <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
          <Settings className="w-6 h-6 text-brand-gold" />
          Platform &amp; Site Configuration
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Manage corporate credentials, licensing disclosures, physical address, and platform data backups.
        </p>
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          {notice}
        </div>
      )}

      {/* Editable Firm Credentials & Licensing Disclosures */}
      <form
        onSubmit={handleSaveCredentials}
        className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-display font-bold text-trust-blue flex items-center gap-2">
            <Building2 className="w-4 h-4 text-brand-gold" />
            Corporate Credentials, Licences &amp; Physical Address
          </h3>
          <span className="text-[11px] font-semibold text-slate-400">
            Updates client compliance packs
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label htmlFor="cred-principal" className="block font-semibold text-trust-blue mb-1">
              Lead Principal
            </label>
            <input
              id="cred-principal"
              type="text"
              value={profile.leadPrincipal}
              onChange={(e) => setProfile({ ...profile, leadPrincipal: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
            />
          </div>
          <div>
            <label htmlFor="cred-rc" className="block font-semibold text-trust-blue mb-1">
              CAC Registration Number
            </label>
            <input
              id="cred-rc"
              type="text"
              value={profile.rcNumber}
              onChange={(e) => setProfile({ ...profile, rcNumber: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono text-trust-blue"
            />
          </div>
          <div>
            <label htmlFor="cred-citn" className="block font-semibold text-trust-blue mb-1">
              CITN Licence / Membership Ref
            </label>
            <input
              id="cred-citn"
              type="text"
              value={profile.citnLicence}
              onChange={(e) => setProfile({ ...profile, citnLicence: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
            />
          </div>
          <div>
            <label htmlFor="cred-cipm" className="block font-semibold text-trust-blue mb-1">
              CIPM Licence / Membership Ref
            </label>
            <input
              id="cred-cipm"
              type="text"
              value={profile.cipmLicence}
              onChange={(e) => setProfile({ ...profile, cipmLicence: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
            />
          </div>
          <div>
            <label htmlFor="cred-recruiter" className="block font-semibold text-trust-blue mb-1">
              Ministry of Labour Recruiter&apos;s Licence
            </label>
            <input
              id="cred-recruiter"
              type="text"
              value={profile.recruiterLicence}
              onChange={(e) => setProfile({ ...profile, recruiterLicence: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
            />
          </div>
          <div>
            <label htmlFor="cred-address" className="block font-semibold text-trust-blue mb-1">
              Physical Street Address
            </label>
            <input
              id="cred-address"
              type="text"
              value={profile.streetAddress}
              onChange={(e) => setProfile({ ...profile, streetAddress: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue/90 shadow-xs"
          >
            <Save className="w-3.5 h-3.5 text-brand-gold" />
            Save Credential Disclosures
          </button>
        </div>
      </form>

      {/* Site Constants Card */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4">
        <h3 className="text-sm font-display font-bold text-trust-blue flex items-center gap-2">
          <Globe className="w-4 h-4 text-brand-gold" />
          Global Brand &amp; Contact Constants (lib/site.ts)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-[10px] font-semibold uppercase text-slate-400">Registered Entity</p>
            <p className="font-bold text-trust-blue mt-0.5">{SITE_NAME}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-[10px] font-semibold uppercase text-slate-400">Canonical URL</p>
            <p className="font-mono font-semibold text-trust-blue mt-0.5">{SITE_URL}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-brand-gold shrink-0" />
            <div>
              <p className="text-[10px] font-semibold uppercase text-slate-400">Support &amp; DPO Mail</p>
              <p className="font-semibold text-trust-blue">
                {CONTACT_EMAIL} · {DPO_EMAIL}
              </p>
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-brand-gold shrink-0" />
            <div>
              <p className="text-[10px] font-semibold uppercase text-slate-400">Direct Advisory Line</p>
              <p className="font-semibold text-trust-blue">{PHONE_DISPLAY}</p>
            </div>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-200/60 text-xs flex items-center justify-between gap-2">
          <span className="font-semibold text-trust-blue flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-brand-gold" />
            Homepage Hero Widget Mode
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white border border-blue-200 text-[11px] font-bold text-trust-blue">
            {HERO_MEDIA_CONFIG.type.toUpperCase()} — PAYE &amp; PenCom Calculator
          </span>
        </div>
      </div>

      {/* Data Utilities */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4">
        <h3 className="text-sm font-display font-bold text-trust-blue">
          Data Governance &amp; Backup Utilities
        </h3>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleExportSnapshot}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue/90 shadow-sm"
          >
            <Download className="w-4 h-4 text-brand-gold" />
            Export Full Platform JSON Backup
          </button>
          <button
            onClick={handleResetDemoCache}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-rose-200 text-rose-600 text-xs font-semibold hover:bg-rose-50"
          >
            <RefreshCw className="w-4 h-4" />
            Reset Local Demo Data to Seed Defaults
          </button>
        </div>
      </div>
    </div>
  );
}
