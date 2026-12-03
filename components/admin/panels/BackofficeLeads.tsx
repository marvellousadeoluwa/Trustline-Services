'use client';

import React, { useState } from 'react';
import {
  Mail,
  Download,
  FileText,
  PhoneCall,
  Newspaper,
  CheckCircle2,
} from 'lucide-react';
import {
  BlogStore,
  ConsultationLead,
  NewsletterSubscriber,
} from '@/lib/blog-data';
import { WaitlistEntry } from '../AdminDashboard';

interface BackofficeLeadsProps {
  waitlist: WaitlistEntry[];
  consultations: ConsultationLead[];
  subscribers: NewsletterSubscriber[];
  onRefresh: () => void;
}

export default function BackofficeLeads({
  waitlist,
  consultations,
  subscribers,
  onRefresh,
}: BackofficeLeadsProps) {
  const [activeTab, setActiveTab] = useState<'waitlist' | 'consultations' | 'newsletter'>('waitlist');
  const [exporting, setExporting] = useState(false);

  const handleExportWaitlist = async () => {
    setExporting(true);
    try {
      const res = await fetch('/api/admin/export');
      if (res.ok) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'waitlist-signups.csv';
        a.click();
        URL.revokeObjectURL(url);
        return;
      }
      throw new Error('Fallback to local export');
    } catch {
      const csv = [
        'email,created_at',
        ...waitlist.map((w) => `"${w.email}","${w.created_at}"`),
      ].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'waitlist-signups.csv';
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  };

  const handleExportSubscribers = () => {
    const csv = [
      'email,subscribed_at',
      ...subscribers.map((s) => `"${s.email}","${s.subscribedAt}"`),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'blog-newsletter-subscribers.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleStatusChange = (id: string, status: ConsultationLead['status']) => {
    BlogStore.updateConsultationStatus(id, status);
    onRefresh();
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <Mail className="w-6 h-6 text-brand-gold" />
            Leads, Waitlist &amp; Newsletter
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage Workforce Blueprint signups, inbound executive consultation requests, and Trustline Journal subscribers.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === 'waitlist' && (
            <button
              onClick={handleExportWaitlist}
              disabled={exporting}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-gold text-trust-blue font-bold text-xs shadow-sm hover:bg-brand-gold/90"
            >
              <Download className="w-3.5 h-3.5" />
              {exporting ? 'Exporting...' : 'Export Waitlist CSV'}
            </button>
          )}
          {activeTab === 'newsletter' && (
            <button
              onClick={handleExportSubscribers}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-gold text-trust-blue font-bold text-xs shadow-sm hover:bg-brand-gold/90"
            >
              <Download className="w-3.5 h-3.5" />
              Export Subscribers CSV
            </button>
          )}
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 w-fit">
        <button
          onClick={() => setActiveTab('waitlist')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'waitlist'
              ? 'bg-trust-blue text-white shadow-sm'
              : 'text-slate-600 hover:text-trust-blue'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          Blueprint Waitlist ({waitlist.length})
        </button>
        <button
          onClick={() => setActiveTab('consultations')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'consultations'
              ? 'bg-trust-blue text-white shadow-sm'
              : 'text-slate-600 hover:text-trust-blue'
          }`}
        >
          <PhoneCall className="w-3.5 h-3.5" />
          Consultation Leads ({consultations.length})
        </button>
        <button
          onClick={() => setActiveTab('newsletter')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'newsletter'
              ? 'bg-trust-blue text-white shadow-sm'
              : 'text-slate-600 hover:text-trust-blue'
          }`}
        >
          <Newspaper className="w-3.5 h-3.5" />
          Blog Subscribers ({subscribers.length})
        </button>
      </div>

      {/* Tab 1: Blueprint Waitlist */}
      {activeTab === 'waitlist' && (
        <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-xs">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3 font-semibold">Email Address</th>
                <th className="px-4 py-3 font-semibold">Captured At</th>
                <th className="px-4 py-3 font-semibold">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {waitlist.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-semibold text-trust-blue">{row.email}</td>
                  <td className="px-4 py-3 text-slate-500">
                    {new Date(row.created_at).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-trust-blue text-[10px] font-bold">
                      Workforce Blueprint
                    </span>
                  </td>
                </tr>
              ))}
              {waitlist.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-4 py-12 text-center text-slate-400">
                    No Blueprint waitlist signups recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: Consultation Requests */}
      {activeTab === 'consultations' && (
        <div className="space-y-3">
          {consultations.map((c) => (
            <div
              key={c.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-sm font-display font-bold text-trust-blue">{c.name}</h4>
                  <span className="text-xs text-slate-500">• {c.company}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold">
                    {c.service}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{c.message}</p>
                <div className="text-[11px] text-slate-400 flex items-center gap-3 flex-wrap">
                  <span>{c.email}</span>
                  {c.phone && <span>• {c.phone}</span>}
                  {c.headcount && <span>• {c.headcount}</span>}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={c.status}
                  onChange={(e) =>
                    handleStatusChange(c.id, e.target.value as ConsultationLead['status'])
                  }
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-trust-blue bg-slate-50"
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Blog Newsletter Subscribers */}
      {activeTab === 'newsletter' && (
        <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-xs">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3 font-semibold">Subscriber Email</th>
                <th className="px-4 py-3 font-semibold">Subscribed On</th>
                <th className="px-4 py-3 font-semibold">Compliance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {subscribers.map((sub) => (
                <tr key={sub.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-semibold text-trust-blue">{sub.email}</td>
                  <td className="px-4 py-3 text-slate-500">
                    {new Date(sub.subscribedAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" /> NDPA Opt-In
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
