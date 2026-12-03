'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  Plus,
  Search,
  Globe,
  ExternalLink,
  Trash2,
  Edit3,
  X,
  CheckCircle2,
  Users,
} from 'lucide-react';
import {
  CompanyTenant,
  StaffProfile,
  HrStore,
  sanitizeSubdomain,
  validateSubdomain,
} from '@/lib/hr-center';

interface BackofficeCompaniesProps {
  companies: CompanyTenant[];
  staffList: StaffProfile[];
  onRefresh: () => void;
}

export default function BackofficeCompanies({
  companies,
  staffList,
  onRefresh,
}: BackofficeCompaniesProps) {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState<CompanyTenant | null>(null);

  const [name, setName] = useState('');
  const [subdomain, setSubdomain] = useState('');
  const [industry, setIndustry] = useState('Logistics & Supply Chain');
  const [companySize, setCompanySize] = useState('10 - 50 staff');
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [error, setError] = useState('');

  const openAddModal = () => {
    setEditingCompany(null);
    setName('');
    setSubdomain('');
    setIndustry('Financial Services');
    setCompanySize('10 - 50 staff');
    setAdminName('');
    setAdminEmail('');
    setError('');
    setIsModalOpen(true);
  };

  const openEditModal = (c: CompanyTenant) => {
    setEditingCompany(c);
    setName(c.name);
    setSubdomain(c.subdomain);
    setIndustry(c.industry);
    setCompanySize(c.companySize);
    setAdminName(c.adminName);
    setAdminEmail(c.adminEmail);
    setError('');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanSub = sanitizeSubdomain(subdomain);
    const check = validateSubdomain(cleanSub);
    if (!check.valid) {
      setError(check.error || 'Invalid subdomain');
      return;
    }

    if (editingCompany) {
      HrStore.saveCompany({
        ...editingCompany,
        name: name.trim(),
        subdomain: cleanSub,
        industry,
        companySize,
        adminName: adminName.trim(),
        adminEmail: adminEmail.trim().toLowerCase(),
      });
    } else {
      const res = HrStore.registerCompany({
        name,
        subdomain: cleanSub,
        industry,
        companySize,
        adminName,
        adminEmail,
      });
      if (!res.success) {
        setError(res.error || 'Could not register company');
        return;
      }
    }

    onRefresh();
    setIsModalOpen(false);
  };

  const handleDelete = (c: CompanyTenant) => {
    if (!confirm(`Delete organization "${c.name}" (${c.subdomain})?`)) return;
    HrStore.deleteCompany(c.id);
    onRefresh();
  };

  const filtered = companies.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.subdomain.toLowerCase().includes(search.toLowerCase()) ||
      c.industry.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <Building2 className="w-6 h-6 text-brand-gold" />
            Companies &amp; Multi-Tenant Workspaces
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Provision client organizations, manage custom subdomains, and launch tenant HR portals for troubleshooting.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue/90 shadow-sm transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-brand-gold" />
          Provision New Company
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
        <input
          type="text"
          placeholder="Search company name, subdomain, or industry..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue/20"
        />
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((comp) => {
          const staffCount = staffList.filter((s) => s.companyId === comp.id).length;
          return (
            <div
              key={comp.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-brand-gold/70 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-trust-blue text-brand-gold flex items-center justify-center font-display font-bold text-base shrink-0">
                      {comp.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-display font-bold text-trust-blue truncate">
                        {comp.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 font-mono flex items-center gap-1 truncate">
                        <Globe className="w-3 h-3 text-brand-gold shrink-0" />
                        {comp.subdomain}.trustlineprofessional.com
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                    Active Tenant
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 rounded-xl p-3 border border-slate-100">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-semibold">Industry</p>
                    <p className="font-semibold text-slate-700 truncate">{comp.industry}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-semibold">Primary Admin</p>
                    <p className="font-semibold text-slate-700 truncate">{comp.adminName}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-semibold">Workforce Tier</p>
                    <p className="font-medium text-slate-600">{comp.companySize}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-semibold">Provisioned Staff</p>
                    <p className="font-bold text-trust-blue flex items-center gap-1">
                      <Users className="w-3 h-3 text-brand-gold" /> {staffCount} profiles
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => openEditModal(comp)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:text-trust-blue hover:border-trust-blue transition-colors inline-flex items-center gap-1"
                  >
                    <Edit3 className="w-3 h-3" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(comp)}
                    className="p-1.5 rounded-lg border border-slate-200 text-rose-500 hover:bg-rose-50 hover:border-rose-200 transition-colors"
                    title="Delete Company"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/hr/portal?company=${comp.subdomain}`}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-semibold text-trust-blue transition-colors"
                  >
                    Employee View
                  </Link>
                  <Link
                    href={`/hr?company=${comp.subdomain}`}
                    className="px-3 py-1.5 rounded-lg bg-trust-blue text-white text-[11px] font-semibold hover:bg-trust-blue/90 transition-colors inline-flex items-center gap-1"
                  >
                    <span>HR Console</span>
                    <ExternalLink className="w-3 h-3 text-brand-gold" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Provision / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-lg p-6 shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-display font-bold text-trust-blue">
                {editingCompany ? `Edit ${editingCompany.name}` : 'Provision New Company Tenant'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-trust-blue mb-1">Company Legal Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (!editingCompany && (!subdomain || subdomain === sanitizeSubdomain(name))) {
                      setSubdomain(sanitizeSubdomain(e.target.value));
                    }
                  }}
                  placeholder="e.g. Zenith Meridian Holdings Ltd"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
                />
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">Tenant Subdomain</label>
                <div className="flex items-center rounded-xl border border-slate-200 overflow-hidden">
                  <input
                    type="text"
                    required
                    value={subdomain}
                    onChange={(e) => setSubdomain(sanitizeSubdomain(e.target.value))}
                    placeholder="zenith"
                    className="w-full px-3 py-2 font-mono font-semibold text-trust-blue focus:outline-none"
                  />
                  <span className="px-3 py-2 bg-slate-50 border-l border-slate-200 text-slate-500 whitespace-nowrap">
                    .trustlineprofessional.com
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Industry</label>
                  <input
                    type="text"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Headcount Tier</label>
                  <select
                    value={companySize}
                    onChange={(e) => setCompanySize(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue bg-white"
                  >
                    <option value="1 - 10 staff">1 - 10 staff</option>
                    <option value="10 - 50 staff">10 - 50 staff</option>
                    <option value="50 - 200 staff">50 - 200 staff</option>
                    <option value="200+ staff">200+ staff</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Primary Admin Name</label>
                  <input
                    type="text"
                    required
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                    placeholder="e.g. Chinedu Okafor"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Admin Email</label>
                  <input
                    type="email"
                    required
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="admin@zenith.ng"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
                  />
                </div>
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
                  <span>{editingCompany ? 'Save Organization' : 'Provision Company'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
