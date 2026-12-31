'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { ShieldCheck, Building2, ArrowRight } from 'lucide-react';
import { DEFAULT_FIRM_CREDENTIALS } from '@/lib/site';
import {
  DEFAULT_PROOF_CONTENT,
  ProofContent,
  ProofStore,
} from '@/lib/proof-data';

export default function Proof() {
  const [content, setContent] = useState<ProofContent>(DEFAULT_PROOF_CONTENT);

  useEffect(() => {
    setContent(ProofStore.getContent());

    const syncFromServer = async () => {
      try {
        const res = await fetch('/api/admin/proof');
        const data = await res.json();
        if (data?.success && !data?.fallback && data?.content) {
          setContent(data.content);
        }
      } catch {
        // Keep local / seed content
      }
    };
    syncFromServer();

    const handleUpdate = () => {
      setContent(ProofStore.getContent());
    };
    window.addEventListener('trustline-proof-updated', handleUpdate);
    return () => window.removeEventListener('trustline-proof-updated', handleUpdate);
  }, []);

  const visibleCaseStudies = content.caseStudies.filter((c) => c.published);
  const visibleTestimonials = content.testimonials.filter((t) => t.published);

  return (
    <Section
      id="proof"
      background="white"
      spacing="lg"
      className="bg-[#F9FAFB] py-16 sm:py-20 lg:py-24 border-b border-slate-200/60"
    >
      <Container size="xl" className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-5 sm:space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-trust-blue text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
            {content.badgeLabel} · {DEFAULT_FIRM_CREDENTIALS.rcNumber}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-semibold text-[#0F2942] tracking-[-0.03em] leading-tight break-words">
            {content.headline}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed tracking-[-0.015em]">
            Trustline is led by <strong>{DEFAULT_FIRM_CREDENTIALS.leadPrincipal}</strong> (
            {DEFAULT_FIRM_CREDENTIALS.leadPrincipalTitle}), working alongside CITN- and CIPM-aligned tax, HR, and recruitment specialists serving Nigerian businesses nationwide.
          </p>

          {/* Client Sectors Strip */}
          {content.sectors.length > 0 && (
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mr-1">
                Sectors Served:
              </span>
              {content.sectors.map((sector) => (
                <span
                  key={sector}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-trust-blue shadow-xs"
                >
                  <Building2 className="w-3 h-3 text-brand-gold" />
                  {sector}
                </span>
              ))}
            </div>
          )}

          {/* Metric Trio */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {content.metrics.map((metric, idx) => (
              <div
                key={metric.id}
                className="bg-white rounded-xl border border-slate-200/80 p-5 sm:p-7 text-center space-y-1.5 sm:space-y-2 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md"
              >
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {metric.label}
                </span>
                <p
                  className={`text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight ${
                    idx === 1 ? 'text-trust-blue' : 'text-[#0F2942]'
                  }`}
                >
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {metric.description}
                </p>
              </div>
            ))}
          </div>

          {/* Anonymised Case Studies */}
          {visibleCaseStudies.length > 0 && (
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
                {visibleCaseStudies.map((cs) => (
                  <article
                    key={cs.id}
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
          )}

          {/* Client Testimonials */}
          {visibleTestimonials.length > 0 && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {visibleTestimonials.map((t) => (
                <div
                  key={t.id}
                  className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-3"
                >
                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                    &quot;{t.quote}&quot;
                  </p>
                  <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                    <span className="font-semibold text-[#0F2942]">{t.authorRole}</span>
                    <span className="text-slate-500 font-mono">{t.companyContext}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
