'use client';

import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  Search,
  Filter,
  Trash2,
  Eye,
  Pencil,
  CheckCircle2,
  X,
  CreditCard,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  HrStore,
  CompanyTenant,
  StaffProfile,
  calculateNigerianPayroll,
} from '@/lib/hr-center';

interface StaffDirectoryPanelProps {
  company: CompanyTenant;
  staffList: StaffProfile[];
  onStaffChange: () => void;
}

const DEPARTMENTS = [
  'All',
  'People Operations',
  'Operations',
  'Finance',
  'Technology',
  'Sales & Marketing',
  'Executive / HR',
];

const TAX_STATES = [
  'Lagos (LIRS)',
  'Ogun (OGIRS)',
  'Abuja (FCT-IRS)',
  'Rivers (RIRS)',
  'Oyo (OYSIRS)',
  'Kano (KIRS)',
];

export default function StaffDirectoryPanel({
  company,
  staffList,
  onStaffChange,
}: StaffDirectoryPanelProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');

  // Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffProfile | null>(null);
  const [viewingStaff, setViewingStaff] = useState<StaffProfile | null>(null);

  // Add Staff Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('');
  const [department, setDepartment] = useState('People Operations');
  const [employmentType, setEmploymentType] = useState<'Full-time' | 'Part-time' | 'Contract' | 'Remote'>('Full-time');
  const [salary, setSalary] = useState<number>(350000);
  const [taxState, setTaxState] = useState('Lagos (LIRS)');
  const [pensionPin, setPensionPin] = useState('');
  const [nhfNumber, setNhfNumber] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);

  // Edit Staff Form State
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editRole, setEditRole] = useState('');
  const [editDepartment, setEditDepartment] = useState('People Operations');
  const [editEmploymentType, setEditEmploymentType] = useState<'Full-time' | 'Part-time' | 'Contract' | 'Remote'>('Full-time');
  const [editSalary, setEditSalary] = useState<number>(350000);
  const [editStatus, setEditStatus] = useState<'Active' | 'Onboarding' | 'Suspended' | 'Terminated'>('Active');
  const [editTaxState, setEditTaxState] = useState('Lagos (LIRS)');
  const [editPensionPin, setEditPensionPin] = useState('');
  const [editNhfNumber, setEditNhfNumber] = useState('');
  const [editStartDate, setEditStartDate] = useState('');

  // Open Edit Modal
  const openEditModal = (staff: StaffProfile) => {
    setEditingStaff(staff);
    setEditName(staff.name);
    setEditEmail(staff.email);
    setEditPhone(staff.phone || '');
    setEditRole(staff.role);
    setEditDepartment(staff.department);
    setEditEmploymentType(staff.employmentType);
    setEditSalary(staff.salary);
    setEditStatus(staff.status);
    setEditTaxState(staff.taxState);
    setEditPensionPin(staff.pensionPin || '');
    setEditNhfNumber(staff.nhfNumber || '');
    setEditStartDate(staff.startDate);
  };

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    const newStaff: StaffProfile = {
      id: `staff_${Date.now()}`,
      companyId: company.id,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      role: role.trim(),
      department,
      employmentType,
      salary: Number(salary) || 0,
      status: 'Active',
      taxState,
      pensionPin: pensionPin.trim() || undefined,
      nhfNumber: nhfNumber.trim() || undefined,
      startDate,
      createdAt: new Date().toISOString(),
    };

    HrStore.saveStaffProfile(newStaff);
    onStaffChange();
    setIsAddOpen(false);

    // Reset
    setName('');
    setEmail('');
    setPhone('');
    setRole('');
    setSalary(350000);
    setPensionPin('');
    setNhfNumber('');
  };

  const handleEditStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStaff) return;

    const updated: StaffProfile = {
      ...editingStaff,
      name: editName.trim(),
      email: editEmail.toLowerCase().trim(),
      phone: editPhone.trim(),
      role: editRole.trim(),
      department: editDepartment,
      employmentType: editEmploymentType,
      salary: Number(editSalary) || 0,
      status: editStatus,
      taxState: editTaxState,
      pensionPin: editPensionPin.trim() || undefined,
      nhfNumber: editNhfNumber.trim() || undefined,
      startDate: editStartDate,
    };

    HrStore.saveStaffProfile(updated);
    onStaffChange();
    setEditingStaff(null);
  };

  const handleDeleteStaff = (id: string, staffName: string) => {
    if (confirm(`Remove staff profile for ${staffName}?`)) {
      HrStore.deleteStaff(id);
      onStaffChange();
      if (viewingStaff?.id === id) setViewingStaff(null);
      if (editingStaff?.id === id) setEditingStaff(null);
    }
  };

  const filteredStaff = staffList.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDepartment === 'All' || s.department === selectedDepartment;
    return matchesSearch && matchesDept;
  });

  const formDeductions = calculateNigerianPayroll(Number(salary) || 0);
  const editDeductions = calculateNigerianPayroll(Number(editSalary) || 0);

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Top Banner / Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue">
            Staff Directory & Rosters
          </h2>
          <p className="text-xs text-trust-blue/70">
            {staffList.length} total team members • Manage employment contracts, statutory identifiers, and compensation.
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold shadow hover:bg-trust-blue/90 transition-all self-start sm:self-auto"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add Staff Profile</span>
        </button>
      </div>

      {/* Directory Table Card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-[0_12px_36px_rgba(0,51,102,0.06)] space-y-5 bg-white/60">
        <GlassOverlay variant="light" withRefraction={false} />

        {/* Search & Filter Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-trust-blue/40" />
              <input
                type="text"
                placeholder="Search by name, role, email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-xl border border-white/90 bg-white/80 text-xs text-trust-blue placeholder:text-trust-blue/40 focus:outline-none focus:ring-2 focus:ring-trust-blue w-56 sm:w-72 shadow-inner"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-trust-blue/60" />
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="px-3 py-2 rounded-xl border border-white/90 bg-white/80 text-xs font-medium text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue shadow-inner"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <span className="text-xs text-trust-blue/60 font-medium">
            Showing {filteredStaff.length} of {staffList.length} staff
          </span>
        </div>

        {/* Staff Table */}
        <div className="relative z-10 overflow-x-auto rounded-2xl border border-white/90 bg-white/70 shadow-inner">
          <table className="w-full text-left text-xs text-trust-blue">
            <thead className="bg-trust-blue/5 border-b border-white/80 text-trust-blue font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">Role & Dept</th>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4">Gross Salary</th>
                <th className="py-3.5 px-4">Est. Net Pay</th>
                <th className="py-3.5 px-4">Tax State</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/80">
              {filteredStaff.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-trust-blue/60">
                    No staff profiles match your search criteria.
                  </td>
                </tr>
              ) : (
                filteredStaff.map((staff) => {
                  const pay = calculateNigerianPayroll(staff.salary);
                  return (
                    <tr key={staff.id} className="hover:bg-white/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-sm text-trust-blue">
                          {staff.name}
                        </div>
                        <div className="text-trust-blue/60">{staff.email}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-trust-blue">{staff.role}</div>
                        <div className="text-[11px] text-trust-blue/60">{staff.department}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-trust-blue/10 text-trust-blue">
                          {staff.employmentType}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-trust-blue">
                        ₦{Number(staff.salary).toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-emerald-700">
                        ₦{pay.netPay.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-trust-blue/80">
                        {staff.taxState}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            staff.status === 'Active'
                              ? 'bg-emerald-100 text-emerald-800'
                              : staff.status === 'Onboarding'
                              ? 'bg-blue-100 text-blue-800'
                              : staff.status === 'Suspended'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {staff.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* View details */}
                          <button
                            onClick={() => setViewingStaff(staff)}
                            className="p-1.5 rounded-lg text-trust-blue/70 hover:text-trust-blue hover:bg-white/80 transition-colors"
                            title="View Full Profile & Deductions"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Edit staff */}
                          <button
                            onClick={() => openEditModal(staff)}
                            className="p-1.5 rounded-lg text-trust-blue/70 hover:text-trust-blue hover:bg-white/80 transition-colors"
                            title="Edit Profile"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>

                          {/* Delete staff */}
                          <button
                            onClick={() => handleDeleteStaff(staff.id, staff.name)}
                            className="p-1.5 rounded-lg text-red-600/70 hover:text-red-700 hover:bg-red-50 transition-colors"
                            title="Delete Staff"
                          >
                            <Trash2 className="w-4 h-4" />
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

      {/* ================= ADD STAFF MODAL ================= */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm"
            onClick={() => setIsAddOpen(false)}
          />

          <div className="relative w-full max-w-2xl my-8 rounded-3xl border border-white/80 p-6 sm:p-8 shadow-2xl overflow-hidden z-10 bg-white">
            <GlassOverlay variant="light" withRefraction={true} />

            <div className="flex items-center justify-between mb-6 relative z-10">
              <div>
                <h3 className="text-xl font-display font-bold text-trust-blue">
                  Create New Staff Profile
                </h3>
                <p className="text-xs text-trust-blue/70">
                  Provision employee profile with Nigerian tax, pension, and compensation setup.
                </p>
              </div>
              <button
                onClick={() => setIsAddOpen(false)}
                className="p-1.5 rounded-full text-trust-blue/60 hover:text-trust-blue hover:bg-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStaff} className="space-y-4 relative z-10 max-h-[75vh] overflow-y-auto pr-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Babatunde Olumide"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">Work Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="b.olumide@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">Job Title / Role *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lead Logistics Analyst"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+234 802 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  >
                    {DEPARTMENTS.filter((d) => d !== 'All').map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">Employment Type</label>
                  <select
                    value={employmentType}
                    onChange={(e) => setEmploymentType(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Remote">Remote</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">
                    Gross Monthly Salary (₦) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    step={1000}
                    value={salary}
                    onChange={(e) => setSalary(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs font-bold text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">State Tax Jurisdiction</label>
                  <select
                    value={taxState}
                    onChange={(e) => setTaxState(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  >
                    {TAX_STATES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Nigerian Statutory Payroll Preview Box */}
              <div className="p-4 rounded-2xl bg-sky/50 border border-border-grey space-y-2">
                <p className="text-xs font-bold text-trust-blue uppercase tracking-wide">
                  Nigerian Statutory Deductions Preview (PITA & PRA 2014)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2 rounded-lg bg-white/80">
                    <span className="text-[10px] text-trust-blue/70">8% Pension:</span>
                    <p className="font-bold text-trust-blue">₦{formDeductions.employeePension.toLocaleString()}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-white/80">
                    <span className="text-[10px] text-trust-blue/70">1.5% NHF:</span>
                    <p className="font-bold text-trust-blue">₦{formDeductions.nhf.toLocaleString()}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-white/80">
                    <span className="text-[10px] text-trust-blue/70">Monthly PAYE:</span>
                    <p className="font-bold text-trust-blue">₦{formDeductions.monthlyPaye.toLocaleString()}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200">
                    <span className="text-[10px] text-emerald-700 font-semibold">Net Pay:</span>
                    <p className="font-bold text-emerald-700">₦{formDeductions.netPay.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">RSA Pension PIN (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. PEN1008765432"
                    value={pensionPin}
                    onChange={(e) => setPensionPin(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">NHF Registration Number (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. NHF-7890123"
                    value={nhfNumber}
                    onChange={(e) => setNhfNumber(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-border-grey text-xs font-semibold text-trust-blue hover:bg-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue/90 shadow transition-colors"
                >
                  Save Staff Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= EDIT STAFF MODAL ================= */}
      {editingStaff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm"
            onClick={() => setEditingStaff(null)}
          />

          <div className="relative w-full max-w-2xl my-8 rounded-3xl border border-white/80 p-6 sm:p-8 shadow-2xl overflow-hidden z-10 bg-white">
            <GlassOverlay variant="light" withRefraction={true} />

            <div className="flex items-center justify-between mb-6 relative z-10">
              <div>
                <h3 className="text-xl font-display font-bold text-trust-blue">
                  Edit Staff Profile
                </h3>
                <p className="text-xs text-trust-blue/70">
                  Update role, compensation, statutory identifiers, and employment status.
                </p>
              </div>
              <button
                onClick={() => setEditingStaff(null)}
                className="p-1.5 rounded-full text-trust-blue/60 hover:text-trust-blue hover:bg-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditStaff} className="space-y-4 relative z-10 max-h-[75vh] overflow-y-auto pr-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">Work Email *</label>
                  <input
                    type="email"
                    required
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">Job Title / Role *</label>
                  <input
                    type="text"
                    required
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">Phone Number</label>
                  <input
                    type="tel"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">Employment Status</label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  >
                    <option value="Active">Active</option>
                    <option value="Onboarding">Onboarding</option>
                    <option value="Suspended">Suspended</option>
                    <option value="Terminated">Terminated</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">Department</label>
                  <select
                    value={editDepartment}
                    onChange={(e) => setEditDepartment(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  >
                    {DEPARTMENTS.filter((d) => d !== 'All').map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">Employment Type</label>
                  <select
                    value={editEmploymentType}
                    onChange={(e) => setEditEmploymentType(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Remote">Remote</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">
                    Gross Monthly Salary (₦) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    step={1000}
                    value={editSalary}
                    onChange={(e) => setEditSalary(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs font-bold text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">State Tax Jurisdiction</label>
                  <select
                    value={editTaxState}
                    onChange={(e) => setEditTaxState(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  >
                    {TAX_STATES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Nigerian Statutory Payroll Preview Box */}
              <div className="p-4 rounded-2xl bg-sky/50 border border-border-grey space-y-2">
                <p className="text-xs font-bold text-trust-blue uppercase tracking-wide">
                  Nigerian Statutory Deductions Preview (Updated)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2 rounded-lg bg-white/80">
                    <span className="text-[10px] text-trust-blue/70">8% Pension:</span>
                    <p className="font-bold text-trust-blue">₦{editDeductions.employeePension.toLocaleString()}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-white/80">
                    <span className="text-[10px] text-trust-blue/70">1.5% NHF:</span>
                    <p className="font-bold text-trust-blue">₦{editDeductions.nhf.toLocaleString()}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-white/80">
                    <span className="text-[10px] text-trust-blue/70">Monthly PAYE:</span>
                    <p className="font-bold text-trust-blue">₦{editDeductions.monthlyPaye.toLocaleString()}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200">
                    <span className="text-[10px] text-emerald-700 font-semibold">Net Pay:</span>
                    <p className="font-bold text-emerald-700">₦{editDeductions.netPay.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">RSA Pension PIN</label>
                  <input
                    type="text"
                    value={editPensionPin}
                    onChange={(e) => setEditPensionPin(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-trust-blue">NHF Registration Number</label>
                  <input
                    type="text"
                    value={editNhfNumber}
                    onChange={(e) => setEditNhfNumber(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingStaff(null)}
                  className="px-5 py-2.5 rounded-xl border border-border-grey text-xs font-semibold text-trust-blue hover:bg-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue/90 shadow transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= VIEW STAFF DETAILS MODAL ================= */}
      {viewingStaff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            className="fixed inset-0 bg-trust-blue/60 backdrop-blur-sm"
            onClick={() => setViewingStaff(null)}
          />

          <div className="relative w-full max-w-lg my-8 rounded-3xl border border-white/80 p-6 sm:p-8 shadow-2xl overflow-hidden z-10 bg-white">
            <GlassOverlay variant="light" withRefraction={true} />

            <div className="flex items-start justify-between mb-5 relative z-10">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-trust-blue/10 text-trust-blue">
                  {viewingStaff.department}
                </span>
                <h3 className="text-2xl font-display font-bold text-trust-blue mt-1">
                  {viewingStaff.name}
                </h3>
                <p className="text-xs text-trust-blue/70">{viewingStaff.role} • {viewingStaff.email}</p>
              </div>
              <button
                onClick={() => setViewingStaff(null)}
                className="p-1.5 rounded-full text-trust-blue/60 hover:text-trust-blue hover:bg-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 relative z-10 text-xs">
              <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-white/80 border border-border-grey">
                <div>
                  <span className="text-[11px] text-trust-blue/60">Phone:</span>
                  <p className="font-semibold text-trust-blue">{viewingStaff.phone || 'Not recorded'}</p>
                </div>
                <div>
                  <span className="text-[11px] text-trust-blue/60">Employment:</span>
                  <p className="font-semibold text-trust-blue">{viewingStaff.employmentType}</p>
                </div>
                <div>
                  <span className="text-[11px] text-trust-blue/60">Tax Jurisdiction:</span>
                  <p className="font-semibold text-trust-blue">{viewingStaff.taxState}</p>
                </div>
                <div>
                  <span className="text-[11px] text-trust-blue/60">Start Date:</span>
                  <p className="font-semibold text-trust-blue">{viewingStaff.startDate}</p>
                </div>
              </div>

              {/* Nigerian Statutory Payroll Breakdown */}
              {(() => {
                const breakdown = calculateNigerianPayroll(viewingStaff.salary);
                return (
                  <div className="p-4 rounded-2xl bg-trust-blue text-white space-y-3 shadow-md">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
                      Monthly Statutory Emoluments Breakdown
                    </p>
                    <div className="space-y-1.5">
                      <div className="flex justify-between">
                        <span className="text-white/80">Gross Monthly Emolument:</span>
                        <span className="font-bold">₦{viewingStaff.salary.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-white/70">
                        <span>Employee Pension (8%):</span>
                        <span>- ₦{breakdown.employeePension.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-white/70">
                        <span>Employer Pension (10%):</span>
                        <span className="text-brand-gold font-semibold">+ ₦{breakdown.employerPension.toLocaleString()} (Co. Paid)</span>
                      </div>
                      <div className="flex justify-between text-white/70">
                        <span>NHF Contribution (1.5%):</span>
                        <span>- ₦{breakdown.nhf.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-white/70">
                        <span>Monthly PAYE Tax:</span>
                        <span>- ₦{breakdown.monthlyPaye.toLocaleString()}</span>
                      </div>
                      <div className="border-t border-white/20 pt-2 flex justify-between font-bold text-sm text-brand-gold">
                        <span>Estimated Net Take-Home:</span>
                        <span>₦{breakdown.netPay.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                );
              })()}

              <div className="p-3 rounded-xl bg-white/80 border border-border-grey space-y-1">
                <span className="text-[10px] font-semibold text-trust-blue/70">Statutory Identifiers:</span>
                <p className="text-trust-blue">
                  <strong>RSA PIN:</strong> {viewingStaff.pensionPin || 'Pending submission'}
                </p>
                <p className="text-trust-blue">
                  <strong>NHF Number:</strong> {viewingStaff.nhfNumber || 'Pending submission'}
                </p>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  onClick={() => {
                    const toEdit = viewingStaff;
                    setViewingStaff(null);
                    openEditModal(toEdit);
                  }}
                  className="px-4 py-2 rounded-xl border border-trust-blue/30 text-trust-blue font-semibold text-xs hover:bg-trust-blue/5"
                >
                  Edit Profile
                </button>
                <button
                  onClick={() => setViewingStaff(null)}
                  className="px-5 py-2 rounded-xl bg-trust-blue text-white font-semibold text-xs hover:bg-trust-blue/90"
                >
                  Close Dossier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
