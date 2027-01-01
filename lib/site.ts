export const SITE_NAME = 'Trustline Professional Services Ltd';

/** Primary domain contact — update NEXT_PUBLIC_SITE_URL in production for accurate OG URLs */
export const CONTACT_EMAIL = 'support@trustlineprofessional.com';
export const DPO_EMAIL = 'dpo@trustlineprofessional.com';

export const PHONE_DISPLAY = '+234 706 686 8867';
export const PHONE_E164 = '2347066868867';

export const WHATSAPP_PREFILL_MESSAGE =
  "Hello Trustline, I'd like to discuss Tax Advisory, HR Architecture, or Recruitment for my organization.";

export function getWhatsAppUrl(message: string = WHATSAPP_PREFILL_MESSAGE): string {
  return `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(message)}`;
}

export function getEmployerWhatsAppUrl(): string {
  return getWhatsAppUrl(
    "Hello Trustline, I'm an employer looking to engage your team on Tax Compliance, HR Systems, People Shield, or Leadership Hiring."
  );
}

export function getJobSeekerWhatsAppUrl(): string {
  return getWhatsAppUrl(
    "Hello Trustline Talent Team, I'm a Finance, HR, or Operations professional interested in submitting my profile to your vetted candidate network."
  );
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://trustlineprofessional.com';

/**
 * Resolves a marketing path back to the root domain when a user is currently
 * browsing inside a multi-tenant company subdomain (e.g. apex.trustlineprofessional.com).
 */
export function getMainSiteUrl(path: string = '/'): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (typeof window === 'undefined') {
    return normalizedPath;
  }
  const hostname = window.location.hostname.toLowerCase();
  if (hostname === 'trustlineprofessional.com' || hostname === 'www.trustlineprofessional.com' || hostname === 'localhost' || hostname === '127.0.0.1') {
    return normalizedPath;
  }
  if (hostname.endsWith('.trustlineprofessional.com')) {
    return `${SITE_URL.replace(/\/$/, '')}${normalizedPath}`;
  }
  if (hostname.endsWith('.localhost')) {
    const port = window.location.port ? `:${window.location.port}` : '';
    return `${window.location.protocol}//localhost${port}${normalizedPath}`;
  }
  return normalizedPath;
}

/** Corporate registration, leadership, and statutory licensing disclosures */
export interface FirmCredentialsProfile {
  legalName: string;
  rcNumber: string;
  leadPrincipal: string;
  leadPrincipalTitle: string;
  registeredOffice: string;
  operationsHub: string;
  streetAddress: string;
  citnLicence: string;
  cipmLicence: string;
  recruiterLicence: string;
}

export const DEFAULT_FIRM_CREDENTIALS: FirmCredentialsProfile = {
  legalName: 'Trustline Professional Services Ltd',
  rcNumber: 'RC 9398960',
  leadPrincipal: 'Eniola Ayo-Fagbuyi',
  leadPrincipalTitle: 'Founder & Principal Strategist (Human Capital, Tax & Governance)',
  registeredOffice: 'Ogun State, Nigeria',
  operationsHub: 'Lagos State, Nigeria (Serving clients nationwide)',
  streetAddress: 'Operational Desk: Lagos & Ogun State, Nigeria (Full physical office address furnished upon engagement scheduling)',
  citnLicence: 'Chartered Tax Practitioner Coordination (Credential ID verified on engagement pack)',
  cipmLicence: 'CIPM HR Governance Practice Standards (Practitioner ID furnished on request)',
  recruiterLicence: 'Nigerian Labour & Recruitment Compliance Framework (Verified on client mandate)',
};

const FIRM_PROFILE_STORAGE_KEY = 'trustline_firm_credentials_profile';

export const FirmProfileStore = {
  getProfile(): FirmCredentialsProfile {
    if (typeof window === 'undefined') return DEFAULT_FIRM_CREDENTIALS;
    try {
      const raw = localStorage.getItem(FIRM_PROFILE_STORAGE_KEY);
      if (!raw) return DEFAULT_FIRM_CREDENTIALS;
      return { ...DEFAULT_FIRM_CREDENTIALS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_FIRM_CREDENTIALS;
    }
  },
  saveProfile(profile: FirmCredentialsProfile): FirmCredentialsProfile {
    const merged = { ...DEFAULT_FIRM_CREDENTIALS, ...profile };
    if (typeof window !== 'undefined') {
      localStorage.setItem(FIRM_PROFILE_STORAGE_KEY, JSON.stringify(merged));
    }
    return merged;
  },
};

/** Google Preferred Source Configuration */
export const GOOGLE_PREFERRED_CONFIG = {
  searchQueryUrl: 'https://www.google.com/search?q=site%3Atrustlineprofessional.com+HR+tax+payroll+compliance+Nigeria',
  googleNewsFollowUrl: 'https://news.google.com/publications/trustline-professional-services',
  siteDomain: 'trustlineprofessional.com',
};

/**
 * Hero Media Configuration
 */
export const HERO_MEDIA_CONFIG = {
  type: 'interactive' as 'interactive' | 'video' | 'gif',
  videoSrc: '/videos/hero-trustline.mp4',
  posterSrc: '/images/hero-poster.png',
  gifSrc: '/images/hero-preview.gif',
  badge: 'Live Workforce & Compliance Engine',
};
