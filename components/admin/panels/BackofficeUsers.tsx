'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Users,
  Search,
  Plus,
  Edit3,
  Trash2,
  X,
  CheckCircle2,
  Building2,
  ExternalLink,
  UserPlus,
} from 'lucide-react';
import {
  CompanyTenant,
  StaffProfile,
  HrStore,
  calculateNigerianPayroll,
} from '@/lib/hr-center';

interface BackofficeUsersProps {
  companies: CompanyTenant[];
  staffList: StaffProfile[];
  onRefresh: () => void;
}

function formatNGN(val: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(val);
}

export default function BackofficeUsers({
  companies,
  staffList,
  onRefresh,
}: BackofficeUsersProps) {
  const [search, setSearch] = useState('');
  const [companyFilter, setCompanyFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Create / Edit Modal State
  const [editingUser, setEditingUser] = useState<StaffProfile | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formCompanyId, setFormCompanyId] = useState(companies[0]?.id || '');
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formRole, setFormRole] = useState('Staff');
  const [formDepartment, setFormDepartment] = useState('Operations');
  const [formType, setFormType] = useState<StaffProfile['employmentType']>('Full-time');
  const [formSalary, setFormSalary] = useState<number>(350000);
  const [formStatus, setFormStatus] = useState<StaffProfile['status']>('Active');
  const [formTaxState, setFormTaxState] = useState('Lagos (LIRS)');

  const getCompanyName = (companyId: string) =>
    companies.find((c) => c.id === companyId)?.name || 'Unknown Tenant';

  const getCompanySubdomain = (companyId: string) =>
    companies.find((c) => c.id === companyId)?.subdomain || 'apex';

  const openAddModal = () => {
    setEditingUser(null);
    setFormCompanyId(companies[0]?.id || '');
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormRole('Operations Specialist');
    setFormDepartment('Operations');
    setFormType('Full-time');
    setFormSalary(350000);
    setFormStatus('Active');
    setFormTaxState('Lagos (LIRS)');
    setIsModalOpen(true);
  };

  const openEditModal = (user: StaffProfile) => {
    setEditingUser(user);
    setFormCompanyId(user.companyId);
    setFormName(user.name);
    setFormEmail(user.email);
    setFormPhone(user.phone || '');
    setFormRole(user.role);
    setFormDepartment(user.department);
    setFormType(user.employmentType);
    setFormSalary(Number(user.salary) || 0);
    setFormStatus(user.status);
    setFormTaxState(user.taxState || 'Lagos (LIRS)');
    setIsModalOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim()) return;

    const payload: StaffProfile = {
      id: editingUser?.id || `staff_${Date.now()}`,
      companyId: formCompanyId || companies[0]?.id || '',
      name: formName.trim(),
      email: formEmail.trim().toLowerCase(),
      phone: formPhone.trim(),
      role: formRole.trim(),
      department: formDepartment.trim(),
      employmentType: formType,
      salary: Number(formSalary) || 0,
      status: formStatus,
      taxState: formTaxState,
      pensionPin: editingUser?.pensionPin,
      nhfNumber: editingUser?.nhfNumber,
      startDate: editingUser?.startDate || new Date().toISOString().split('T')[0],
      createdAt: editingUser?.createdAt || new Date().toISOString(),
    };

    HrStore.saveStaffProfile(payload);
    onRefresh();
    setIsModalOpen(false);
  };

  const handleQuickStatusToggle = (user: StaffProfile) => {
    const nextStatus: StaffProfile['status'] =
      user.status === 'Suspended' ? 'Active' : 'Suspended';
    HrStore.saveStaffProfile({ ...user, status: nextStatus });
    onRefresh();
  };

  const handleDeleteUser = (user: StaffProfile) => {
    if (!confirm(`Remove ${user.name} (${user.email}) from platform directory?`)) return;
    HrStore.deleteStaff(user.id);
    onRefresh();
  };

  const filtered = staffList.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.role.toLowerCase().includes(search.toLowerCase()) ||
      s.department.toLowerCase().includes(search.toLowerCase());
    const matchesCompany = companyFilter === 'All' || s.companyId === companyFilter;
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    return matchesSearch && matchesCompany && matchesStatus;
  });

  const previewPay = calculateNigerianPayroll(Number(formSalary) || 0);

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <Users className="w-6 h-6 text-brand-gold" />
            Platform Users &amp; Staff Directory
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Cross-tenant user administration. Provision staff, update permissions/salaries, or suspend access across all companies.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue/90 shadow-sm transition-all self-start sm:self-auto"
        >
          <UserPlus className="w-4 h-4 text-brand-gold" />
          Add User / Staff
        </button>
      </div>

      {/* Filters Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by name, email, role, department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue/20"
          />
        </div>

        <div className="md:col-span-4">
          <select
            value={companyFilter}
            onChange={(e) => setCompanyFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium text-trust-blue bg-white focus:outline-none"
          >
            <option value="All">All Companies ({companies.length})</option>
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium text-trust-blue bg-white focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Onboarding">Onboarding</option>
            <option value="Suspended">Suspended</option>
            <option value="Terminated">Terminated</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3 font-semibold">User / Staff</th>
                <th className="px-4 py-3 font-semibold">Company Tenant</th>
                <th className="px-4 py-3 font-semibold">Role &amp; Dept</th>
                <th className="px-4 py-3 font-semibold">Gross Pay</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-trust-blue">{user.name}</p>
                    <p className="text-[11px] text-slate-500">{user.email}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <span className="font-medium text-slate-700">
                        {getCompanyName(user.companyId)}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-semibold text-slate-800">{user.role}</p>
                    <p className="text-[11px] text-slate-500">{user.department}</p>
                  </td>
                  <td className="px-4 py-3.5 font-mono font-semibold text-trust-blue">
                    {formatNGN(Number(user.salary) || 0)}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        user.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : user.status === 'Onboarding'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : user.status === 'Suspended'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        href={`/hr/portal?company=${getCompanySubdomain(user.companyId)}`}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-trust-blue hover:border-trust-blue transition-colors"
                        title="Preview Portal"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => openEditModal(user)}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-trust-blue hover:border-trust-blue transition-colors"
                        title="Edit User"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleQuickStatusToggle(user)}
                        className={`px-2 py-1 rounded-lg border text-[11px] font-semibold transition-colors ${
                          user.status === 'Suspended'
                            ? 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                            : 'border-amber-200 text-amber-700 hover:bg-amber-50'
                        }`}
                      >
                        {user.status === 'Suspended' ? 'Activate' : 'Suspend'}
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user)}
                        className="p-1.5 rounded-lg border border-slate-200 text-rose-500 hover:bg-rose-50 hover:border-rose-200 transition-colors"
                        title="Delete User"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-slate-400">
                    No matching users found across platform tenants.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit User Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-lg p-6 shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-display font-bold text-trust-blue">
                {editingUser ? `Edit User: ${editingUser.name}` : 'Provision Platform User'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveUser} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-trust-blue mb-1">Company Organization</label>
                <select
                  value={formCompanyId}
                  onChange={(e) => setFormCompanyId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue bg-white"
                >
                  {companies.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.subdomain})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Tunde Adebayo"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Work Email</label>
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="tunde@company.ng"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Job Role / Title</label>
                  <input
                    type="text"
                    required
                    value={formRole}
                    onChange={(e) => setFormRole(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Department</label>
                  <input
                    type="text"
                    required
                    value={formDepartment}
                    onChange={(e) => setFormDepartment(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Monthly Gross (₦)</label>
                  <input
                    type="number"
                    min={0}
                    value={formSalary}
                    onChange={(e) => setFormSalary(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono text-trust-blue"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Status</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as StaffProfile['status'])}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue bg-white"
                  >
                    <option value="Active">Active</option>
                    <option value="Onboarding">Onboarding</option>
                    <option value="Suspended">Suspended</option>
                    <option value="Terminated">Terminated</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Tax State</label>
                  <input
                    type="text"
                    value={formTaxState}
                    onChange={(e) => setFormTaxState(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-[11px]">
                <span className="text-slate-500">Estimated Net Pay (PITA + PRA):</span>
                <span className="font-mono font-bold text-emerald-700">
                  {formatNGN(previewPay.netPay)} / mo (PAYE: {formatNGN(previewPay.monthlyPaye)})
                </span>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-trust-blue text-white font-semibold hover:bg-trust-blue/90 shadow-sm flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold" />
                  <span>{editingUser ? 'Save Changes' : 'Create User'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
