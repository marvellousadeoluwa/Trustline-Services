import Link from 'next/link';
import {
  ShieldCheck,
  CalendarClock,
  FileCheck2,
  Building2,
  Scale,
  ArrowRight,
  MessageSquare,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  DEFAULT_FIRM_CREDENTIALS,
  DPO_EMAIL,
  getEmployerWhatsAppUrl,
} from '@/lib/site';

const STATUTORY_CADENCE = [
  {
    authority: 'State IRS (LIRS / OGIRS / FCT-IRS)',
    obligation: 'Monthly PAYE Remittance & Schedule Filing',
    deadline: 'On or before the 10th of the following month',
    basis: 'PITA (as amended) / Finance Act',
    status: 'Statutory Schedule',
  },
  {
    authority: 'State IRS (Annual Employer Filing)',
    obligation: 'Annual PAYE Tax Returns (Form H1)',
    deadline: 'On or before January 31 each year',
    basis: 'Section 81 PITA',
    status: 'Annual Filing',
  },
  {
    authority: 'PenCom & Licensed PFAs',
    obligation: 'Contributory Pension Remittance (8% Employee / 10% Employer)',
    deadline: 'Within 7 working days after salary payment',
    basis: 'Pension Reform Act 2014',
    status: 'Payroll Cycle',
  },
  {
    authority: 'Federal Mortgage Bank (FMBN)',
    obligation: 'National Housing Fund (NHF — 2.5% of basic where applicable)',
    deadline: 'Monthly within 1 month of deduction',
    basis: 'NHF Act',
    status: 'Monthly Deduction',
  },
  {
    authority: 'NSITF & ITF',
    obligation: 'Employee Compensation Scheme (1% ECS) & ITF (1% annual)',
    deadline: 'Monthly ECS / Annual ITF filing by March 31',
    basis: 'ECA 2010 & ITF Act',
    status: 'Employer Levy',
  },
  {
    authority: 'FIRS (TaxPro-Max)',
    obligation: 'VAT (Monthly by 21st), WHT, & Annual CIT Returns',
    deadline: '21st monthly (VAT/WHT) / 6 months post year-end (CIT)',
    basis: 'CITA / VATA / Finance Acts',
    status: 'Corporate Tax',
  },
  {
    authority: 'Corporate Affairs Commission (CAC)',
    obligation: 'Annual Returns & Statutory Register Maintenance',
    deadline: 'Annually (42 days after AGM / statutory anniversary)',
    basis: 'CAMA 2020',
    status: 'Corporate Governance',
  },
  {
    authority: 'Nigeria Data Protection Commission (NDPC)',
    obligation: 'NDPA 2023 Compliance, Staff Privacy Notices & DPO Governance',
    deadline: 'Continuous / Annual Audit where designated Data Controller',
    basis: 'NDPA 2023 & NDPR 2019',
    status: 'Data Privacy',
  },
];

const AUDIT_READINESS_PILLARS = [
  'Monthly payroll registers reconciled against PAYE, Pension, NHF, and NSITF schedules.',
  'Signed employee offer letters, statutory ID records (TIN, NIN, PenCom RSA PIN), and exit clearances.',
  'NDPA 2023 compliant employee privacy policies and acknowledged workplace handbooks inside HR Center.',
  'Principal-led representation readiness for LIRS/FIRS desk reviews and back-duty reconciliations.',
];

export default function CompliancePage() {
  const advisoryUrl = getEmployerWhatsAppUrl();

  return (
    <div className="space-y-8 min-w-0">
      {/* Header Banner */}
      <section className="rounded-3xl bg-trust-blue text-white p-6 sm:p-8 lg:p-10 shadow-xl relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-brand-gold/15 blur-2xl pointer-events-none"
        />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-wide text-brand-gold">
              <ShieldCheck className="w-4 h-4" />
              NIGERIAN STATUTORY & TAX COMPLIANCE DESK
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight">
              Compliance Center
            </h1>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Structured Nigerian regulatory calendar, statutory payroll audit trail guidance, and
              NDPA 2023 governance coordinated by {DEFAULT_FIRM_CREDENTIALS.legalName} (
              {DEFAULT_FIRM_CREDENTIALS.rcNumber}).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <a
              href={advisoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-gold text-trust-blue font-semibold text-sm hover:bg-brand-gold/90 transition-colors shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              Engage Compliance Desk
            </a>
            <Link
              href="/hr"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-medium text-sm hover:bg-white/20 transition-colors"
            >
              Open HR & Payroll Center
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Action Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-border-grey bg-white p-5 sm:p-6 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-accent-sky text-trust-blue flex items-center justify-center">
            <FileCheck2 className="w-5 h-5" />
          </div>
          <h2 className="font-display font-bold text-lg text-trust-blue">
            Payroll Tax & PenCom Alignment
          </h2>
          <p className="text-sm text-charcoal/80 leading-relaxed">
            Run NTA 2025 / PITA PAYE computations, Pension (8% + 10%), and NHF exports directly from
            your HR Center payroll module before monthly remittance windows close.
          </p>
          <Link
            href="/hr"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-trust-blue hover:text-brand-gold transition-colors"
          >
            Go to Payroll Workspace <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="rounded-2xl border border-border-grey bg-white p-5 sm:p-6 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-accent-sky text-trust-blue flex items-center justify-center">
            <Building2 className="w-5 h-5" />
          </div>
          <h2 className="font-display font-bold text-lg text-trust-blue">
            People Shield & Governance
          </h2>
          <p className="text-sm text-charcoal/80 leading-relaxed">
            Retain institutional HR documentation, disciplinary protocols, exit clearance trails, and
            staff policy acknowledgements engineered for Nigerian labour standards.
          </p>
          <Link
            href="/people-shield"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-trust-blue hover:text-brand-gold transition-colors"
          >
            View People Shield Framework <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="rounded-2xl border border-border-grey bg-white p-5 sm:p-6 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-accent-sky text-trust-blue flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <h2 className="font-display font-bold text-lg text-trust-blue">
            NDPA 2023 Data Protection
          </h2>
          <p className="text-sm text-charcoal/80 leading-relaxed">
            Employee tax IDs, BVN/bank details, and HR records follow strict tenant isolation and
            NDPA 2023 governance. Contact our Data Protection desk at{' '}
            <a href={`mailto:${DPO_EMAIL}`} className="underline font-medium text-trust-blue">
              {DPO_EMAIL}
            </a>
            .
          </p>
          <Link
            href="/privacy"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-trust-blue hover:text-brand-gold transition-colors"
          >
            Read Privacy Policy <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Nigerian Statutory Calendar */}
      <section className="rounded-2xl border border-border-grey bg-white shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-border-grey flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-gold">
              <CalendarClock className="w-4 h-4" />
              Statutory Filing Calendar
            </div>
            <h2 className="font-display font-bold text-xl text-trust-blue">
              Nigerian Employer & Corporate Compliance Obligations
            </h2>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent-sky text-trust-blue text-xs font-semibold w-fit">
            Reference Governance Schedule
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-slate-50 border-b border-border-grey text-xs font-semibold uppercase tracking-wider text-trust-blue/80">
                <th className="py-3.5 px-5">Regulatory Authority</th>
                <th className="py-3.5 px-5">Compliance Obligation</th>
                <th className="py-3.5 px-5">Statutory Deadline</th>
                <th className="py-3.5 px-5">Legal Basis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-grey/70 text-sm">
              {STATUTORY_CADENCE.map((row) => (
                <tr key={row.obligation} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-5 font-semibold text-trust-blue">{row.authority}</td>
                  <td className="py-4 px-5 text-charcoal">{row.obligation}</td>
                  <td className="py-4 px-5 font-medium text-charcoal">{row.deadline}</td>
                  <td className="py-4 px-5">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-accent-sky text-trust-blue">
                      {row.basis}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Audit Readiness Checklist & Advisory Contact */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-border-grey bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-trust-blue">
            <Scale className="w-5 h-5 text-brand-gold" />
            <h2 className="font-display font-bold text-xl">
              Audit Readiness & Defensible Records Standard
            </h2>
          </div>
          <p className="text-sm text-charcoal/80">
            Compliance schedules shown above are standard statutory reference windows. Client-specific
            audit representation, TCC processing, and historical reconciliations are managed directly
            with your assigned Trustline Principal ({DEFAULT_FIRM_CREDENTIALS.leadPrincipal}).
          </p>
          <ul className="space-y-3 pt-1">
            {AUDIT_READINESS_PILLARS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-charcoal">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-trust-blue/15 bg-accent-sky/60 p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <h3 className="font-display font-bold text-lg text-trust-blue">
              Need an Employer Compliance Audit?
            </h3>
            <p className="text-sm text-charcoal/85 leading-relaxed">
              Request a Tax Health Check, PAYE back-duty review, or full HR & Payroll onboarding with
              Trustline Professional Services Ltd.
            </p>
          </div>
          <div className="space-y-2.5 text-xs text-charcoal/80">
            <p>
              <strong>Advisory Email:</strong>{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-trust-blue underline">
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              <strong>Credentials:</strong> {DEFAULT_FIRM_CREDENTIALS.rcNumber} •{' '}
              {DEFAULT_FIRM_CREDENTIALS.operationsHub}
            </p>
          </div>
          <a
            href={advisoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-trust-blue text-white font-semibold text-sm hover:bg-trust-blue/90 transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            Schedule Principal Review
          </a>
        </div>
      </section>
    </div>
  );
}
