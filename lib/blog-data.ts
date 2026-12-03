export interface Author {
  name: string;
  role: string;
  avatar: string;
  bio: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // Markdown or rich HTML content
  category: 'Tax & Regulatory' | 'HR & Workforce' | 'Payroll & Pensions' | 'Corporate Governance' | 'Legal & Privacy';
  readTime: string;
  publishedAt: string;
  author: Author;
  featured?: boolean;
  status?: 'Published' | 'Draft';
  coverImage?: string;
  tags: string[];
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
}

export interface ConsultationLead {
  id: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
  service: string;
  headcount?: string;
  message: string;
  status: 'New' | 'Contacted' | 'Scheduled' | 'Closed';
  createdAt: string;
}

export const BLOG_CATEGORIES = [
  'All',
  'Tax & Regulatory',
  'HR & Workforce',
  'Payroll & Pensions',
  'Corporate Governance',
  'Legal & Privacy',
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export const AUTHORS: Record<string, Author> = {
  adeola: {
    name: 'Adeola Adeleke',
    role: 'Lead People Operations Consultant',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&q=80',
    bio: 'Advises growing Nigerian enterprises on statutory workforce compliance, labour relations, and executive compensation structures.',
  },
  babatunde: {
    name: 'Babatunde Adeleke',
    role: 'Managing Partner & Tax Strategist',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    bio: 'Fellow of CITN with 18+ years advising multinational and local corporations on FIRS, LIRS, and cross-border tax compliance.',
  },
  chidinma: {
    name: 'Chidinma Okafor',
    role: 'Head of Regulatory Affairs & CAC Advisory',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&q=80',
    bio: 'Specialist in CAMA 2020 filings, annual returns, corporate restructuring, and governance compliance across Nigerian industries.',
  },
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'nigeria-tax-reform-bills-business-guide-2026',
    title: 'The New Nigerian Tax Reform Bills: Strategic Impact on Corporate Filings & Payroll in 2026',
    excerpt: 'A comprehensive briefing on the Presidential Fiscal Policy and Tax Reform Committee proposals, corporate income tax harmonization, and what employers must prepare for.',
    category: 'Tax & Regulatory',
    readTime: '7 min read',
    publishedAt: 'Nov 12, 2026',
    author: AUTHORS.babatunde,
    featured: true,
    tags: ['Tax Reform', 'FIRS', 'LIRS', 'CIT', 'PAYE', 'Fiscal Policy'],
    content: `
## Executive Overview

The sweeping fiscal policy and tax reform bills before the National Assembly represent the most comprehensive restructuring of Nigeria's tax architecture since the introduction of the Companies Income Tax Act (CITA) and Personal Income Tax Act (PITA).

For business owners, chief financial officers, and human resources leaders, navigating these reforms is not merely a bookkeeping exercise—it is a critical test of corporate defensibility and capital efficiency.

---

## 1. The Single Tax Agency Paradigm (The Nigeria Revenue Service)

A cornerstone of the reform is the transition of the Federal Inland Revenue Service (FIRS) into the **Nigeria Revenue Service (NRS)**, consolidating fragmented statutory levies into a unified, technology-driven collection system:

- **Eradication of Multiple Sub-National Nuisance Taxes**: Over 60 disparate state and local government levies will be compressed into a streamlined schedule of primary revenue streams.
- **Unified Statutory Audit Protocols**: Joint audit frameworks will replace redundant, adversarial inspections from multiple federal and state taskforces.

> [!IMPORTANT]
> **Defensibility Rule**: Organizations operating across multiple states (e.g., headquarters in Lagos with logistics hubs in Ogun, Rivers, and Kano) must ensure their state PAYE allocation schedules strictly match staff residential status to prevent double-assessment penalties under the harmonized regime.

---

## 2. Threshold Adjustments for Small & Mid-Sized Businesses

The proposed reforms introduce aggressive tax relief for micro, small, and medium enterprises (MSMEs):

| Business Classification | Annual Turnover Threshold | Proposed CIT Rate |
| :--- | :--- | :--- |
| **Small Enterprises** | Up to ₦50,000,000 | **0.0%** (Full Exemption) |
| **Mid-Tier Businesses** | ₦50,000,001 to ₦200,000,000 | **20.0%** (Reduced Bracket) |
| **Large Corporations** | Above ₦200,000,000 | **25.0%** (Standard Corporate Rate) |

This relief allows scaling enterprises to reinvest retained capital into talent acquisition, operational tooling, and regional expansion without punitive early-stage tax drags.

---

## 3. PAYE Bracket Restructuring & Employee Disposable Income

Under the revised Personal Income Tax provisions, the lowest earning workforce cohorts benefit from increased tax-free thresholds, while the top brackets are recalibrated to promote fiscal equity:

- **Minimum Wage Exemption**: Workers earning the statutory national minimum wage or less are entirely exempt from PAYE withholding.
- **Consolidated Relief Allowance (CRA) Modernization**: CRA formulas are aligned with cost-of-living indices, requiring automated payroll engines to update their deduction logic.
- **Digital Platform & Remote Work Withholding**: Clarifies remittance rules for Nigerian remote workers contracted by foreign or decentralized entities.

---

## 4. Key Action Items for Business Leaders

1. **Audit Your Current Payroll Logic**: Verify that your payroll software or spreadsheet engines accurately apply the mandatory 8% employee and 10% employer PenCom contributions before deriving taxable income.
2. **Review Annual Form H1 Filing Deadlines**: January 31 remains the non-negotiable statutory deadline for filing employer annual returns with State Internal Revenue Services (such as LIRS and OGIRS).
3. **Transition to Digital Compliance Records**: Paper-based tax deduction cards and physical receipts are rapidly being phased out by state portals. Maintain cloud-persisted payroll ledgers with instantaneous audit trail retrieval.

---

## How Trustline Can Assist

At Trustline Professional Services, our tax and HR advisory desks handle end-to-end statutory registrations, monthly PAYE computations, PenCom remittances, and annual tax clearance certificates (TCC) so you can scale with complete institutional peace of mind.
    `,
  },
  {
    slug: 'pencom-audit-readiness-checklist-employers',
    title: 'Surviving a PenCom Compliance Audit: The Complete 6-Point Employer Checklist',
    excerpt: 'PenCom compliance officers are actively inspecting corporate employers across Lagos and Abuja. Here is how to ensure your pension remittances withstand regulatory scrutiny.',
    category: 'Payroll & Pensions',
    readTime: '5 min read',
    publishedAt: 'Nov 8, 2026',
    author: AUTHORS.adeola,
    featured: false,
    tags: ['PenCom', 'Pension Reform Act', 'RSA', 'PFA', 'Compliance Audit'],
    content: `
## Why PenCom Compliance Has Intensified

Under the Pension Reform Act (PRA) 2014, any organization employing **three (3) or more persons** is legally mandated to implement the Contributory Pension Scheme (CPS).

The National Pension Commission (PenCom), together with designated recovery agents, has dramatically stepped up corporate audits. Employers found in default face mandatory statutory interest charges of **at least 2.0% per month** on all unpaid remittances.

---

## The 6-Point Audit Checklist

### 1. Mandatory Remittance Rate Verification
- **Employee Deduction**: Minimum 8.0% of monthly emoluments (Basic Salary + Housing Allowance + Transport Allowance).
- **Employer Contribution**: Minimum 10.0% of monthly emoluments.
- **Combined Monthly Remittance**: Minimum 18.0%.

### 2. The 7-Day Statutory Timeline Rule
Remittances must be transferred to the Pension Fund Custodian (PFC) designated by the employee's Pension Fund Administrator (PFA) **not later than 7 working days** after the payment of salaries.

### 3. Valid Retirement Savings Account (RSA) PINs
Ensure that every onboarding staff member provides an authenticated RSA PIN issued by a licensed PFA. Avoid holding deductions in generic escrow accounts without an allocated PIN.

### 4. Mandatory Group Life Assurance (GLA) Policy
Section 4(5) of the PRA 2014 requires employers to maintain a Group Life Assurance policy for all employees for a minimum of **three times their annual total emoluments**.
- Failure to maintain an active GLA policy is one of the quickest triggers for an audit penalty notice.

### 5. Annual PenCom Compliance Certificate
A valid PenCom Compliance Certificate is mandatory if your firm intends to:
- Bid for federal or state government contracts.
- Obtain corporate loans from financial institutions.
- Secure business permits or expatriate quotas.

### 6. Transparent Reconciliation Schedules
Maintain signed monthly payroll sheets showing gross earnings, breakdown of statutory deductions, and corresponding bank deposit slips or NIBSS payment receipts.
    `,
  },
  {
    slug: 'nigerian-labour-act-leave-entitlements-explained',
    title: 'Navigating Annual, Sick, and Maternity Leave Under the Nigerian Labour Act',
    excerpt: 'A practical legal breakdown of statutory employee leave entitlements, liquidation rules, and how to avoid costly wrongful termination and breach-of-contract disputes.',
    category: 'HR & Workforce',
    readTime: '6 min read',
    publishedAt: 'Nov 3, 2026',
    author: AUTHORS.adeola,
    featured: false,
    tags: ['Labour Act', 'Annual Leave', 'Maternity', 'Statutory Rights', 'HR Policy'],
    content: `
## The Legal Foundation

Employment contracts in Nigeria are governed by the **Labour Act (Cap L1, LFN 2004)**, statutory enactments, and relevant judicial pronouncements of the National Industrial Court of Nigeria (NICN).

A common source of industrial friction is the misapplication of statutory leave provisions, particularly around holiday forfeiture and sick leave certification.

---

## 1. Annual Leave Entitlement (Section 18)
- Every employee who has completed 12 months of continuous service is entitled to an annual holiday with full pay of at least **6 working days** (for junior workers) and conventionally **15 to 20 working days** for management and professional staff under standard corporate contracts.
- **Prohibition on Cash in Lieu**: The Labour Act explicitly forbids contracting out of holiday rights. An employer cannot mandate an employee to forfeit annual leave in exchange for wages, except upon termination of employment.

---

## 2. Sick Leave & Medical Proof (Section 16)
- An employee is entitled to paid sick leave up to **12 working days in a calendar year**, contingent upon producing a medical certificate issued by a registered medical practitioner.

---

## 3. Maternity Leave Provisions
- Female employees are entitled to at least **12 weeks of maternity leave** (typically 6 weeks before and 6 weeks after delivery).
- If the employee has been continuously employed for at least six months, she is entitled to receive not less than **50% of her normal basic wages** during the leave period (many institutional employers enhance this to 100% full pay).
- **Nursing Intervals**: Employers must grant two 30-minute intervals per working day to nursing mothers for childcare.
    `,
  },
  {
    slug: 'cama-2020-annual-returns-cac-penalties',
    title: 'CAMA 2020 Annual Returns: Avoiding CAC Status Deactivation and Heavy Fines',
    excerpt: 'The Corporate Affairs Commission has begun striking inactive entities off the corporate registry. Learn how to maintain active legal standing and satisfy statutory filing criteria.',
    category: 'Corporate Governance',
    readTime: '5 min read',
    publishedAt: 'Oct 28, 2026',
    author: AUTHORS.chidinma,
    featured: false,
    tags: ['CAMA 2020', 'CAC', 'Annual Returns', 'Company Secretarial', 'Governance'],
    content: `
## The CAC Compliance Crackdown

The Corporate Affairs Commission (CAC) has initiated an unprecedented enforcement drive, publishing lists of over 100,000 corporate entities flagged for delisting due to non-filing of statutory Annual Returns.

Under the **Companies and Allied Matters Act (CAMA) 2020**, filing annual returns is not an elective formality—it is a non-negotiable legal condition for preserving a company's corporate existence.

---

## When Are Annual Returns Due?
1. **Newly Incorporated Companies**: Must file their first annual returns not later than **18 months** after the date of incorporation.
2. **Existing Companies**: Must file every subsequent year, within **42 days** after the annual general meeting (AGM) for the fiscal year.

---

## Consequences of Non-Compliance
- **"Inactive" Status on the CAC Public Portal**: Banks, regulatory agencies, and prospective enterprise clients routinely verify CAC status before executing contracts or renewing credit facilities.
- **Accruing Daily Fines**: Daily default penalties apply to both the corporate entity and individual directors.
- **Inability to File Changes**: CAC automatically locks filing portals for companies in default until all outstanding historical returns and late penalty fees are fully resolved.
    `,
  },
  {
    slug: 'ndpa-2023-employee-data-privacy-nigeria',
    title: 'The Nigeria Data Protection Act 2023: What HR Departments Must Know About Employee Data',
    excerpt: 'The NDPA 2023 transforms how Nigerian companies handle staff CVs, medical records, and biometric clock-in logs. Discover your legal obligations as a data controller.',
    category: 'Legal & Privacy',
    readTime: '6 min read',
    publishedAt: 'Oct 22, 2026',
    author: AUTHORS.babatunde,
    featured: false,
    tags: ['NDPA 2023', 'Data Privacy', 'NDPC', 'Employee Records', 'HR Compliance'],
    content: `
## A New Era of Data Governance in Nigeria

Enacted into law by President Bola Ahmed Tinubu, the **Nigeria Data Protection Act (NDPA) 2023** establishes a comprehensive legal framework for the protection of personal data across the federation, overseen by the Nigeria Data Protection Commission (NDPC).

Many organizations mistakenly assume that data protection laws only concern external customer records. In reality, **employee and applicant records represent some of the most sensitive data a company holds**.

---

## 4 Fundamental Compliance Rules for HR Teams

### 1. Lawful Basis for Processing Staff Data
Every HR data collection—from employment applications to fingerprint clock-ins—must be anchored on a recognized lawful basis:
- **Performance of Contract**: Managing payroll, pension enrollment, and salary disbursement.
- **Legal Obligation**: Complying with FIRS, LIRS, PenCom, and NHF reporting.
- **Explicit Consent**: Where sensitive personal data (e.g. medical history or biometric information) is handled beyond statutory minimums.

### 2. Transparency & Staff Privacy Notices
Every employee must be provided with an accessible **Employee Privacy Notice** detailing:
- What categories of personal data are collected.
- Who that data is shared with (e.g. health insurance HMOs, PFAs, tax authorities).
- How long employee data is retained following resignation or termination.

### 3. Third-Party Vendor Due Diligence
If you use third-party cloud software for payroll calculation or applicant tracking, you must have a formal **Data Processing Agreement (DPA)** ensuring the software complies with NDPA 2023 data security safeguards.

### 4. Cross-Border Data Transfers
Transfers of Nigerian employee data to offshore parent servers (such as foreign HRIS or cloud platforms) must satisfy the adequacy criteria established under Sections 41-43 of the Act.
    `,
  },
  {
    slug: 'salary-structuring-tax-optimization-lagos',
    title: 'Optimizing Executive Salary Structures for PAYE Efficiency in Lagos & Ogun States',
    excerpt: 'How leading Nigerian enterprises legitimately optimize total compensation packages through non-taxable allowances, statutory reliefs, and voluntary pension schemes.',
    category: 'Payroll & Pensions',
    readTime: '7 min read',
    publishedAt: 'Oct 15, 2026',
    author: AUTHORS.babatunde,
    featured: false,
    tags: ['Salary Structuring', 'PAYE', 'Tax Optimization', 'LIRS', 'Executive Pay'],
    content: `
## Navigating Statutory Relief Legally

In competitive talent markets like Lagos, attracting top executive leadership requires compelling take-home pay structures. However, arbitrary compensation drafting often causes undue tax drag or triggers audits from State Internal Revenue Services.

Legitimate salary optimization operates within the exact provisions of the **Personal Income Tax Act (PITA)** and relevant state revenue service regulations.

---

## The Core Building Blocks of a Compliant Compensation Package

### 1. Consolidated Relief Allowance (CRA) Optimization
Under the Sixth Schedule of PITA, every individual is entitled to a Consolidated Relief Allowance computed as:
$$\\text{CRA} = \\text{Higher of } (₦200,000 \\text{ or } 1\\% \\text{ of Gross Income}) + 20\\% \\text{ of Gross Income}$$

### 2. Tax-Exempt Statutory Deductions
Ensure that all statutory allowances are deducted from gross income **prior to** calculating taxable pay:
- **National Housing Fund (NHF)**: 2.5% of basic salary.
- **National Health Insurance Scheme (NHIS)**: Qualified employee health contributions.
- **National Pension Scheme**: 8% mandatory employee deduction.
- **Voluntary Pension Contributions (VPC)**: Subject to statutory retention timelines to avoid early-withdrawal clawbacks.

### 3. Reimbursable Business Expenses
Legitimate operational expenses incurred wholly, exclusively, necessarily, and reasonably in the performance of official duties (such as client entertainment, travel, and logistics) should be processed via dedicated expense vouchers rather than lumped into gross taxable salary.
    `,
  },
];

export function getAllPosts(): BlogPost[] {
  return BLOG_POSTS.map((p) => ({ ...p, status: p.status || 'Published' }));
}

export function getFeaturedPost(posts: BlogPost[] = BLOG_POSTS): BlogPost {
  return posts.find((p) => p.featured) || posts[0];
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getRelatedPosts(currentSlug: string, category: string, limit: number = 3, posts: BlogPost[] = BLOG_POSTS): BlogPost[] {
  return posts.filter((p) => p.slug !== currentSlug && p.category === category && (p.status || 'Published') === 'Published').slice(0, limit);
}

const BLOG_STORAGE_KEYS = {
  POSTS: 'trustline_blog_posts',
  SUBSCRIBERS: 'trustline_blog_subscribers',
  CONSULTATIONS: 'trustline_consultation_leads',
};

const SEED_SUBSCRIBERS: NewsletterSubscriber[] = [
  { id: 'sub_01', email: 'cfo@apexlogistics.ng', subscribedAt: '2026-11-01T10:15:00Z' },
  { id: 'sub_02', email: 'people@payflownigeria.com', subscribedAt: '2026-11-08T14:40:00Z' },
  { id: 'sub_03', email: 'legal@lagosmaritime.ng', subscribedAt: '2026-11-12T09:05:00Z' },
];

const SEED_CONSULTATIONS: ConsultationLead[] = [
  {
    id: 'con_01',
    name: 'Tunde Bakare',
    email: 't.bakare@victoriahealth.ng',
    company: 'Victoria Island Diagnostics Ltd',
    phone: '+234 802 555 1900',
    service: 'People Shield™ Compliance Audit',
    headcount: '50 - 150 staff',
    message: 'Need a full PenCom & LIRS PAYE reconciliation audit before Q1 statutory returns.',
    status: 'Scheduled',
    createdAt: '2026-11-10T11:30:00Z',
  },
  {
    id: 'con_02',
    name: 'Ngozi Eze',
    email: 'ngozi@krestfintech.ng',
    company: 'Krest Microfinance Solutions',
    phone: '+234 818 441 2201',
    service: 'Executive Search (CFO)',
    headcount: '25 - 50 staff',
    message: 'Hiring a Chartered Accountant / CFO with CBN fintech reporting experience.',
    status: 'New',
    createdAt: '2026-11-14T16:10:00Z',
  },
];

export const BlogStore = {
  getPosts(includeDrafts: boolean = false): BlogPost[] {
    if (typeof window === 'undefined') {
      const defaults = getAllPosts();
      return includeDrafts ? defaults : defaults.filter((p) => p.status !== 'Draft');
    }
    try {
      const raw = localStorage.getItem(BLOG_STORAGE_KEYS.POSTS);
      let posts: BlogPost[] = raw ? JSON.parse(raw) : [];
      if (!posts.length) {
        posts = getAllPosts();
        localStorage.setItem(BLOG_STORAGE_KEYS.POSTS, JSON.stringify(posts));
      }
      const normalized = posts.map((p) => ({ ...p, status: p.status || 'Published' as const }));
      return includeDrafts ? normalized : normalized.filter((p) => p.status === 'Published');
    } catch {
      return getAllPosts();
    }
  },

  getPostBySlug(slug: string): BlogPost | undefined {
    return this.getPosts(true).find((p) => p.slug === slug);
  },

  savePost(post: BlogPost): BlogPost[] {
    const current = this.getPosts(true);
    const idx = current.findIndex((p) => p.slug === post.slug);
    let updated: BlogPost[];
    if (idx >= 0) {
      updated = current.map((p, i) => (i === idx ? post : p));
    } else {
      updated = [post, ...current];
    }
    if (post.featured) {
      updated = updated.map((p) => ({ ...p, featured: p.slug === post.slug }));
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem(BLOG_STORAGE_KEYS.POSTS, JSON.stringify(updated));
      fetch('/api/admin/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
      }).catch(() => {});
    }
    return updated;
  },

  deletePost(slug: string): BlogPost[] {
    const updated = this.getPosts(true).filter((p) => p.slug !== slug);
    if (typeof window !== 'undefined') {
      localStorage.setItem(BLOG_STORAGE_KEYS.POSTS, JSON.stringify(updated));
      fetch(`/api/admin/blog?slug=${encodeURIComponent(slug)}`, {
        method: 'DELETE',
      }).catch(() => {});
    }
    return updated;
  },

  setFeaturedPost(slug: string): BlogPost[] {
    const updated = this.getPosts(true).map((p) => ({
      ...p,
      featured: p.slug === slug,
    }));
    if (typeof window !== 'undefined') {
      localStorage.setItem(BLOG_STORAGE_KEYS.POSTS, JSON.stringify(updated));
    }
    return updated;
  },

  getSubscribers(): NewsletterSubscriber[] {
    if (typeof window === 'undefined') return SEED_SUBSCRIBERS;
    try {
      const raw = localStorage.getItem(BLOG_STORAGE_KEYS.SUBSCRIBERS);
      if (!raw) {
        localStorage.setItem(BLOG_STORAGE_KEYS.SUBSCRIBERS, JSON.stringify(SEED_SUBSCRIBERS));
        return SEED_SUBSCRIBERS;
      }
      return JSON.parse(raw);
    } catch {
      return SEED_SUBSCRIBERS;
    }
  },

  addSubscriber(email: string): NewsletterSubscriber[] {
    const clean = email.toLowerCase().trim();
    const list = this.getSubscribers();
    if (list.some((s) => s.email === clean)) return list;
    const next: NewsletterSubscriber[] = [
      { id: `sub_${Date.now()}`, email: clean, subscribedAt: new Date().toISOString() },
      ...list,
    ];
    if (typeof window !== 'undefined') {
      localStorage.setItem(BLOG_STORAGE_KEYS.SUBSCRIBERS, JSON.stringify(next));
    }
    return next;
  },

  getConsultations(): ConsultationLead[] {
    if (typeof window === 'undefined') return SEED_CONSULTATIONS;
    try {
      const raw = localStorage.getItem(BLOG_STORAGE_KEYS.CONSULTATIONS);
      if (!raw) {
        localStorage.setItem(BLOG_STORAGE_KEYS.CONSULTATIONS, JSON.stringify(SEED_CONSULTATIONS));
        return SEED_CONSULTATIONS;
      }
      return JSON.parse(raw);
    } catch {
      return SEED_CONSULTATIONS;
    }
  },

  updateConsultationStatus(id: string, status: ConsultationLead['status']): ConsultationLead[] {
    const next = this.getConsultations().map((c) => (c.id === id ? { ...c, status } : c));
    if (typeof window !== 'undefined') {
      localStorage.setItem(BLOG_STORAGE_KEYS.CONSULTATIONS, JSON.stringify(next));
      fetch('/api/admin/backoffice', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entity: 'consultation', id, status }),
      }).catch(() => {});
    }
    return next;
  },
};
