import Link from 'next/link';
import Container from '@/components/ui/Container';
import {
  ShieldCheck,
  Building2,
  UserCheck,
  Scale,
  MapPin,
  FileCheck2,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { DEFAULT_FIRM_CREDENTIALS, DPO_EMAIL } from '@/lib/site';

export const metadata = {
  title: 'About & Credentials | Trustline Professional Services Ltd',
  description:
    'Leadership, corporate incorporation (RC 9398960), statutory practice standards, and anonymised sector outcomes at Trustline Professional Services Ltd.',
};

const sectorOutcomes = [
  {
    sector: 'Logistics & Supply Chain (Lagos SME, 80 Staff)',
    summary:
      'Restructured fragmented casual & full-time payroll into PITA-compliant schedules, reconciled historical PenCom schedules, and instituted a board-ready HR handbook.',
  },
  {
    sector: 'Healthcare & Diagnostics (Multi-Branch, 45 Staff)',
    summary:
      'Implemented multi-state PAYE allocation across Lagos and Ogun stations, unified shift attendance logs, and eliminated recurring statutory remittance delays.',
  },
  {
    sector: 'Development & Impact NGO (Abuja & Lagos, 30 Staff)',
    summary:
      'Established donor-compliant segregation of payroll duties, standardized fixed-term contracts, and documented 6-year archival governance workflows.',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] py-16">
      <Container size="lg" className="px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-10">
          {/* Header */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-trust-blue/10 border border-trust-blue/20 text-xs font-semibold text-trust-blue">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
              {DEFAULT_FIRM_CREDENTIALS.rcNumber} · Incorporated in Nigeria
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-trust-blue">
              About Trustline Professional Services Ltd
            </h1>
            <p className="text-trust-blue/90 text-base sm:text-lg leading-relaxed">
              Trustline Professional Services builds the people, payroll, recruitment, and tax compliance systems growing Nigerian organizations need to scale safely. We combine regulatory rigor, HR architecture, and strategic talent acquisition so leadership teams operate with audit-ready certainty.
            </p>
          </div>

          {/* Leadership & Principal Card */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="text-xl font-display font-bold text-trust-blue flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-brand-gold" />
              Principal Leadership
            </h2>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <p className="text-lg font-display font-bold text-trust-blue">
                {DEFAULT_FIRM_CREDENTIALS.leadPrincipal}
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-gold">
                {DEFAULT_FIRM_CREDENTIALS.leadPrincipalTitle}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed pt-1">
                HR, compensation, and regulatory governance strategist advising Nigerian founders, CFOs, and boards on workforce design, statutory payroll alignment, and executive leadership placement.
              </p>
            </div>
          </section>

          {/* Corporate Standing & Regulatory Credentials */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="text-xl font-display font-bold text-trust-blue flex items-center gap-2">
              <Scale className="w-5 h-5 text-brand-gold" />
              Corporate Standing &amp; Licensing Disclosures
            </h2>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-brand-gold" />
                  CAC Incorporation
                </p>
                <p className="font-bold text-trust-blue">{DEFAULT_FIRM_CREDENTIALS.rcNumber}</p>
                <p className="text-xs text-slate-600">{DEFAULT_FIRM_CREDENTIALS.legalName} (CAMA 2020)</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-brand-gold" />
                  Tax &amp; HR Advisory Standing
                </p>
                <p className="font-bold text-trust-blue">CITN &amp; CIPM Practice Standards</p>
                <p className="text-xs text-slate-600">
                  {DEFAULT_FIRM_CREDENTIALS.citnLicence}. Practitioner licence numbers are included on formal Letters of Engagement.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-brand-gold" />
                  Recruitment Compliance
                </p>
                <p className="font-bold text-trust-blue">Employer &amp; Candidate Governance</p>
                <p className="text-xs text-slate-600">{DEFAULT_FIRM_CREDENTIALS.recruiterLicence}.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                  Jurisdiction &amp; Office Presence
                </p>
                <p className="font-bold text-trust-blue">Ogun &amp; Lagos States, Nigeria</p>
                <p className="text-xs text-slate-600">
                  Registered: {DEFAULT_FIRM_CREDENTIALS.registeredOffice}. Operations: {DEFAULT_FIRM_CREDENTIALS.operationsHub}.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-trust-blue">
                <Lock className="w-4 h-4 text-brand-gold shrink-0" />
                <span>
                  Data privacy governed by NDPA 2023. DPO Contact:{' '}
                  <a href={`mailto:${DPO_EMAIL}`} className="font-semibold underline">
                    {DPO_EMAIL}
                  </a>
                </span>
              </div>
              <Link href="/privacy" className="font-bold text-trust-blue hover:text-brand-gold underline shrink-0">
                Read Privacy Policy →
              </Link>
            </div>
          </section>

          {/* Anonymised Case Studies */}
          <section className="space-y-4">
            <h2 className="text-xl font-display font-bold text-trust-blue">
              Anonymised Client Outcomes by Sector
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {sectorOutcomes.map((item) => (
                <div
                  key={item.sector}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2"
                >
                  <p className="text-xs font-bold text-brand-gold uppercase tracking-wider">
                    {item.sector}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Next Steps */}
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/people-shield"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-trust-blue text-white text-xs sm:text-sm font-semibold hover:bg-trust-blue/90 transition-all shadow-sm"
            >
              <span>Explore People Shield</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/recruitment"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-300 bg-white text-trust-blue text-xs sm:text-sm font-semibold hover:bg-slate-50 transition-all"
            >
              <span>Executive Search &amp; Careers</span>
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
