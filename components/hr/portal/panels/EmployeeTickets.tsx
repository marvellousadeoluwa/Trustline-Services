'use client';

import React, { useState, useEffect } from 'react';
import {
  Ticket,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  X,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  EmployeeSession,
  HRTicket,
  HrExtendedStore,
} from '@/lib/hr-center';

interface EmployeeTicketsProps {
  session: EmployeeSession;
}

export default function EmployeeTickets({ session }: EmployeeTicketsProps) {
  const { employee, company } = session;

  const [tickets, setTickets] = useState<HRTicket[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form
  const [type, setType] = useState<HRTicket['type']>('Payroll Query');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<HRTicket['priority']>('Medium');

  const loadTickets = () => {
    const list = HrExtendedStore.getTickets(company.id).filter((t) => t.staffId === employee.id);
    setTickets(list);
  };

  useEffect(() => {
    loadTickets();
  }, [company.id, employee.id]);

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const newTicket: HRTicket = {
      id: `tkt_${Date.now()}`,
      companyId: company.id,
      staffId: employee.id,
      staffName: employee.name,
      type,
      subject: subject.trim(),
      description: description.trim(),
      status: 'Open',
      priority,
      createdAt: new Date().toISOString(),
    };

    HrExtendedStore.saveTicket(newTicket);
    loadTickets();
    setIsModalOpen(false);

    // Reset
    setSubject('');
    setDescription('');
    setPriority('Medium');
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <Ticket className="w-6 h-6 text-brand-gold" />
            HR Support Tickets & Inquiries
          </h2>
          <p className="text-xs text-trust-blue/70">
            Submit confidential inquiries regarding your compensation, tax filings, health benefits, or IT equipment.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold shadow hover:bg-trust-blue/90 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Raise Support Ticket
        </button>
      </div>

      {/* Tickets List */}
      <div className="space-y-4">
        {tickets.length === 0 ? (
          <div className="py-16 text-center text-trust-blue/60 bg-white/50 border border-white/80 rounded-3xl">
            <Ticket className="w-8 h-8 text-trust-blue/30 mx-auto mb-2" />
            No open or past support tickets. If you need assistance with payroll or benefits, raise a ticket above.
          </div>
        ) : (
          tickets.map((t) => (
            <div
              key={t.id}
              className="p-5 rounded-2xl bg-white/70 border border-white/90 shadow-sm space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-trust-blue/10 text-trust-blue">
                    {t.type}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      t.priority === 'High'
                        ? 'bg-red-100 text-red-800'
                        : t.priority === 'Medium'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {t.priority} Priority
                  </span>
                  <h3 className="font-bold text-sm text-trust-blue">{t.subject}</h3>
                </div>

                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold self-start sm:self-auto ${
                    t.status === 'Resolved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : t.status === 'In Progress'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {t.status}
                </span>
              </div>

              <p className="text-xs text-trust-blue/80 whitespace-pre-wrap leading-relaxed">
                {t.description}
              </p>

              {t.adminResponse && (
                <div className="p-3 rounded-xl bg-trust-blue/5 border border-trust-blue/10 space-y-1 text-xs">
                  <span className="font-bold text-trust-blue block">HR Team Response:</span>
                  <p className="text-trust-blue/80">{t.adminResponse}</p>
                </div>
              )}

              <div className="pt-2 border-t border-border-grey/50 text-[10px] text-trust-blue/50 flex justify-between">
                <span>Ticket ID: {t.id}</span>
                <span>Submitted {new Date(t.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal: New Ticket */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-md rounded-3xl border border-white/80 p-6 shadow-2xl bg-white z-10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-trust-blue">Submit Support Ticket</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-trust-blue/60 hover:text-trust-blue">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTicket} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-trust-blue mb-1">Issue Category *</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                >
                  <option value="Payroll Query">Payroll & Salary Query</option>
                  <option value="Leave Issue">Leave Approval / Balance Issue</option>
                  <option value="IT Support">IT & Work Equipment Support</option>
                  <option value="HR Issue">Workplace & People Operations Issue</option>
                  <option value="Policy Query">Company Policy Clarification</option>
                  <option value="Other">Other Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">Urgency Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                >
                  <option value="Low">Low (General guidance)</option>
                  <option value="Medium">Medium (Standard request)</option>
                  <option value="High">High (Immediate blocker)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">Subject Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Discrepancy in August PAYE tax deduction"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                />
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">Detailed Explanation *</label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Please describe the issue thoroughly with any relevant dates or figures..."
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                />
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
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

