'use client';

import React, { useState, useEffect } from 'react';
import {
  ClipboardList,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Calendar,
  Users,
  Search,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  CompanyTenant,
  StaffProfile,
  AttendanceRecord,
  HrExtendedStore,
} from '@/lib/hr-center';

interface AttendancePanelProps {
  company: CompanyTenant;
  staffList: StaffProfile[];
}

export default function AttendancePanel({ company, staffList }: AttendancePanelProps) {
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [records, setRecords] = useState<AttendanceRecord[]>([]);

  const loadAttendance = () => {
    if (company?.id) {
      const data = HrExtendedStore.getAttendance(company.id, selectedDate);
      setRecords(data);
    }
  };

  useEffect(() => {
    loadAttendance();
  }, [company?.id, selectedDate]);

  const handleMarkStatus = (
    staff: StaffProfile,
    status: 'Present' | 'Absent' | 'Late' | 'Half-Day' | 'Remote'
  ) => {
    const existing = records.find((r) => r.staffId === staff.id && r.date === selectedDate);
    const updated: AttendanceRecord = {
      id: existing ? existing.id : `att_${Date.now()}_${staff.id}`,
      companyId: company.id,
      staffId: staff.id,
      staffName: staff.name,
      date: selectedDate,
      clockIn: status === 'Present' || status === 'Remote' || status === 'Late' ? new Date().toISOString() : undefined,
      status,
    };

    HrExtendedStore.saveAttendance(updated);
    loadAttendance();
  };

  const getRecordForStaff = (staffId: string) => {
    return records.find((r) => r.staffId === staffId && r.date === selectedDate);
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <ClipboardList className="w-6 h-6 text-brand-gold" />
            Workforce Attendance & Time Tracking
          </h2>
          <p className="text-xs text-trust-blue/70">
            Monitor daily physical and remote presence, punctuality, and clock-in audit trails.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white/80 border border-white/90 rounded-xl px-3 py-1.5 shadow-sm">
          <Calendar className="w-4 h-4 text-trust-blue/60" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-transparent text-xs font-semibold text-trust-blue focus:outline-none"
          />
        </div>
      </div>

      {/* Attendance Roster Table */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/60 space-y-4">
        <GlassOverlay variant="light" withRefraction={false} />

        <div className="relative z-10 overflow-x-auto rounded-2xl border border-white/90 bg-white/80 shadow-inner">
          <table className="w-full text-left text-xs text-trust-blue">
            <thead className="bg-trust-blue/5 border-b border-white/80 font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Clock-in Time</th>
                <th className="py-3 px-4">Today's Status</th>
                <th className="py-3 px-4 text-right">Quick Mark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/80">
              {staffList.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-trust-blue/60">
                    No staff profiles registered yet.
                  </td>
                </tr>
              ) : (
                staffList.map((staff) => {
                  const rec = getRecordForStaff(staff.id);
                  const status = rec?.status || 'Unrecorded';
                  return (
                    <tr key={staff.id} className="hover:bg-white transition-colors">
                      <td className="py-3 px-4 font-semibold text-trust-blue">{staff.name}</td>
                      <td className="py-3 px-4 text-trust-blue/70">{staff.department}</td>
                      <td className="py-3 px-4 text-trust-blue/80">
                        {rec?.clockIn ? new Date(rec.clockIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            status === 'Present'
                              ? 'bg-emerald-100 text-emerald-800'
                              : status === 'Remote'
                              ? 'bg-blue-100 text-blue-800'
                              : status === 'Late'
                              ? 'bg-amber-100 text-amber-800'
                              : status === 'Absent'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleMarkStatus(staff, 'Present')}
                            className="px-2 py-1 rounded-md text-[10px] font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                          >
                            Present
                          </button>
                          <button
                            onClick={() => handleMarkStatus(staff, 'Remote')}
                            className="px-2 py-1 rounded-md text-[10px] font-semibold bg-blue-50 text-blue-700 hover:bg-blue-100"
                          >
                            Remote
                          </button>
                          <button
                            onClick={() => handleMarkStatus(staff, 'Late')}
                            className="px-2 py-1 rounded-md text-[10px] font-semibold bg-amber-50 text-amber-700 hover:bg-amber-100"
                          >
                            Late
                          </button>
                          <button
                            onClick={() => handleMarkStatus(staff, 'Absent')}
                            className="px-2 py-1 rounded-md text-[10px] font-semibold bg-red-50 text-red-700 hover:bg-red-100"
                          >
                            Absent
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
