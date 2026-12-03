'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  DollarSign,
  CalendarClock,
  ClipboardList,
  Ticket,
  Wallet,
  DoorOpen,
  Bell,
  ScrollText,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  X,
  User,
  ExternalLink,
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

export type AdminPanel =
  | 'dashboard'
  | 'staff'
  | 'payroll'
  | 'leave'
  | 'attendance'
  | 'tickets'
  | 'wallet'
  | 'offboarding'
  | 'notices'
  | 'policies'
  | 'settings';

interface HrSidebarProps {
  activePanel: AdminPanel;
  onNavigate: (panel: AdminPanel) => void;
  companyName: string;
  companySubdomain: string;
  adminName: string;
  onLogout: () => void;
}

// ─── Nav items definition ─────────────────────────────────────────────────────

interface NavItem {
  panel: AdminPanel;
  label: string;
  Icon: React.FC<{ className?: string }>;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { panel: 'dashboard',   label: 'Dashboard',             Icon: LayoutDashboard },
  { panel: 'staff',       label: 'Staff Directory',       Icon: Users           },
  { panel: 'payroll',     label: 'Payroll Processing',    Icon: DollarSign      },
  { panel: 'leave',       label: 'Leave Management',      Icon: CalendarClock   },
  { panel: 'attendance',  label: 'Attendance Roster',     Icon: ClipboardList   },
  { panel: 'tickets',     label: 'Support Tickets',       Icon: Ticket          },
  { panel: 'wallet',      label: 'Wallet & Claims',       Icon: Wallet          },
  { panel: 'offboarding', label: 'Exits & Offboarding',   Icon: DoorOpen        },
  { panel: 'notices',     label: 'Notice Board',          Icon: Bell            },
  { panel: 'policies',    label: 'Corporate Policies',    Icon: ScrollText      },
  { panel: 'settings',    label: 'Company Settings',      Icon: Settings        },
];

// ─── Sidebar ─────────────────────────────────────────────────────────────────

export default function HrSidebar({
  activePanel,
  onNavigate,
  companyName,
  companySubdomain,
  adminName,
  onLogout,
}: HrSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile overlay on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNav = (panel: AdminPanel) => {
    onNavigate(panel);
    setMobileOpen(false);
  };

  // ── Shared nav list ────────────────────────────────────────────────────────
  const NavList = ({ isCollapsed }: { isCollapsed: boolean }) => (
    <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10">
      {NAV_ITEMS.map(({ panel, label, Icon, badge }) => {
        const isActive = activePanel === panel;
        return (
          <div key={panel} className="relative group">
            <button
              onClick={() => handleNav(panel)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 text-left ${
                isActive
                  ? 'bg-trust-blue text-white shadow-md font-bold'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              } ${isCollapsed ? 'justify-center px-0' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon
                className={`flex-shrink-0 w-4 h-4 transition-colors ${
                  isActive ? 'text-brand-gold' : 'text-white/70 group-hover:text-white'
                }`}
              />
              {!isCollapsed && <span className="truncate flex-1">{label}</span>}
              {!isCollapsed && badge && (
                <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-brand-gold text-trust-blue">
                  {badge}
                </span>
              )}
            </button>

            {/* Tooltip when collapsed */}
            {isCollapsed && (
              <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                <div className="bg-[#001F3F] border border-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap">
                  {label}
                  <span className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-[#001F3F]" />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );

  // ── Brand header ───────────────────────────────────────────────────────────
  const BrandHeader = ({ isCollapsed }: { isCollapsed: boolean }) => (
    <div
      className={`flex items-center gap-3 px-4 py-5 border-b border-white/10 ${
        isCollapsed ? 'justify-center px-2' : ''
      }`}
    >
      <div className="w-9 h-9 flex-shrink-0 rounded-xl bg-gradient-to-br from-trust-blue to-brand-gold flex items-center justify-center text-white font-display font-bold text-base shadow-lg">
        {companyName.charAt(0).toUpperCase()}
      </div>

      {!isCollapsed && (
        <div className="min-w-0">
          <p className="text-white font-display font-bold text-sm leading-tight truncate">{companyName}</p>
          <p className="text-brand-gold text-[11px] font-semibold truncate">
            {companySubdomain}.trustlineprofessional.com
          </p>
          <span className="inline-block mt-0.5 px-2 py-0.2 rounded text-[9px] font-bold bg-white/10 text-brand-gold border border-brand-gold/30">
            HR Admin Console
          </span>
        </div>
      )}
    </div>
  );

  // ── Bottom Section & Cross-Portal Switcher ────────────────────────────────
  const LogoutSection = ({ isCollapsed }: { isCollapsed: boolean }) => (
    <div className="px-3 py-3 border-t border-white/10 space-y-2">
      {/* Switch to Employee Self-Service */}
      {!isCollapsed ? (
        <Link
          href={`/hr/portal?company=${companySubdomain}`}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[11px] font-semibold text-brand-gold hover:bg-white/5 transition-colors border border-brand-gold/30 bg-brand-gold/5"
        >
          <User className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate flex-1">Employee View</span>
          <ExternalLink className="w-3 h-3 text-brand-gold/60" />
        </Link>
      ) : (
        <div className="relative group">
          <Link
            href={`/hr/portal?company=${companySubdomain}`}
            className="w-full flex items-center justify-center p-2 rounded-xl text-brand-gold hover:bg-white/10 transition-colors"
          >
            <User className="w-4 h-4" />
          </Link>
          <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
            <div className="bg-[#001F3F] border border-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap">
              Switch to Employee Portal
            </div>
          </div>
        </div>
      )}

      {/* Admin Name & Sign Out */}
      <div className="relative group">
        <button
          onClick={onLogout}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-red-300 hover:bg-red-500/20 hover:text-red-200 transition-all duration-150 ${
            isCollapsed ? 'justify-center' : ''
          }`}
          aria-label="Sign Out"
        >
          <LogOut className="flex-shrink-0 w-4 h-4" />
          {!isCollapsed && <span>Sign Out ({adminName.split(' ')[0]})</span>}
        </button>

        {isCollapsed && (
          <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
            <div className="bg-[#001F3F] border border-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap">
              Sign Out
              <span className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-[#001F3F]" />
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* ── MOBILE HAMBURGER ─────────────────────────────────────────────── */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-3 left-3 z-50 p-2 rounded-xl bg-trust-blue text-white shadow-lg border border-white/20"
        aria-label="Open navigation"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* ── MOBILE OVERLAY BACKDROP ──────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-trust-blue/70 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── MOBILE SLIDE-IN SIDEBAR ──────────────────────────────────────── */}
      <aside
        className={`md:hidden fixed inset-y-0 left-0 z-50 w-64 flex flex-col bg-[#001F3F] shadow-2xl transition-transform duration-300 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between px-4 pt-4 pb-0">
          <span className="text-white/40 text-[10px] uppercase tracking-widest font-semibold font-display">
            HR Admin Navigation
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <BrandHeader isCollapsed={false} />
        <NavList isCollapsed={false} />
        <LogoutSection isCollapsed={false} />
      </aside>

      {/* ── DESKTOP SIDEBAR ──────────────────────────────────────────────── */}
      <aside
        style={{ width: collapsed ? 64 : 240 }}
        className="hidden md:flex flex-col flex-shrink-0 bg-[#001F3F] min-h-screen transition-all duration-200 ease-in-out relative shadow-xl sticky top-0 h-screen"
        aria-label="Desktop navigation"
      >
        {/* Collapse / Expand toggle */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="absolute -right-3 top-6 z-10 w-6 h-6 rounded-full bg-brand-gold text-trust-blue flex items-center justify-center shadow-md hover:scale-110 transition-transform font-bold"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <ChevronRight className="w-3.5 h-3.5" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5" />
          )}
        </button>

        <BrandHeader isCollapsed={collapsed} />
        <NavList isCollapsed={collapsed} />
        <LogoutSection isCollapsed={collapsed} />
      </aside>
    </>
  );
}
