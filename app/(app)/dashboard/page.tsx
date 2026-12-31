import Link from 'next/link';
import {
  Building2,
  Users,
  ShieldCheck,
  Briefcase,
  ArrowRight,
  MessageSquare,
  BookOpen,
  UserCheck,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  DEFAULT_FIRM_CREDENTIALS,
  getEmployerWhatsAppUrl,
} from '@/lib/site';

const WORKSPACE_MODULES = [
  {
    title: 'HR Admin & Payroll Center',
    description:
      'Manage staff profiles, PITA/NTA 2025 payroll runs, PAYE & PenCom deductions, leave approvals, attendance logs, and company policies.',
    href: '/hr',
    cta: 'Open HR Admin Center',
    icon: Building2,
    badge: 'Employer Operations',
  },
  {
    title: 'Employee Self-Service Portal',
    description:
      'Staff access for downloadable payslips, leave requests, digital clock-in, salary advance wallet requests, policies, and helpdesk tickets.',
    href: '/hr/portal',
    cta: 'Open Employee Portal',
    icon: Users,
    badge: 'Workforce ESS',
  },
  {
    title: 'Compliance Center',
    description:
      'Track Nigerian statutory tax & pension filing calendars (LIRS/FIRS PAYE, PenCom, NHF, NSITF, CAC, and NDPA 2023 governance).',
    href: '/compliance',
    cta: 'Open Compliance Center',
    icon: ShieldCheck,
    badge: 'Tax & Statutory',
  },
  {
    title: 'People Shield Retainer',
    description:
      'End-to-end HR governance, employment contract architecture, disciplinary defense, and workplace advisory for growing Nigerian teams.',
    href: '/people-shield',
    cta: 'Explore People Shield',
    icon: UserCheck,
    badge: 'HR Governance',
  },
];

export default function DashboardPage() {
  const advisoryUrl = getEmployerWhatsAppUrl();

  return (
    <div className="space-y-8 min-w-0">
      {/* Workspace Header */}
      <section className="rounded-3xl border border-border-grey bg-white p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-sky text-trust-blue text-xs font-semibold">
            <Briefcase className="w-3.5 h-3.5 text-brand-gold" />
            TRUSTLINE CLIENT WORKSPACE
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-trust-blue tracking-tight">
            Unified Tax, HR & Compliance Portal
          </h1>
          <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
            Select a module below to administer your company HR & payroll workspace, access employee
            self-service, or review statutory compliance obligations.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/hr"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-trust-blue text-white font-semibold text-sm hover:bg-trust-blue/90 transition-colors shadow-sm"
          >
            Launch HR Center
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={advisoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border-grey bg-white text-trust-blue font-semibold text-sm hover:bg-slate-50 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-brand-gold" />
            WhatsApp Advisory
          </a>
        </div>
      </section>

      {/* Module Directory */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {WORKSPACE_MODULES.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.href}
              className="rounded-2xl border border-border-grey bg-white p-6 shadow-sm hover:shadow-md hover:border-trust-blue/30 transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-accent-sky text-trust-blue flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-trust-blue text-xs font-semibold">
                    {mod.badge}
                  </span>
                </div>
                <h2 className="font-display font-bold text-xl text-trust-blue">{mod.title}</h2>
                <p className="text-sm text-charcoal/80 leading-relaxed">{mod.description}</p>
              </div>

              <Link
                href={mod.href}
                className="inline-flex items-center gap-2 text-sm font-semibold text-trust-blue hover:text-brand-gold transition-colors w-fit"
              >
                {mod.cta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </section>

      {/* Firm Resources & Support Footer */}
      <section className="rounded-2xl border border-border-grey bg-slate-50/80 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-trust-blue font-display font-bold">
            <BookOpen className="w-4 h-4 text-brand-gold" />
            <span>Advisory Desk & Practice Disclosures</span>
          </div>
          <p className="text-xs sm:text-sm text-charcoal/75">
            {DEFAULT_FIRM_CREDENTIALS.legalName} ({DEFAULT_FIRM_CREDENTIALS.rcNumber}) • Lead
            Principal: {DEFAULT_FIRM_CREDENTIALS.leadPrincipal} • Support:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline text-trust-blue">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
          <Link href="/recruitment" className="text-trust-blue hover:text-brand-gold">
            Recruitment Mandate
          </Link>
          <Link href="/blog" className="text-trust-blue hover:text-brand-gold">
            Insights Blog
          </Link>
          <Link href="/privacy" className="text-trust-blue hover:text-brand-gold">
            Privacy & NDPA
          </Link>
        </div>
      </section>
    </div>
  );
}
