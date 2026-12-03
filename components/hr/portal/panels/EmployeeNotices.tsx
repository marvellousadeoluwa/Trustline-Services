'use client';

import React, { useState } from 'react';
import {
  Bell,
  Pin,
  Calendar,
  Megaphone,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  EmployeeSession,
  HrExtendedStore,
  HRNotice,
} from '@/lib/hr-center';

interface EmployeeNoticesProps {
  session: EmployeeSession;
}

export default function EmployeeNotices({ session }: EmployeeNoticesProps) {
  const { company, employee } = session;
  const notices = HrExtendedStore.getNotices(company.id);

  // Filter notices relevant to employee's department or 'All'
  const visibleNotices = notices.filter(
    (n) => n.targetDepartment === 'All' || n.targetDepartment === employee.department
  );

  return (
    <div className="p-6 sm:p-8 space-y-6">
      <div>
        <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
          <Bell className="w-6 h-6 text-brand-gold" />
          Company Notice Board & Announcements
        </h2>
        <p className="text-xs text-trust-blue/70">
          Official corporate communications, policy updates, and executive bulletins.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleNotices.length === 0 ? (
          <div className="col-span-full py-16 text-center text-trust-blue/60 bg-white/50 border border-white/80 rounded-3xl">
            <Megaphone className="w-8 h-8 text-trust-blue/30 mx-auto mb-2" />
            No notices posted for your department.
          </div>
        ) : (
          visibleNotices.map((n) => (
            <div
              key={n.id}
              className={`p-5 rounded-2xl border transition-all ${
                n.isPinned
                  ? 'bg-amber-50/60 border-brand-gold/40 shadow-sm'
                  : 'bg-white/70 border-white/90 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                {n.isPinned && (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-brand-gold uppercase tracking-wider bg-brand-gold/10 px-2 py-0.5 rounded-md">
                    <Pin className="w-3 h-3" /> Pinned Memo
                  </span>
                )}
                <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-trust-blue/10 text-trust-blue">
                  {n.targetDepartment}
                </span>
              </div>

              <h3 className="font-bold text-base text-trust-blue">{n.title}</h3>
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
    </div>
  );
}

