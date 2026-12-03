'use client';

import React, { useState, useEffect } from 'react';
import {
  Clock,
  CheckCircle2,
  Calendar,
  AlertCircle,
  MapPin,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  EmployeeSession,
  AttendanceRecord,
  HrExtendedStore,
} from '@/lib/hr-center';

interface EmployeeAttendanceProps {
  session: EmployeeSession;
}

export default function EmployeeAttendance({ session }: EmployeeAttendanceProps) {
  const { employee, company } = session;
  const todayStr = new Date().toISOString().split('T')[0];

  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const update = () => {
      setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadRecords = () => {
    const list = HrExtendedStore.getAttendance(company.id).filter((r) => r.staffId === employee.id);
    setRecords(list);
  };

  useEffect(() => {
    loadRecords();
  }, [company.id, employee.id]);

  const todayRecord = records.find((r) => r.date === todayStr);

  const handleClockIn = (type: 'Office' | 'Remote') => {
    const newRecord: AttendanceRecord = {
      id: todayRecord ? todayRecord.id : `att_${Date.now()}_${employee.id}`,
      companyId: company.id,
      staffId: employee.id,
      staffName: employee.name,
      date: todayStr,
      clockIn: new Date().toISOString(),
      status: type === 'Remote' ? 'Remote' : 'Present',
    };

    HrExtendedStore.saveAttendance(newRecord);
    loadRecords();
  };

  const handleClockOut = () => {
    if (!todayRecord) return;
    const updated: AttendanceRecord = {
      ...todayRecord,
      clockOut: new Date().toISOString(),
    };
    HrExtendedStore.saveAttendance(updated);
    loadRecords();
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
          <Clock className="w-6 h-6 text-brand-gold" />
          Attendance & Time Clocking
        </h2>
        <p className="text-xs text-trust-blue/70">
          Daily clock-in verification, punctuality tracking, and presence log.
        </p>
      </div>

      {/* Clock In / Out Banner Card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 p-8 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 text-center space-y-4">
        <GlassOverlay variant="light" withRefraction={true} />

        <div className="relative z-10 max-w-md mx-auto space-y-3">
          <span className="text-xs font-semibold text-trust-blue/60 uppercase tracking-widest block">
            {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>

          <h3 className="font-mono text-4xl sm:text-5xl font-bold text-trust-blue tracking-wider">
            {currentTime || '09:00:00 AM'}
          </h3>

          <div className="p-3 rounded-2xl bg-white/80 border border-white/90 inline-block text-xs font-semibold">
            Status Today:{' '}
            <strong className={`font-bold ${todayRecord?.status ? 'text-emerald-700' : 'text-amber-600'}`}>
              {todayRecord?.status ? `${todayRecord.status} (Clocked at ${new Date(todayRecord.clockIn!).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})` : 'Not Clocked In'}
            </strong>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {!todayRecord?.clockIn ? (
              <>
                <button
                  onClick={() => handleClockIn('Office')}
                  className="px-6 py-3 rounded-2xl bg-trust-blue text-white font-semibold text-xs shadow-md hover:bg-trust-blue/90 transition-all flex items-center gap-2"
                >
                  <MapPin className="w-4 h-4 text-brand-gold" />
                  Clock In (Office)
                </button>
                <button
                  onClick={() => handleClockIn('Remote')}
                  className="px-6 py-3 rounded-2xl border border-trust-blue/30 bg-white/80 text-trust-blue font-semibold text-xs shadow-sm hover:bg-white transition-all flex items-center gap-2"
                >
                  Clock In (Remote)
                </button>
              </>
            ) : !todayRecord.clockOut ? (
              <button
                onClick={handleClockOut}
                className="px-8 py-3 rounded-2xl bg-red-600 text-white font-semibold text-xs shadow-md hover:bg-red-700 transition-all"
              >
                Clock Out for the Day
              </button>
            ) : (
              <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>You clocked out today at {new Date(todayRecord.clockOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Attendance History */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] bg-white/70 space-y-4">
        <h3 className="font-bold text-sm text-trust-blue">Recent Time Card Records</h3>

        <div className="relative z-10 overflow-x-auto rounded-2xl border border-white/90 bg-white/80 shadow-inner">
          <table className="w-full text-left text-xs text-trust-blue">
            <thead className="bg-trust-blue/5 border-b border-white/80 font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Clock In</th>
                <th className="py-3.5 px-4">Clock Out</th>
                <th className="py-3.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/80">
              {records.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-trust-blue/60">
                    No attendance records logged yet.
                  </td>
                </tr>
              ) : (
                records.map((r) => (
                  <tr key={r.id} className="hover:bg-white transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-trust-blue">{r.date}</td>
                    <td className="py-3.5 px-4 text-trust-blue/80">
                      {r.clockIn ? new Date(r.clockIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}
                    </td>
                    <td className="py-3.5 px-4 text-trust-blue/80">
                      {r.clockOut ? new Date(r.clockOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'In progress'}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          r.status === 'Present'
                            ? 'bg-emerald-100 text-emerald-800'
                            : r.status === 'Remote'
                            ? 'bg-blue-100 text-blue-800'
                            : r.status === 'Late'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

