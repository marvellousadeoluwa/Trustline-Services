'use client';

import React, { useState, useEffect } from 'react';
import {
  Ticket,
  CheckCircle2,
  Clock,
  AlertCircle,
  MessageSquare,
  Search,
  Filter,
  X,
  Send,
  User,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  CompanyTenant,
  StaffProfile,
  HRTicket,
  HrExtendedStore,
} from '@/lib/hr-center';

interface AdminTicketsProps {
  company: CompanyTenant;
  staffList: StaffProfile[];
}

export default function AdminTickets({ company, staffList }: AdminTicketsProps) {
  const [tickets, setTickets] = useState<HRTicket[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Selected Ticket for Modal Response
  const [selectedTicket, setSelectedTicket] = useState<HRTicket | null>(null);
  const [replyText, setReplyText] = useState('');
  const [targetStatus, setTargetStatus] = useState<HRTicket['status']>('Resolved');

  const loadTickets = () => {
    if (company?.id) {
      const data = HrExtendedStore.getTickets(company.id);
      setTickets(data);
    }
  };

  useEffect(() => {
    loadTickets();
  }, [company?.id]);

  const handleOpenResponse = (t: HRTicket) => {
    setSelectedTicket(t);
    setReplyText(t.adminResponse || '');
    setTargetStatus(t.status === 'Open' ? 'In Progress' : t.status);
  };

  const handleSaveResponse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket) return;

    HrExtendedStore.updateTicketStatus(selectedTicket.id, targetStatus, replyText.trim());
    loadTickets();
    setSelectedTicket(null);
  };

  const filteredTickets = tickets.filter((t) => {
    const matchesSearch =
      t.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.staffName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
    const matchesCategory = categoryFilter === 'All' || t.type === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const openCount = tickets.filter((t) => t.status === 'Open').length;
  const inProgressCount = tickets.filter((t) => t.status === 'In Progress').length;
  const resolvedCount = tickets.filter((t) => t.status === 'Resolved' || t.status === 'Closed').length;

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <Ticket className="w-6 h-6 text-brand-gold" />
            Employee Support Tickets & Grievance Desk
          </h2>
          <p className="text-xs text-trust-blue/70">
            Review, investigate, and resolve workplace inquiries across payroll, taxation, leave calculations, and IT support.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm bg-white/70">
          <GlassOverlay variant="light" withRefraction={false} />
          <p className="text-xs font-semibold uppercase tracking-wider text-trust-blue/70">
            Open Inquiries
          </p>
          <h3 className="text-3xl font-display font-bold text-amber-600 mt-1">
            {openCount}
          </h3>
          <p className="text-[11px] text-amber-700 mt-2 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Awaiting administrator investigation
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm bg-white/70">
          <GlassOverlay variant="light" withRefraction={false} />
          <p className="text-xs font-semibold uppercase tracking-wider text-trust-blue/70">
            In Progress
          </p>
          <h3 className="text-3xl font-display font-bold text-trust-blue mt-1">
            {inProgressCount}
          </h3>
          <p className="text-[11px] text-trust-blue/60 mt-2">
            Under active review with finance or IT
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/80 p-5 shadow-sm bg-white/70">
          <GlassOverlay variant="light" withRefraction={false} />
          <p className="text-xs font-semibold uppercase tracking-wider text-trust-blue/70">
            Resolved Tickets
          </p>
          <h3 className="text-3xl font-display font-bold text-emerald-700 mt-1">
            {resolvedCount}
          </h3>
          <p className="text-[11px] text-emerald-600 mt-2 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Successfully closed with audit record
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4">
        <GlassOverlay variant="light" withRefraction={false} />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-trust-blue/40" />
              <input
                type="text"
                placeholder="Search tickets by employee, subject..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-xl border border-white/90 bg-white/90 text-xs text-trust-blue placeholder:text-trust-blue/40 focus:outline-none focus:ring-2 focus:ring-trust-blue w-60 sm:w-72 shadow-inner"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-trust-blue/60" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-white/90 bg-white/90 text-xs font-medium text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue shadow-inner"
              >
                <option value="All">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-white/90 bg-white/90 text-xs font-medium text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue shadow-inner"
              >
                <option value="All">All Categories</option>
                <option value="Payroll Query">Payroll Query</option>
                <option value="Leave Issue">Leave Issue</option>
                <option value="IT Support">IT Support</option>
                <option value="HR Issue">HR Issue</option>
                <option value="Policy Query">Policy Query</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <span className="text-xs text-trust-blue/60 font-medium">
            Showing {filteredTickets.length} ticket(s)
          </span>
        </div>

        {/* Tickets Table */}
        <div className="relative z-10 overflow-x-auto rounded-2xl border border-white/90 bg-white/80 shadow-inner">
          <table className="w-full text-left text-xs text-trust-blue">
            <thead className="bg-trust-blue/5 border-b border-white/80 font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Subject & Summary</th>
                <th className="py-3.5 px-4">Priority</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Submitted</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/80">
              {filteredTickets.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-trust-blue/60">
                    No tickets found matching your active filter criteria.
                  </td>
                </tr>
              ) : (
                filteredTickets.map((t) => (
                  <tr key={t.id} className="hover:bg-white transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-sm text-trust-blue">{t.staffName}</div>
                      <div className="text-[11px] text-trust-blue/60">ID: {t.staffId}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-trust-blue/10 text-trust-blue">
                        {t.type}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <div className="font-bold text-trust-blue truncate">{t.subject}</div>
                      <div className="text-[11px] text-trust-blue/70 truncate">{t.description}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          t.priority === 'High'
                            ? 'bg-red-100 text-red-800'
                            : t.priority === 'Medium'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {t.priority}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          t.status === 'Resolved' || t.status === 'Closed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : t.status === 'In Progress'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-trust-blue/60 text-[11px]">
                      {new Date(t.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleOpenResponse(t)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-trust-blue text-white text-xs font-semibold shadow hover:bg-trust-blue/90 transition-all"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        Manage
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Ticket Response & Resolution */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm"
            onClick={() => setSelectedTicket(null)}
          />

          <div className="relative w-full max-w-lg rounded-3xl border border-white/80 p-6 sm:p-8 shadow-2xl bg-white z-10 space-y-4">
            <GlassOverlay variant="light" withRefraction={true} />

            <div className="flex items-start justify-between border-b pb-3 relative z-10">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-trust-blue/10 text-trust-blue">
                  {selectedTicket.type} • Priority: {selectedTicket.priority}
                </span>
                <h3 className="text-xl font-display font-bold text-trust-blue mt-1">
                  {selectedTicket.subject}
                </h3>
                <p className="text-xs text-trust-blue/60">
                  Raised by <strong>{selectedTicket.staffName}</strong> on{' '}
                  {new Date(selectedTicket.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedTicket(null)}
                className="p-1 text-trust-blue/60 hover:text-trust-blue"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Employee's original query */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1 relative z-10">
              <span className="font-bold text-trust-blue block">Employee's Inquiry:</span>
              <p className="text-trust-blue/80 whitespace-pre-wrap leading-relaxed">
                {selectedTicket.description}
              </p>
            </div>

            {/* Response form */}
            <form onSubmit={handleSaveResponse} className="space-y-4 text-xs relative z-10">
              <div>
                <label className="block font-semibold text-trust-blue mb-1">
                  Update Resolution Status
                </label>
                <select
                  value={targetStatus}
                  onChange={(e) => setTargetStatus(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue font-semibold"
                >
                  <option value="Open">Open (Pending further info)</option>
                  <option value="In Progress">In Progress (Investigating with finance/IT)</option>
                  <option value="Resolved">Resolved (Resolution communicated)</option>
                  <option value="Closed">Closed (Matter concluded)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">
                  Official HR Response to Employee *
                </label>
                <textarea
                  required
                  rows={4}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Explain the resolution, statutory tax reconciliation, or next actions for the employee..."
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue leading-relaxed"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedTicket(null)}
                  className="px-4 py-2 rounded-xl border border-border-grey font-semibold text-trust-blue"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-trust-blue text-white font-semibold shadow hover:bg-trust-blue/90 flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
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

