'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { getEmployerWhatsAppUrl, getJobSeekerWhatsAppUrl } from '@/lib/site';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { ArrowRight, Building2, UserCheck, Phone } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Initial Briefing',
    description: 'Reach us via WhatsApp or email across tax, HR systems, or leadership hiring. Share your headcount, goals, and timeline.',
  },
  {
    number: '02',
    title: 'Diagnostic & Scoping',
    description: 'We review payroll schedules, PITA PAYE remittances, HR policies, or role mandates to identify compliance gaps and priorities.',
  },
  {
    number: '03',
    title: 'Clear Commercial Scope',
    description: 'Receive a transparent statement of work and fixed fee structure covering your exact tax, HR, or recruitment deliverables.',
  },
  {
    number: '04',
    title: 'Execution & Archival',
    description: 'We build compliant HR frameworks, file defensible tax schedules, or place vetted leaders—archived cleanly in your HR Center.',
  },
];

export default function HowItWorks() {
  return (
    <Section id="how-it-works" background="white" spacing="lg" className="bg-white py-20 lg:py-28 border-b border-slate-200/60">
      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-trust-blue text-xs font-semibold uppercase tracking-wider">
            Structured Workflow
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-semibold text-[#0F2942] tracking-[-0.03em] leading-tight">
            How Client Engagements Work
          </h2>
          <p className="text-base text-slate-600 leading-relaxed tracking-[-0.015em]">
            A disciplined four-stage cycle spanning Tax Advisory, HR Architecture, and Executive Recruitment.
          </p>
        </motion.div>

        <motion.ol
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {steps.map((step) => (
            <motion.li
              key={step.number}
              variants={staggerItem}
              className="list-none h-full"
            >
              <article className="h-full rounded-xl border border-slate-200/80 bg-slate-50/40 p-6 flex flex-col justify-between transition-all duration-200 hover:border-slate-300 hover:bg-white hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:-translate-y-0.5">
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-trust-blue text-white flex items-center justify-center font-mono font-bold text-sm shadow-sm">
                    {step.number}
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-[#0F2942] tracking-[-0.02em]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed tracking-[-0.01em]">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/50 text-[11px] font-mono text-slate-400">
                  Stage {step.number} of 04
                </div>
              </article>
            </motion.li>
          ))}
        </motion.ol>

        {/* Dual-Path Closing Call to Action: Employers vs Job Seekers */}
        <motion.div
          className="mt-14 grid md:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          {/* Path 1: Employers & Business Leaders */}
          <div className="rounded-2xl border border-trust-blue/20 bg-gradient-to-br from-trust-blue to-[#002244] text-white p-6 sm:p-8 shadow-md flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-brand-gold text-[11px] font-bold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                For Employers &amp; Business Founders
              </div>
              <h3 className="text-xl font-display font-bold text-white">
                Tax Compliance, HR Systems &amp; Hiring Mandates
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Engage Trustline for PAYE &amp; PenCom structuring, People Shield ongoing governance, or vetted Finance, HR, and Operations leadership hires.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={getEmployerWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-brand-gold text-trust-blue font-bold text-xs sm:text-sm hover:bg-brand-gold/90 transition-all shadow-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Brief Us on WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/recruitment"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white/10 text-white border border-white/20 text-xs sm:text-sm font-semibold hover:bg-white/20 transition-all"
              >
                <span>Employer Hiring Brief</span>
              </Link>
            </div>
          </div>

          {/* Path 2: Professionals & Job Seekers */}
          <div className="rounded-2xl border border-slate-200 bg-[#F9FAFB] p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-trust-blue text-[11px] font-bold uppercase tracking-wider">
                <UserCheck className="w-3.5 h-3.5 text-brand-gold" />
                For Professionals &amp; Job Seekers
              </div>
              <h3 className="text-xl font-display font-bold text-[#0F2942]">
                Join Our Vetted Finance, HR &amp; Operations Network
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Are you an experienced CFO, Financial Controller, HRBP, or Operations Lead seeking structured leadership roles with compliant Nigerian employers?
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={getJobSeekerWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-trust-blue text-white font-semibold text-xs sm:text-sm hover:bg-trust-blue/90 transition-all shadow-sm"
              >
                <span>Submit Candidate Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/recruitment#job-seekers"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-slate-300 bg-white text-trust-blue text-xs sm:text-sm font-semibold hover:bg-slate-50 transition-all"
              >
                <span>How Vetting Works</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
