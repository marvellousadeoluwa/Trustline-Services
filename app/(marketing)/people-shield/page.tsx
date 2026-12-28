import Link from 'next/link';
import Container from '@/components/ui/Container';
import ComplianceHealthCard from '@/components/sections/ComplianceHealthCard';
import { ShieldCheck, CheckCircle2, Users, ArrowRight, Phone } from 'lucide-react';
import { getEmployerWhatsAppUrl, DEFAULT_FIRM_CREDENTIALS } from '@/lib/site';

export const metadata = {
  title: 'People Shield — Outsourced Workforce Compliance Office | Trustline',
  description:
    'People Shield gives 10–250 staff Nigerian SMEs continuous PAYE, PenCom, NSITF, contract governance, and quarterly board compliance reporting.',
};

const includedItems = [
  {
    title: '1. Onboarding Workforce Audit',
    detail: 'Scored baseline review of existing contracts, payroll computations, PAYE/PenCom remittance history, and policy gaps.',
  },
  {
    title: '2. Monthly Statutory Calendar & Controls',
    detail: 'Tracked filings and reconciliation for PITA PAYE (LIRS/OGIRS/FCT-IRS), PRA 2014 Pension (8%+10%), NHF, NSITF, and ITF.',
  },
  {
    title: '3. Employment Documentation & HR Register',
    detail: 'Standardized offer letters, NDPA 2023 employee privacy notices, updated staff handbooks, and leave/disciplinary logs.',
  },
  {
    title: '4. Quarterly Board RAG Risk Report',
    detail: 'Clear Red/Amber/Green compliance risk briefing with prioritized remediation owners before statutory inspection notices arrive.',
  },
];

export default function PeopleShieldPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <Container size="lg" className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-trust-blue text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
              Retained Workforce Compliance Retainer · {DEFAULT_FIRM_CREDENTIALS.rcNumber}
            </div>

            <h1 className="text-3xl md:text-4xl font-display font-bold text-trust-blue leading-tight">
              People Shield — Your Outsourced Workforce Compliance Office
            </h1>

            <p className="text-base sm:text-lg text-trust-blue/90 leading-relaxed">
              <strong>Who it&apos;s for:</strong> Growth-stage Nigerian SMEs and multi-branch teams (typically 10 to 250 employees) that need institutional payroll, tax, and HR governance without hiring a full-time senior internal compliance officer.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
                <h2 className="text-xl font-display font-bold text-trust-blue flex items-center gap-2">
                  <Users className="w-5 h-5 text-brand-gold" />
                  What People Shield Includes
                </h2>
                <div className="space-y-3.5">
                  {includedItems.map((item) => (
                    <div key={item.title} className="space-y-1 pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                      <p className="font-semibold text-sm text-trust-blue flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{item.title}</span>
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-5.5">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={getEmployerWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-trust-blue text-white rounded-full text-sm font-semibold hover:bg-trust-blue/90 transition-all shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Request People Shield Scope</span>
                </a>
                <Link
                  href="/hr/auth"
                  className="inline-flex items-center gap-1.5 px-5 py-3 bg-white border border-slate-300 text-trust-blue rounded-full text-sm font-semibold hover:bg-slate-50 transition-all"
                >
                  <span>Preview HR Center</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div>
              <ComplianceHealthCard />
            </div>
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-4">
            <h3 className="text-lg font-display font-bold text-trust-blue">Frequently Asked Questions</h3>
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              <p>
                <strong>Who is People Shield built for?</strong> Nigerian startups, SMEs, NGOs, and foreign subsidiaries employing 10–250 staff who want reliable statutory compliance, clean employee documentation, and board-level reporting without building an internal compliance department.
              </p>
              <p>
                <strong>How often do you report?</strong> Every client begins with an onboarding diagnostic report followed by monthly statutory remittance tracking and quarterly board-ready Red/Amber/Green risk reviews.
              </p>
            </div>
          </section>
        </div>
      </Container>
    </main>
  );
}
