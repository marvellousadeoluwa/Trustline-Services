'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  User,
  Users,
  Bell,
  MessageSquare,
  LogOut,
  Calendar,
  Clock,
  DollarSign,
  Wallet,
  Ticket,
  ScrollText,
  FileSignature,
  DoorOpen,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';
import { EmployeeSession, HrStore } from '@/lib/hr-center';

export type EmployeePanel =
  | 'dashboard'
  | 'profile'
  | 'team'
  | 'notice-board'
  | 'instant-messaging'
  | 'leaves'
  | 'attendance'
  | 'salary-history'
  | 'wallet'
  | 'tickets'
  | 'policies'
  | 'agreements'
  | 'company-exit';

interface EmployeeSidebarProps {
  activePanel: EmployeePanel;
  onNavigate: (panel: EmployeePanel) => void;
  session: EmployeeSession;
  onLogout: () => void;
}

interface NavItem {
  key: EmployeePanel;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'profile', label: 'Profile', icon: User },
  { key: 'team', label: 'Team', icon: Users },
  { key: 'notice-board', label: 'Notice Board', icon: Bell },
  { key: 'instant-messaging', label: 'Instant Messaging', icon: MessageSquare },
  { key: 'leaves', label: 'Leaves', icon: Calendar },
  { key: 'attendance', label: 'Attendance', icon: Clock },
  { key: 'salary-history', label: 'Salary History', icon: DollarSign },
  { key: 'wallet', label: 'Wallet', icon: Wallet },
  { key: 'tickets', label: 'Tickets', icon: Ticket },
  { key: 'policies', label: 'Policies', icon: ScrollText },
  { key: 'agreements', label: 'Agreements', icon: FileSignature },
  { key: 'company-exit', label: 'Company Exit', icon: DoorOpen },
];

export default function EmployeeSidebar({
  activePanel,
  onNavigate,
  session,
  onLogout,
}: EmployeeSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { employee, company } = session;
  const adminSession = typeof window !== 'undefined' ? HrStore.getSession() : null;
  const canSwitchToAdmin =
    company?.subdomain === 'apex' ||
    (adminSession?.user?.role === 'admin' && adminSession?.company?.id === company?.id);

  const handleSelect = (key: EmployeePanel) => {
    onNavigate(key);
    setMobileOpen(false);
  };

  const sidebarContent = (isMobile = false) => {
    const isIconOnly = collapsed && !isMobile;

    return (
      <div className="flex flex-col h-full bg-[#001F3F] text-white select-none">
        {/* Brand Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-trust-blue to-brand-gold flex items-center justify-center font-bold text-white text-base shadow shrink-0">
              {company?.name?.charAt(0) || 'T'}
            </div>
            {(!isIconOnly || isMobile) && (
              <div className="overflow-hidden">
                <h2 className="font-display font-bold text-sm tracking-wide text-white truncate">
                  {company?.name || 'Trustline HR'}
                </h2>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-semibold text-emerald-400">
                    Employee Portal
                  </span>
                </div>
              </div>
            )}
          </div>

          {!isMobile && (
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          )}

          {isMobile && (
            <button
              onClick={() => setMobileOpen(false)}
              className="p-1.5 text-white/60 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* User Card */}
        {(!isIconOnly || isMobile) && (
          <div className="mx-3 my-3 p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-trust-blue border border-white/20 flex items-center justify-center font-bold text-brand-gold text-sm shrink-0">
              {employee.name.charAt(0)}
            </div>
            <div className="overflow-hidden text-left">
              <p className="text-xs font-bold text-white truncate">{employee.name}</p>
              <p className="text-[11px] text-white/60 truncate">{employee.role}</p>
            </div>
          </div>
        )}

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-1 scrollbar-thin scrollbar-thumb-white/10">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePanel === item.key;

            return (
              <button
                key={item.key}
                onClick={() => handleSelect(item.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group relative ${
                  isActive
                    ? 'bg-trust-blue text-white shadow-md font-bold'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
                title={isIconOnly ? item.label : undefined}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    isActive ? 'text-brand-gold' : 'text-white/70 group-hover:text-white'
                  }`}
                />
                {(!isIconOnly || isMobile) && (
                  <span className="truncate flex-1 text-left">{item.label}</span>
                )}
                {item.badge && (!isIconOnly || isMobile) && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-brand-gold text-trust-blue font-bold">
                    {item.badge}
                  </span>
                )}

                {/* Collapsed Tooltip */}
                {isIconOnly && (
                  <div className="absolute left-full ml-2 px-2.5 py-1 rounded-md bg-[#001F3F] text-white text-xs font-medium shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity z-50 whitespace-nowrap border border-white/10">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sign Out Footer */}
        <div className="p-3 border-t border-white/10 space-y-2">
          {canSwitchToAdmin && (!isIconOnly || isMobile) && (
            <Link
              href={`/hr?company=${company?.subdomain || 'apex'}`}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[11px] font-semibold text-brand-gold/90 hover:bg-white/5 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Switch to HR Admin</span>
            </Link>
          )}

          <button
            onClick={onLogout}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-red-300 hover:bg-red-500/20 hover:text-red-200 transition-colors ${
              isIconOnly ? 'justify-center' : ''
            }`}
            title={isIconOnly ? 'Sign Out' : undefined}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {(!isIconOnly || isMobile) && <span>Sign Out</span>}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:block transition-all duration-300 shrink-0 sticky top-0 h-screen ${
          collapsed ? 'w-16' : 'w-60'
        }`}
      >
        {sidebarContent(false)}
      </aside>

      {/* Mobile Hamburger Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-3 left-3 z-40 p-2 rounded-xl bg-trust-blue text-white shadow-lg border border-white/20"
        aria-label="Open navigation menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-trust-blue/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10 animate-slideRight">
            {sidebarContent(true)}
          </div>
        </div>
      )}
    </>
  );
}

