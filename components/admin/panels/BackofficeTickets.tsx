'use client';

import React, { useState } from 'react';
import {
  Ticket,
  Search,
  MessageSquare,
  Send,
  X,
  Trash2,
  Building2,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react';
import {
  CompanyTenant,
  HRTicket,
  HrExtendedStore,
} from '@/lib/hr-center';

interface BackofficeTicketsProps {
  companies: CompanyTenant[];
  tickets: HRTicket[];
  onRefresh: () => void;
}

export default function BackofficeTickets({
  companies,
  tickets,
  onRefresh,
}: BackofficeTicketsProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [companyFilter, setCompanyFilter] = useState('All');

  const [selectedTicket, setSelectedTicket] = useState<HRTicket | null>(null);
  const [replyText, setReplyText] = useState('');
  const [targetStatus, setTargetStatus] = useState<HRTicket['status']>('Resolved');

  const getCompanyName = (companyId: string) =>
    companies.find((c) => c.id === companyId)?.name || 'Tenant Organization';

  const openModal = (t: HRTicket) => {
    setSelectedTicket(t);
    setReplyText(t.adminResponse || '');
    setTargetStatus(t.status === 'Open' ? 'In Progress' : t.status);
  };

  const handleSaveReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket) return;
    HrExtendedStore.updateTicketStatus(selectedTicket.id, targetStatus, replyText.trim());
    onRefresh();
    setSelectedTicket(null);
  };

  const handleDelete = (id: string) => {
    if (!confirm('Remove this ticket record permanently?')) return;
    HrExtendedStore.deleteTicket(id);
    onRefresh();
  };

  const filtered = tickets.filter((t) => {
    const matchesSearch =
      t.subject.toLowerCase().includes(search.toLowerCase()) ||
      t.staffName.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
    const matchesCompany = companyFilter === 'All' || t.companyId === companyFilter;
    return matchesSearch && matchesStatus && matchesCompany;
  });

  const openCount = tickets.filter((t) => t.status === 'Open').length;
  const inProgressCount = tickets.filter((t) => t.status === 'In Progress').length;
  const resolvedCount = tickets.filter((t) => t.status === 'Resolved' || t.status === 'Closed').length;

  return (
    <div className="p-6 sm:p-8 space-y-6">
      <div>
        <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
          <Ticket className="w-6 h-6 text-brand-gold" />
          Global Support &amp; Advisory Tickets
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Respond to, escalate, and resolve staff &amp; client tickets across every tenant workspace.
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-rose-200/80 bg-white p-4 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase text-slate-500">Open Tickets</p>
            <p className="text-2xl font-display font-bold text-rose-600 mt-0.5">{openCount}</p>
          </div>
          <AlertCircle className="w-6 h-6 text-rose-500" />
        </div>
        <div className="rounded-2xl border border-amber-200/80 bg-white p-4 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase text-slate-500">In Progress</p>
            <p className="text-2xl font-display font-bold text-amber-600 mt-0.5">{inProgressCount}</p>
          </div>
          <Clock className="w-6 h-6 text-amber-500" />
        </div>
        <div className="rounded-2xl border border-emerald-200/80 bg-white p-4 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase text-slate-500">Resolved / Closed</p>
            <p className="text-2xl font-display font-bold text-emerald-700 mt-0.5">{resolvedCount}</p>
          </div>
          <CheckCircle2 className="w-6 h-6 text-emerald-600" />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search subject, staff member, or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs text-trust-blue focus:outline-none"
          />
        </div>
        <div className="md:col-span-4">
          <select
            value={companyFilter}
            onChange={(e) => setCompanyFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium text-trust-blue bg-white"
          >
            <option value="All">All Companies</option>
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium text-trust-blue bg-white"
          >
            <option value="All">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Tickets List */}
      <div className="space-y-3">
        {filtered.map((t) => (
          <div
            key={t.id}
            className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-brand-gold/70 transition-all space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-100 text-[10px] font-bold text-slate-700">
                    <Building2 className="w-3 h-3 text-brand-gold" />
                    {getCompanyName(t.companyId)}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-trust-blue/10 text-trust-blue">
                    {t.type}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                      t.priority === 'High'
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : t.priority === 'Medium'
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    {t.priority} Priority
                  </span>
                </div>
                <h3 className="text-sm font-display font-bold text-trust-blue">{t.subject}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{t.description}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
                <span
                  className={`px-3 py-1 rounded-full text-[11px] font-bold border ${
                    t.status === 'Resolved' || t.status === 'Closed'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : t.status === 'In Progress'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-rose-50 text-rose-700 border-rose-200'
                  }`}
                >
                  {t.status}
                </span>
                <button
                  onClick={() => openModal(t)}
                  className="px-3 py-1.5 rounded-xl bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue/90 inline-flex items-center gap-1.5 shadow-xs"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-brand-gold" />
                  Respond
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="p-1.5 rounded-xl border border-slate-200 text-rose-500 hover:bg-rose-50"
                  title="Delete Ticket"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {t.adminResponse && (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs text-slate-700">
                <span className="font-bold text-trust-blue">Super Admin / HR Response: </span>
                {t.adminResponse}
              </div>
            )}

            <div className="text-[11px] text-slate-400 flex items-center justify-between pt-1">
              <span>Raised by: <strong className="text-slate-600">{t.staffName}</strong></span>
              <span>{new Date(t.createdAt).toLocaleString()}</span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="py-14 text-center rounded-2xl border border-slate-200 bg-white text-xs text-slate-400">
            No matching tickets across platform workspaces.
          </div>
        )}
      </div>

      {/* Response Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-display font-bold text-trust-blue">
                Resolve Ticket: {selectedTicket.subject}
              </h3>
              <button
                onClick={() => setSelectedTicket(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveReply} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-trust-blue mb-1">Update Status</label>
                <select
                  value={targetStatus}
                  onChange={(e) => setTargetStatus(e.target.value as HRTicket['status'])}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue bg-white font-semibold"
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">
                  Official Advisory / Admin Response
                </label>
                <textarea
                  rows={4}
                  required
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Provide official guidance or resolution steps..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedTicket(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-trust-blue text-white font-semibold hover:bg-trust-blue/90 inline-flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5 text-brand-gold" />
                  Transmit Resolution
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
