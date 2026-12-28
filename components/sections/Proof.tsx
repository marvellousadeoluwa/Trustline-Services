import Link from 'next/link';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { ShieldCheck, Building2, ArrowRight } from 'lucide-react';
import { DEFAULT_FIRM_CREDENTIALS } from '@/lib/site';

const clientSectors = [
  'Logistics & Fleet',
  'Fintech & SaaS',
  'Healthcare & Diagnostics',
  'Retail & Distribution',
  'NGOs & Development',
];

const caseStudies = [
  {
    sector: 'Logistics & Supply Chain · Lagos (80 Staff)',
    challenge: 'Fragmented spreadsheet payroll and unaligned PenCom remittance schedules ahead of statutory audit.',
    outcome: 'Restructured PITA/PAYE and 8% + 10% PenCom schedules across 80 staff without operational disruption.',
  },
  {
    sector: 'Healthcare Diagnostics · Lagos & Ogun (45 Staff)',
    challenge: 'Multi-state staff allocation mismatches and missing standardized employment contracts.',
    outcome: 'Unified LIRS/OGIRS state PAYE filings, issued NDPA-compliant dossiers, and established 6-year archival.',
  },
  {
    sector: 'Development & Impact NGO · Abuja & Lagos (30 Staff)',
    challenge: 'Need for donor-defensible segregation of payroll duties and senior finance leadership hire.',
    outcome: 'Implemented quarterly compliance controls and placed a Chartered Financial Controller in 18 days.',
  },
];

export default function Proof() {
  return (
    <Section background="white" spacing="lg" className="bg-[#F9FAFB] py-16 sm:py-20 lg:py-24 border-b border-slate-200/60">
      <Container size="xl" className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-5 sm:space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-trust-blue text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
            Verified Track Record · {DEFAULT_FIRM_CREDENTIALS.rcNumber}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-semibold text-[#0F2942] tracking-[-0.03em] leading-tight break-words">
            Trusted Thinking, Proven Across Industries
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed tracking-[-0.015em]">
            Trustline is led by <strong>{DEFAULT_FIRM_CREDENTIALS.leadPrincipal}</strong> ({DEFAULT_FIRM_CREDENTIALS.leadPrincipalTitle}), working alongside CITN- and CIPM-aligned tax, HR, and recruitment specialists serving Nigerian businesses nationwide.
          </p>

          {/* Client Sectors Strip */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mr-1">
              Sectors Served:
            </span>
            {clientSectors.map((sector) => (
              <span
                key={sector}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-trust-blue shadow-xs"
              >
                <Building2 className="w-3 h-3 text-brand-gold" />
                {sector}
              </span>
            ))}
          </div>

          {/* Metric Trio */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white rounded-xl border border-slate-200/80 p-5 sm:p-7 text-center space-y-1.5 sm:space-y-2 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500">
                Advisory Reach
              </span>
              <p className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[#0F2942] tracking-tight">
                9,000+
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Monthly readers across Nigerian founders, CFOs, and people operations leaders.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200/80 p-5 sm:p-7 text-center space-y-1.5 sm:space-y-2 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500">
                Archival Standard
              </span>
              <p className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-trust-blue tracking-tight">
                6-Year
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Audit-ready statutory payroll, PAYE, and contract retention discipline aligned with FIRS rules.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200/80 p-5 sm:p-7 text-center space-y-1.5 sm:space-y-2 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500">
                Jurisdiction
              </span>
              <p className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[#0F2942] tracking-tight">
                36 States
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Serving corporate clients across Lagos (LIRS), Ogun (OGIRS), Abuja (FCT-IRS) and nationwide.
              </p>
            </div>
          </div>

          {/* Anonymised Case Studies */}
          <div className="pt-6 text-left space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-base sm:text-lg font-display font-bold text-[#0F2942]">
                Anonymised Client Case Studies
              </h3>
              <Link
                href="/about"
                className="text-xs font-semibold text-trust-blue hover:text-brand-gold inline-flex items-center gap-1"
              >
                <span>View Firm Credentials &amp; Leadership</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {caseStudies.map((cs) => (
                <article
                  key={cs.sector}
                  className="bg-white rounded-xl border border-slate-200/80 p-5 space-y-2.5 shadow-xs"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-gold">
                    {cs.sector}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    <strong className="text-slate-700">Challenge:</strong> {cs.challenge}
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-trust-blue">Outcome:</strong> {cs.outcome}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Client Testimonials */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-3">
              <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                &quot;Trustline restructured our entire 80-person payroll structure, aligned our PRA pension contributions, and conducted our first clean tax diagnostic without business disruption. It gave our board total peace of mind.&quot;
              </p>
              <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                <span className="font-semibold text-[#0F2942]">Managing Director</span>
                <span className="text-slate-500 font-mono">Lagos Logistics SME (80 Staff)</span>
              </div>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-3">
              <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                &quot;Beyond tax filing, Trustline redesigned our HR policies and placed our Head of Finance after rigorous scenario testing. Every shortlist candidate understood real statutory controls.&quot;
              </p>
              <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                <span className="font-semibold text-[#0F2942]">Chief Operating Officer</span>
                <span className="text-slate-500 font-mono">Multi-Branch Diagnostics Group</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
