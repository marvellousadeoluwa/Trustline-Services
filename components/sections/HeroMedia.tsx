'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Calculator,
  ShieldCheck,
  ArrowRight,
  MapPin,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { HERO_MEDIA_CONFIG } from '@/lib/site';
import { calculateNigerianPayroll } from '@/lib/hr-center';

const SALARY_PRESETS = [
  { label: '₦250k', value: 250000 },
  { label: '₦650k', value: 650000 },
  { label: '₦1.5M', value: 1500000 },
  { label: '₦3.0M', value: 3000000 },
];

const TAX_STATES = [
  'Lagos (LIRS)',
  'Abuja (FCT-IRS)',
  'Ogun (OGIRS)',
  'Rivers (RIRS)',
];

function formatNGN(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function HeroMedia() {
  const config = HERO_MEDIA_CONFIG || {
    type: 'interactive',
    videoSrc: '/videos/hero-trustline.mp4',
    posterSrc: '/images/hero-poster.png',
    gifSrc: '/images/hero-preview.gif',
    badge: 'Live Statutory Payroll Engine',
  };

  const [videoError, setVideoError] = useState(false);
  const [grossSalary, setGrossSalary] = useState<number>(650000);
  const [salaryInput, setSalaryInput] = useState<string>('650000');
  const [taxState, setTaxState] = useState<string>('Lagos (LIRS)');

  const payroll = useMemo(() => calculateNigerianPayroll(grossSalary), [grossSalary]);

  const handleSalaryChange = (raw: string) => {
    const digitsOnly = raw.replace(/[^0-9]/g, '');
    setSalaryInput(digitsOnly);
    const num = Number(digitsOnly);
    setGrossSalary(Number.isFinite(num) ? Math.min(num, 100000000) : 0);
  };

  const applyPreset = (val: number) => {
    setGrossSalary(val);
    setSalaryInput(String(val));
  };

  // Video Mode
  if (config.type === 'video' && !videoError) {
    return (
      <div className="relative rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden">
        <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-900 flex items-center justify-center">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={config.posterSrc}
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover"
          >
            <source src={config.videoSrc} type="video/mp4" />
            <source src={config.videoSrc.replace('.mp4', '.webm')} type="video/webm" />
          </video>
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-slate-900/70 backdrop-blur-md text-[11px] font-semibold text-white/90 border border-white/10">
            Trustline Engine
          </div>
        </div>
      </div>
    );
  }

  // GIF Mode
  if (config.type === 'gif') {
    return (
      <div className="relative rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden">
        <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center">
          <img
            src={config.gifSrc}
            alt="Trustline HR & Compliance Infrastructure"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
      </div>
    );
  }

  // Interactive Nigerian PAYE & Pension Quick-Calculator
  return (
    <div className="relative rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_18px_48px_rgba(0,51,102,0.09)] w-full overflow-hidden">
      {/* Subtle decorative corner glow */}
      <div className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-brand-gold/10 blur-2xl" />

      {/* Header */}
      <div className="relative z-10 flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-trust-blue flex items-center justify-center text-brand-gold shadow-sm flex-shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display font-bold text-sm sm:text-base text-trust-blue leading-tight">
              PAYE &amp; PenCom Quick-Calculator
            </h2>
            <p className="text-[11px] text-slate-500 mt-0.5">
              PITA Graduated Bands • CRA • PRA 2014 (8% + 10%)
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-700 flex-shrink-0">
          <Sparkles className="w-3 h-3" />
          Live Engine
        </span>
      </div>

      {/* Interactive Inputs */}
      <div className="relative z-10 pt-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          {/* Monthly Gross Input */}
          <div className="sm:col-span-7 space-y-1.5">
            <label
              htmlFor="hero-gross-salary"
              className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
            >
              Monthly Gross Salary (₦)
            </label>
            <div className="relative flex items-center rounded-xl border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:border-trust-blue focus-within:ring-2 focus-within:ring-trust-blue/15 transition-all">
              <span className="pl-3.5 pr-1.5 text-sm font-bold text-trust-blue select-none">₦</span>
              <input
                id="hero-gross-salary"
                type="text"
                inputMode="numeric"
                value={salaryInput}
                onChange={(e) => handleSalaryChange(e.target.value)}
                placeholder="650000"
                className="w-full py-2.5 pr-3 bg-transparent font-mono font-bold text-sm text-trust-blue focus:outline-none"
              />
            </div>
          </div>

          {/* State Jurisdiction Selector */}
          <div className="sm:col-span-5 space-y-1.5">
            <label
              htmlFor="hero-tax-state"
              className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
            >
              Tax Jurisdiction
            </label>
            <div className="relative flex items-center rounded-xl border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:border-trust-blue transition-all">
              <MapPin className="w-3.5 h-3.5 text-brand-gold ml-3 flex-shrink-0" />
              <select
                id="hero-tax-state"
                value={taxState}
                onChange={(e) => setTaxState(e.target.value)}
                className="w-full py-2.5 pl-2 pr-3 bg-transparent text-xs font-semibold text-trust-blue focus:outline-none cursor-pointer"
              >
                {TAX_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Preset Salary Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-medium text-slate-400 mr-1">Try:</span>
          {SALARY_PRESETS.map((preset) => {
            const active = grossSalary === preset.value;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => applyPreset(preset.value)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                  active
                    ? 'bg-trust-blue text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-trust-blue'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {/* Net Pay Hero Result Banner */}
        <motion.div
          key={grossSalary}
          initial={{ opacity: 0.7, y: 2 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="rounded-2xl bg-gradient-to-br from-trust-blue to-[#002244] p-4 text-white shadow-md flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/70">
              Defensible Net Take-Home Pay
            </p>
            <p className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mt-0.5 truncate">
              {formatNGN(payroll.netPay)}
            </p>
            <p className="text-[11px] text-brand-gold font-medium mt-0.5 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 flex-shrink-0" />
              Audit-ready for {taxState}
            </p>
          </div>

          <div className="text-right flex-shrink-0 bg-white/10 border border-white/15 rounded-xl px-3 py-2">
            <p className="text-[10px] text-white/70 uppercase font-semibold">Employer Cost</p>
            <p className="font-mono font-bold text-xs sm:text-sm text-brand-gold mt-0.5">
              {formatNGN(payroll.grossMonthly + payroll.employerPension)}
            </p>
            <p className="text-[10px] text-white/60">incl. 10% PenCom</p>
          </div>
        </motion.div>

        {/* 2x2 Statutory Deductions Breakdown */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Monthly PAYE (PITA)
            </p>
            <p className="font-mono font-bold text-sm text-trust-blue mt-0.5">
              {formatNGN(payroll.monthlyPaye)}
            </p>
            <p className="text-[10px] text-slate-400">After CRA &amp; reliefs</p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Employee Pension (8%)
            </p>
            <p className="font-mono font-bold text-sm text-trust-blue mt-0.5">
              {formatNGN(payroll.employeePension)}
            </p>
            <p className="text-[10px] text-slate-400">Tax-exempt RSA deduction</p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Employer Pension (10%)
            </p>
            <p className="font-mono font-bold text-sm text-emerald-700 mt-0.5">
              +{formatNGN(payroll.employerPension)}
            </p>
            <p className="text-[10px] text-slate-400">PRA 2014 statutory match</p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              NHF Remittance
            </p>
            <p className="font-mono font-bold text-sm text-trust-blue mt-0.5">
              {formatNGN(payroll.nhf)}
            </p>
            <p className="text-[10px] text-slate-400">Federal Mortgage Bank</p>
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div className="relative z-10 mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px]">
        <span className="flex items-center gap-1.5 text-slate-500 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
          <span>Automate monthly schedules for all staff</span>
        </span>
        <Link
          href="/hr/auth"
          className="text-trust-blue font-bold hover:text-brand-gold transition-colors inline-flex items-center gap-1 flex-shrink-0"
        >
          <span>Run Full Payroll</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}
