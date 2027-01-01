'use client';

import React from 'react';
import Link from 'next/link';
import {
  Bell,
  Clock,
  Globe,
  LogOut,
  ShieldCheck,
  User,
} from 'lucide-react';
import { EmployeeSession, HrStore } from '@/lib/hr-center';

interface EmployeeTopHeaderProps {
  session: EmployeeSession;
  onLogout: () => void;
  onNavigateNotice?: () => void;
}

export default function EmployeeTopHeader({
  session,
  onLogout,
  onNavigateNotice,
}: EmployeeTopHeaderProps) {
  const { employee, company } = session;
  const adminSession = typeof window !== 'undefined' ? HrStore.getSession() : null;
  const canSwitchToAdmin =
    company?.subdomain === 'apex' ||
    (adminSession?.user?.role === 'admin' && adminSession?.company?.id === company?.id);

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-white/60 shadow-sm">
      <div className="px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Tenant Identity */}
          <div className="flex items-center gap-3 pl-10 md:pl-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-trust-blue to-brand-gold flex items-center justify-center text-white font-display font-bold shadow-md text-sm">
              {company?.name?.charAt(0) || 'T'}
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-2">
                <h1 className="text-base font-display font-bold text-trust-blue leading-tight">
                  {company?.name}
                </h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Staff Self-Service
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-trust-blue/70">
                <Globe className="w-3 h-3 text-brand-gold" />
                <span className="font-medium text-trust-blue/80 text-[11px]">
                  https://{company?.subdomain}.trustlineprofessional.com
                </span>
              </div>
            </div>
          </div>

          {/* Quick Header Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateNotice}
              className="p-2 rounded-xl border border-border-grey text-trust-blue/70 hover:text-trust-blue hover:bg-white transition-colors relative"
              title="Notices"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-brand-gold" />
            </button>

            {canSwitchToAdmin && (
              <Link
                href={`/hr?company=${company?.subdomain || 'apex'}`}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-brand-gold/40 text-brand-gold hover:bg-brand-gold/10 transition-colors hidden sm:inline-flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin Portal</span>
              </Link>
            )}

            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 transition-colors border border-red-200"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

