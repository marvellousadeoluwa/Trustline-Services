export interface ProofMetric {
  id: string;
  label: string;
  value: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  sector: string;
  challenge: string;
  outcome: string;
  published: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorRole: string;
  companyContext: string;
  published: boolean;
}

export interface ProofContent {
  badgeLabel: string;
  headline: string;
  sectors: string[];
  metrics: ProofMetric[];
  caseStudies: CaseStudy[];
  testimonials: Testimonial[];
  updatedAt: string;
}

export const DEFAULT_PROOF_CONTENT: ProofContent = {
  badgeLabel: 'Verified Track Record',
  headline: 'Trusted Thinking, Proven Across Industries',
  sectors: [
    'Logistics & Fleet',
    'Fintech & SaaS',
    'Healthcare & Diagnostics',
    'Retail & Distribution',
    'NGOs & Development',
  ],
  metrics: [
    {
      id: 'm_reach',
      label: 'Advisory Reach',
      value: '9,000+',
      description: 'Monthly readers across Nigerian founders, CFOs, and people operations leaders.',
    },
    {
      id: 'm_archival',
      label: 'Archival Standard',
      value: '6-Year',
      description: 'Audit-ready statutory payroll, PAYE, and contract retention discipline aligned with FIRS rules.',
    },
    {
      id: 'm_jurisdiction',
      label: 'Jurisdiction',
      value: '36 States',
      description: 'Serving corporate clients across Lagos (LIRS), Ogun (OGIRS), Abuja (FCT-IRS) and nationwide.',
    },
  ],
  caseStudies: [
    {
      id: 'cs_01',
      sector: 'Logistics & Supply Chain · Lagos (80 Staff)',
      challenge: 'Fragmented spreadsheet payroll and unaligned PenCom remittance schedules ahead of statutory audit.',
      outcome: 'Restructured PITA/PAYE and 8% + 10% PenCom schedules across 80 staff without operational disruption.',
      published: true,
    },
    {
      id: 'cs_02',
      sector: 'Healthcare Diagnostics · Lagos & Ogun (45 Staff)',
      challenge: 'Multi-state staff allocation mismatches and missing standardized employment contracts.',
      outcome: 'Unified LIRS/OGIRS state PAYE filings, issued NDPA-compliant dossiers, and established 6-year archival.',
      published: true,
    },
    {
      id: 'cs_03',
      sector: 'Development & Impact NGO · Abuja & Lagos (30 Staff)',
      challenge: 'Need for donor-defensible segregation of payroll duties and senior finance leadership hire.',
      outcome: 'Implemented quarterly compliance controls and placed a Chartered Financial Controller in 18 days.',
      published: true,
    },
  ],
  testimonials: [
    {
      id: 't_01',
      quote:
        'Trustline restructured our entire 80-person payroll structure, aligned our PRA pension contributions, and conducted our first clean tax diagnostic without business disruption. It gave our board total peace of mind.',
      authorRole: 'Managing Director',
      companyContext: 'Lagos Logistics SME (80 Staff)',
      published: true,
    },
    {
      id: 't_02',
      quote:
        'Beyond tax filing, Trustline redesigned our HR policies and placed our Head of Finance after rigorous scenario testing. Every shortlist candidate understood real statutory controls.',
      authorRole: 'Chief Operating Officer',
      companyContext: 'Multi-Branch Diagnostics Group',
      published: true,
    },
  ],
  updatedAt: '2026-12-28T00:00:00.000Z',
};

const PROOF_STORAGE_KEY = 'trustline_proof_data';

export const ProofStore = {
  getContent(): ProofContent {
    if (typeof window === 'undefined') return DEFAULT_PROOF_CONTENT;
    try {
      const raw = localStorage.getItem(PROOF_STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(PROOF_STORAGE_KEY, JSON.stringify(DEFAULT_PROOF_CONTENT));
        return DEFAULT_PROOF_CONTENT;
      }
      const parsed = JSON.parse(raw) as Partial<ProofContent>;
      return {
        ...DEFAULT_PROOF_CONTENT,
        ...parsed,
        sectors: Array.isArray(parsed.sectors) ? parsed.sectors : DEFAULT_PROOF_CONTENT.sectors,
        metrics: Array.isArray(parsed.metrics) ? parsed.metrics : DEFAULT_PROOF_CONTENT.metrics,
        caseStudies: Array.isArray(parsed.caseStudies)
          ? parsed.caseStudies
          : DEFAULT_PROOF_CONTENT.caseStudies,
        testimonials: Array.isArray(parsed.testimonials)
          ? parsed.testimonials
          : DEFAULT_PROOF_CONTENT.testimonials,
      };
    } catch {
      return DEFAULT_PROOF_CONTENT;
    }
  },

  saveContent(content: ProofContent): ProofContent {
    const next: ProofContent = {
      ...content,
      updatedAt: new Date().toISOString(),
    };
    if (typeof window !== 'undefined') {
      localStorage.setItem(PROOF_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent('trustline-proof-updated'));
      fetch('/api/admin/proof', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
      }).catch(() => {});
    }
    return next;
  },

  saveTestimonial(item: Testimonial): ProofContent {
    const current = this.getContent();
    const exists = current.testimonials.some((t) => t.id === item.id);
    const updatedTestimonials = exists
      ? current.testimonials.map((t) => (t.id === item.id ? item : t))
      : [item, ...current.testimonials];
    return this.saveContent({ ...current, testimonials: updatedTestimonials });
  },

  deleteTestimonial(id: string): ProofContent {
    const current = this.getContent();
    return this.saveContent({
      ...current,
      testimonials: current.testimonials.filter((t) => t.id !== id),
    });
  },

  saveCaseStudy(item: CaseStudy): ProofContent {
    const current = this.getContent();
    const exists = current.caseStudies.some((c) => c.id === item.id);
    const updatedStudies = exists
      ? current.caseStudies.map((c) => (c.id === item.id ? item : c))
      : [item, ...current.caseStudies];
    return this.saveContent({ ...current, caseStudies: updatedStudies });
  },

  deleteCaseStudy(id: string): ProofContent {
    const current = this.getContent();
    return this.saveContent({
      ...current,
      caseStudies: current.caseStudies.filter((c) => c.id !== id),
    });
  },

  resetDefaults(): ProofContent {
    return this.saveContent(DEFAULT_PROOF_CONTENT);
  },
};
