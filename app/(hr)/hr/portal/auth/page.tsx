'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  User,
  Mail,
  Lock,
  Globe,
  ArrowRight,
  ShieldCheck,
  Building,
  CheckCircle2,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import {
  EmployeeStore,
  HrStore,
  sanitizeSubdomain,
} from '@/lib/hr-center';

function EmployeeAuthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const companyQuery = searchParams.get('company') || '';

  const [email, setEmail] = useState('');
  const [subdomain, setSubdomain] = useState(companyQuery || 'apex');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = EmployeeStore.login(email, subdomain);
      if (!res.success) {
        setError(res.error || 'Login failed. Check your email or company subdomain.');
        setLoading(false);
        return;
      }

      router.push(`/hr/portal?company=${subdomain}`);
    } catch (err: any) {
      setError(err?.message || 'Authentication error.');
    } finally {
      setLoading(false);
    }
  };

  // Quick Demo Autofill
  const handleDemoFill = () => {
    setEmail('hr@apexlogistics.ng');
    setSubdomain('apex');
    setPassword('demo123');
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Lighting Elements */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-96 h-96 rounded-full bg-brand-gold/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-trust-blue/10 blur-3xl" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Employee Self-Service Portal
        </div>
        <h2 className="text-3xl font-display font-bold text-trust-blue">
          Workforce Sign In
        </h2>
        <p className="text-xs text-trust-blue/70 max-w-sm mx-auto">
          Access your personal payslips, clock in, review agreements, and manage leave balances.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4 sm:px-0">
        <div className="relative overflow-hidden rounded-3xl border border-white/80 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,51,102,0.1)] bg-white/80 backdrop-blur-xl space-y-5">
          <GlassOverlay variant="light" withRefraction={true} />

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold uppercase tracking-wider text-trust-blue mb-1">
                Company Subdomain
              </label>
              <div className="flex items-center rounded-xl border border-border-grey bg-white/90 overflow-hidden shadow-inner px-3 py-2">
                <Globe className="w-4 h-4 text-trust-blue/40 mr-2 shrink-0" />
                <input
                  type="text"
                  required
                  placeholder="e.g. apex"
                  value={subdomain}
                  onChange={(e) => setSubdomain(sanitizeSubdomain(e.target.value))}
                  className="w-full bg-transparent font-semibold text-trust-blue focus:outline-none"
                />
                <span className="text-trust-blue/50 font-medium select-none text-[11px] whitespace-nowrap">
                  .trustlineprofessional.com
                </span>
              </div>
            </div>

            <div>
              <label htmlFor="portal-login-email" className="block font-semibold uppercase tracking-wider text-trust-blue mb-1">
                Your Work Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-trust-blue/40" />
                <input
                  id="portal-login-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  spellCheck={false}
                  required
                  placeholder="name@company.ng"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue shadow-inner"
                />
              </div>
            </div>

            <div>
              <label htmlFor="portal-login-password" className="block font-semibold uppercase tracking-wider text-trust-blue mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-trust-blue/40" />
                <input
                  id="portal-login-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border-grey text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue shadow-inner"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 rounded-xl bg-trust-blue text-white font-semibold flex items-center justify-center gap-2 shadow-md hover:bg-trust-blue/90 transition-all text-xs"
            >
              {loading ? (
                <span>Verifying credentials...</span>
              ) : (
                <>
                  <span>Sign In to Employee Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Prospect Sandbox Preview Helper */}
          <div className="pt-2 border-t border-border-grey/50 text-center">
            <button
              type="button"
              onClick={handleDemoFill}
              className="text-[11px] font-semibold text-brand-gold hover:underline"
            >
              Load Prospect Sandbox Staff (Apex Logistics Sample) →
            </button>
          </div>

          <div className="text-center pt-2">
            <Link
              href="/hr"
              className="text-xs text-trust-blue/70 hover:text-trust-blue underline"
            >
              Are you an employer? Switch to HR Admin Portal →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EmployeeAuthPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="w-6 h-6 border-2 border-trust-blue border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <EmployeeAuthContent />
    </Suspense>
  );
}

