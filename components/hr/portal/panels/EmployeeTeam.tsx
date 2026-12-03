'use client';

import React, { useState } from 'react';
import {
  Users,
  Search,
  Mail,
  Phone,
  Briefcase,
  Building,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  EmployeeSession,
  HrStore,
  StaffProfile,
} from '@/lib/hr-center';

interface EmployeeTeamProps {
  session: EmployeeSession;
}

export default function EmployeeTeam({ session }: EmployeeTeamProps) {
  const { employee, company } = session;
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');

  const allStaff = HrStore.getStaff(company.id);

  const departments = ['All', ...Array.from(new Set(allStaff.map((s) => s.department)))];

  const filteredTeam = allStaff.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = deptFilter === 'All' || s.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <Users className="w-6 h-6 text-brand-gold" />
            Company Roster & Team Directory
          </h2>
          <p className="text-xs text-trust-blue/70">
            Connect with colleagues across {company.name}'s departments.
          </p>
        </div>

        {/* Search & Dept */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-trust-blue/40" />
            <input
              type="text"
              placeholder="Search colleagues..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl border border-white/90 bg-white/80 text-xs text-trust-blue placeholder:text-trust-blue/40 focus:outline-none focus:ring-2 focus:ring-trust-blue w-48 sm:w-60 shadow-inner"
            />
          </div>

          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-white/90 bg-white/80 text-xs font-medium text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue shadow-inner"
          >
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Team Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTeam.map((member) => {
          const isYou = member.id === employee.id;
          return (
            <div
              key={member.id}
              className={`p-5 rounded-2xl border transition-all ${
                isYou
                  ? 'bg-amber-50/70 border-brand-gold/50 shadow-sm'
                  : 'bg-white/70 border-white/90 shadow-sm hover:shadow-md'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-trust-blue to-brand-gold flex items-center justify-center font-bold text-white text-lg shadow shrink-0">
                  {member.name.charAt(0)}
                </div>
                <div className="overflow-hidden">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-sm text-trust-blue truncate">{member.name}</h3>
                    {isYou && (
                      <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-brand-gold text-trust-blue">
                        You
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-trust-blue/70 truncate">{member.role}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-trust-blue/10 text-trust-blue">
                    {member.department}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border-grey/50 space-y-1.5 text-xs text-trust-blue/80">
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-3.5 h-3.5 text-trust-blue/50 shrink-0" />
                  <span className="truncate">{member.email}</span>
                </div>
                {member.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-trust-blue/50 shrink-0" />
                    <span>{member.phone}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

