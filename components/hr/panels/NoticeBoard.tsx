'use client';

import React, { useState, useEffect } from 'react';
import {
  Bell,
  Pin,
  Plus,
  Trash2,
  Calendar,
  X,
  Megaphone,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  CompanyTenant,
  HrAuthSession,
  HRNotice,
  HrExtendedStore,
} from '@/lib/hr-center';

interface NoticeBoardPanelProps {
  company: CompanyTenant;
  session: HrAuthSession;
}

export default function NoticeBoardPanel({ company, session }: NoticeBoardPanelProps) {
  const [notices, setNotices] = useState<HRNotice[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [targetDepartment, setTargetDepartment] = useState('All');
  const [isPinned, setIsPinned] = useState(false);

  const loadNotices = () => {
    if (company?.id) {
      setNotices(HrExtendedStore.getNotices(company.id));
    }
  };

  useEffect(() => {
    loadNotices();
  }, [company?.id]);

  const handleCreateNotice = (e: React.FormEvent) => {
    e.preventDefault();
    const newNotice: HRNotice = {
      id: `notice_${Date.now()}`,
      companyId: company.id,
      title: title.trim(),
      content: content.trim(),
      targetDepartment,
      isPinned,
      createdBy: session.user.name,
      createdAt: new Date().toISOString(),
    };

    HrExtendedStore.saveNotice(newNotice);
    loadNotices();
    setIsModalOpen(false);

    // Reset
    setTitle('');
    setContent('');
    setTargetDepartment('All');
    setIsPinned(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this announcement?')) {
      HrExtendedStore.deleteNotice(id);
      loadNotices();
    }
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <Bell className="w-6 h-6 text-brand-gold" />
            Company Notice Board & Bulletins
          </h2>
          <p className="text-xs text-trust-blue/70">
            Publish official company memos, public holidays, work guidelines, and organizational broadcasts.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold shadow hover:bg-trust-blue/90 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Broadcast Notice
        </button>
      </div>

      {/* Notices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {notices.length === 0 ? (
          <div className="col-span-full py-16 text-center text-trust-blue/60 bg-white/50 border border-white/80 rounded-3xl">
            <Megaphone className="w-8 h-8 text-trust-blue/30 mx-auto mb-2" />
            No notices posted yet. Broadcast a company announcement above.
          </div>
        ) : (
          notices.map((n) => (
            <div
              key={n.id}
              className={`relative overflow-hidden rounded-2xl border p-5 shadow-sm transition-all ${
                n.isPinned
                  ? 'bg-amber-50/60 border-brand-gold/40'
                  : 'bg-white/70 border-white/90'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {n.isPinned && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-brand-gold uppercase tracking-wider bg-brand-gold/10 px-2 py-0.5 rounded-md">
                        <Pin className="w-3 h-3" /> Pinned
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-trust-blue/10 text-trust-blue">
                      {n.targetDepartment}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-trust-blue">{n.title}</h3>
                </div>

                <button
                  onClick={() => handleDelete(n.id)}
                  className="p-1 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                  title="Delete notice"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-trust-blue/80 whitespace-pre-wrap mt-3 leading-relaxed">
                {n.content}
              </p>

              <div className="mt-4 pt-3 border-t border-border-grey/50 flex items-center justify-between text-[11px] text-trust-blue/60">
                <span>By {n.createdBy}</span>
                <span>{new Date(n.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal: New Notice */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-lg rounded-3xl border border-white/80 p-6 shadow-2xl bg-white z-10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-trust-blue">Post Company Notice</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-trust-blue/60 hover:text-trust-blue">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateNotice} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-trust-blue mb-1">Notice Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Public Holiday Notice: Democracy Day Schedule"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Target Department</label>
                  <select
                    value={targetDepartment}
                    onChange={(e) => setTargetDepartment(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border-grey text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  >
                    <option value="All">All Departments</option>
                    <option value="People Operations">People Operations</option>
                    <option value="Operations">Operations</option>
                    <option value="Finance">Finance</option>
                    <option value="Technology">Technology</option>
                    <option value="Sales & Marketing">Sales & Marketing</option>
                  </select>
                </div>

                <div className="flex items-center pt-5">
                  <label className="flex items-center gap-2 cursor-pointer font-semibold text-trust-blue">
                    <input
                      type="checkbox"
                      checked={isPinned}
                      onChange={(e) => setIsPinned(e.target.checked)}
                      className="rounded text-trust-blue focus:ring-trust-blue"
                    />
                    Pin Notice to Top
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">Notice Content *</label>
                <textarea
                  required
                  rows={5}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Type the full body of the memorandum or announcement here..."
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
                  Publish Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
