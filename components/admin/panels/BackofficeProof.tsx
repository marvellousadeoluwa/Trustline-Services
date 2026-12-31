'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  Award,
  Plus,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
  RefreshCw,
  ExternalLink,
  X,
  Quote,
  Briefcase,
  BarChart3,
} from 'lucide-react';
import {
  ProofContent,
  ProofStore,
  Testimonial,
  CaseStudy,
  ProofMetric,
} from '@/lib/proof-data';

interface BackofficeProofProps {
  proofContent: ProofContent;
  onRefresh: () => void;
}

export default function BackofficeProof({
  proofContent,
  onRefresh,
}: BackofficeProofProps) {
  const [activeTab, setActiveTab] = useState<'testimonials' | 'case-studies' | 'metrics'>('testimonials');
  const [notice, setNotice] = useState('');

  // Editable Header, Metrics & Sectors state
  const [badgeLabel, setBadgeLabel] = useState(proofContent.badgeLabel);
  const [headline, setHeadline] = useState(proofContent.headline);
  const [metrics, setMetrics] = useState<ProofMetric[]>(proofContent.metrics);
  const [sectors, setSectors] = useState<string[]>(proofContent.sectors);
  const [newSector, setNewSector] = useState('');

  useEffect(() => {
    setBadgeLabel(proofContent.badgeLabel);
    setHeadline(proofContent.headline);
    setMetrics(proofContent.metrics);
    setSectors(proofContent.sectors);
  }, [proofContent]);

  // Native <dialog> refs per Modern Web Guidance
  const testimonialDialogRef = useRef<HTMLDialogElement | null>(null);
  const caseStudyDialogRef = useRef<HTMLDialogElement | null>(null);

  // Testimonial Form State
  const [editingTestimonialId, setEditingTestimonialId] = useState<string | null>(null);
  const [tQuote, setTQuote] = useState('');
  const [tRole, setTRole] = useState('');
  const [tContext, setTContext] = useState('');
  const [tPublished, setTPublished] = useState(true);

  // Case Study Form State
  const [editingStudyId, setEditingStudyId] = useState<string | null>(null);
  const [cSector, setCSector] = useState('');
  const [cChallenge, setCChallenge] = useState('');
  const [cOutcome, setCOutcome] = useState('');
  const [cPublished, setCPublished] = useState(true);

  // Progressive light-dismiss fallback when closedby is unsupported
  useEffect(() => {
    const dialogs = [testimonialDialogRef.current, caseStudyDialogRef.current].filter(
      Boolean
    ) as HTMLDialogElement[];
    if (dialogs.length === 0) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const cleanups: (() => void)[] = [];
    for (const dialog of dialogs) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanups.push(() => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      });
    }
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const flashNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 4000);
  };

  // ── Testimonials CRUD ─────────────────────────────────────────
  const openTestimonialModal = (item?: Testimonial) => {
    if (item) {
      setEditingTestimonialId(item.id);
      setTQuote(item.quote);
      setTRole(item.authorRole);
      setTContext(item.companyContext);
      setTPublished(item.published);
    } else {
      setEditingTestimonialId(null);
      setTQuote('');
      setTRole('');
      setTContext('');
      setTPublished(true);
    }
    testimonialDialogRef.current?.showModal();
  };

  const handleSaveTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tQuote.trim() || !tRole.trim()) return;

    ProofStore.saveTestimonial({
      id: editingTestimonialId || `t_${Date.now()}`,
      quote: tQuote.trim(),
      authorRole: tRole.trim(),
      companyContext: tContext.trim() || 'Nigerian SME Client',
      published: tPublished,
    });
    onRefresh();
    testimonialDialogRef.current?.close();
    flashNotice(editingTestimonialId ? 'Testimonial updated on homepage Proof section.' : 'New testimonial published.');
  };

  const handleToggleTestimonial = (item: Testimonial) => {
    ProofStore.saveTestimonial({ ...item, published: !item.published });
    onRefresh();
  };

  const handleDeleteTestimonial = (id: string) => {
    if (!confirm('Delete this testimonial permanently?')) return;
    ProofStore.deleteTestimonial(id);
    onRefresh();
    flashNotice('Testimonial removed.');
  };

  // ── Case Studies CRUD ─────────────────────────────────────────
  const openCaseStudyModal = (item?: CaseStudy) => {
    if (item) {
      setEditingStudyId(item.id);
      setCSector(item.sector);
      setCChallenge(item.challenge);
      setCOutcome(item.outcome);
      setCPublished(item.published);
    } else {
      setEditingStudyId(null);
      setCSector('');
      setCChallenge('');
      setCOutcome('');
      setCPublished(true);
    }
    caseStudyDialogRef.current?.showModal();
  };

  const handleSaveCaseStudy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cSector.trim() || !cChallenge.trim() || !cOutcome.trim()) return;

    ProofStore.saveCaseStudy({
      id: editingStudyId || `cs_${Date.now()}`,
      sector: cSector.trim(),
      challenge: cChallenge.trim(),
      outcome: cOutcome.trim(),
      published: cPublished,
    });
    onRefresh();
    caseStudyDialogRef.current?.close();
    flashNotice(editingStudyId ? 'Case study updated.' : 'New anonymised case study added.');
  };

  const handleToggleStudy = (item: CaseStudy) => {
    ProofStore.saveCaseStudy({ ...item, published: !item.published });
    onRefresh();
  };

  const handleDeleteStudy = (id: string) => {
    if (!confirm('Delete this case study permanently?')) return;
    ProofStore.deleteCaseStudy(id);
    onRefresh();
    flashNotice('Case study removed.');
  };

  // ── Metrics, Header & Sectors Save ────────────────────────────
  const handleAddSector = () => {
    const clean = newSector.trim();
    if (!clean || sectors.includes(clean)) return;
    setSectors([...sectors, clean]);
    setNewSector('');
  };

  const handleRemoveSector = (sec: string) => {
    setSectors(sectors.filter((s) => s !== sec));
  };

  const handleMetricChange = (index: number, field: keyof ProofMetric, val: string) => {
    setMetrics((prev) => prev.map((m, i) => (i === index ? { ...m, [field]: val } : m)));
  };

  const handleSaveMetaAndMetrics = (e: React.FormEvent) => {
    e.preventDefault();
    ProofStore.saveContent({
      ...proofContent,
      badgeLabel: badgeLabel.trim() || 'Verified Track Record',
      headline: headline.trim() || 'Trusted Thinking, Proven Across Industries',
      sectors,
      metrics,
    });
    onRefresh();
    flashNotice('Proof headline, sectors, and metrics updated.');
  };

  const handleResetDefaults = () => {
    if (!confirm('Restore default Trustline Proof metrics, case studies, and testimonials?')) return;
    ProofStore.resetDefaults();
    onRefresh();
    flashNotice('Proof & Testimonials restored to factory defaults.');
  };

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <Award className="w-6 h-6 text-brand-gold" />
            Proof, Case Studies &amp; Testimonials
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Add, edit, or hide client testimonials, anonymised case studies, sectors served, and authority metrics shown on the homepage.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/#proof"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-trust-blue hover:border-brand-gold transition-colors shadow-xs"
          >
            <span>Preview on Homepage</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
        </div>
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Sub-Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('testimonials')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'testimonials'
              ? 'bg-trust-blue text-white shadow-sm'
              : 'text-slate-600 hover:text-trust-blue'
          }`}
        >
          <Quote className="w-3.5 h-3.5" />
          Testimonials ({proofContent.testimonials.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('case-studies')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'case-studies'
              ? 'bg-trust-blue text-white shadow-sm'
              : 'text-slate-600 hover:text-trust-blue'
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          Case Studies ({proofContent.caseStudies.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('metrics')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'metrics'
              ? 'bg-trust-blue text-white shadow-sm'
              : 'text-slate-600 hover:text-trust-blue'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          Metrics &amp; Sectors
        </button>
      </div>

      {/* ============================================================== */}
      {/* TAB 1: TESTIMONIALS MANAGER                                    */}
      {/* ============================================================== */}
      {activeTab === 'testimonials' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-600">
              Published testimonials display immediately under Anonymised Case Studies on the homepage.
            </p>
            <button
              type="button"
              onClick={() => openTestimonialModal()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue/90 shadow-sm"
            >
              <Plus className="w-4 h-4 text-brand-gold" />
              Add Testimonial
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {proofContent.testimonials.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-trust-blue">{item.authorRole}</span>
                    <button
                      type="button"
                      onClick={() => handleToggleTestimonial(item)}
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        item.published
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {item.published ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {item.published ? 'Visible' : 'Hidden'}
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 italic leading-relaxed">
                    &quot;{item.quote}&quot;
                  </p>
                  <p className="text-[11px] font-mono text-slate-400">{item.companyContext}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    onClick={() => openTestimonialModal(item)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-trust-blue hover:border-trust-blue inline-flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteTestimonial(item.id)}
                    className="p-1.5 rounded-lg border border-slate-200 text-rose-500 hover:bg-rose-50 hover:border-rose-200"
                    aria-label="Delete testimonial"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 2: CASE STUDIES MANAGER                                    */}
      {/* ============================================================== */}
      {activeTab === 'case-studies' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-600">
              Show client outcomes without breaking confidentiality using Challenge &amp; Outcome summaries.
            </p>
            <button
              type="button"
              onClick={() => openCaseStudyModal()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue/90 shadow-sm"
            >
              <Plus className="w-4 h-4 text-brand-gold" />
              Add Case Study
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {proofContent.caseStudies.map((cs) => (
              <div
                key={cs.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gold">
                      {cs.sector}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleStudy(cs)}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${
                        cs.published
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {cs.published ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      {cs.published ? 'Visible' : 'Hidden'}
                    </button>
                  </div>
                  <p className="text-xs text-slate-500">
                    <strong className="text-slate-700">Challenge:</strong> {cs.challenge}
                  </p>
                  <p className="text-xs text-slate-700">
                    <strong className="text-trust-blue">Outcome:</strong> {cs.outcome}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    onClick={() => openCaseStudyModal(cs)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-trust-blue hover:border-trust-blue inline-flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteStudy(cs.id)}
                    className="p-1.5 rounded-lg border border-slate-200 text-rose-500 hover:bg-rose-50 hover:border-rose-200"
                    aria-label="Delete case study"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TAB 3: METRICS, HEADLINE & CLIENT SECTORS                      */}
      {/* ============================================================== */}
      {activeTab === 'metrics' && (
        <form onSubmit={handleSaveMetaAndMetrics} className="space-y-6">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4 text-xs">
            <h3 className="text-sm font-display font-bold text-trust-blue">Section Header</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="proof-badge" className="block font-semibold text-trust-blue mb-1">
                  Badge Label
                </label>
                <input
                  id="proof-badge"
                  type="text"
                  value={badgeLabel}
                  onChange={(e) => setBadgeLabel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
                />
              </div>
              <div>
                <label htmlFor="proof-headline" className="block font-semibold text-trust-blue mb-1">
                  Section Headline
                </label>
                <input
                  id="proof-headline"
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue font-semibold"
                />
              </div>
            </div>
          </div>

          {/* 3 Metric Cards Editor */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4 text-xs">
            <h3 className="text-sm font-display font-bold text-trust-blue">Proof Metric Trio</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {metrics.map((m, idx) => (
                <div key={m.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Metric Label</label>
                    <input
                      type="text"
                      value={m.label}
                      onChange={(e) => handleMetricChange(idx, 'label', e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-trust-blue font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Display Value</label>
                    <input
                      type="text"
                      value={m.value}
                      onChange={(e) => handleMetricChange(idx, 'value', e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-display font-bold text-trust-blue"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={m.description}
                      onChange={(e) => handleMetricChange(idx, 'description', e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Client Sectors Editor */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4 text-xs">
            <h3 className="text-sm font-display font-bold text-trust-blue">Client Sectors Served</h3>
            <div className="flex flex-wrap gap-2">
              {sectors.map((sec) => (
                <span
                  key={sec}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-trust-blue font-semibold"
                >
                  <span>{sec}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSector(sec)}
                    className="text-slate-400 hover:text-rose-600"
                    aria-label={`Remove ${sec}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2 max-w-sm">
              <input
                type="text"
                placeholder="Add sector (e.g. Energy & Oilfield)"
                value={newSector}
                onChange={(e) => setNewSector(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
              />
              <button
                type="button"
                onClick={handleAddSector}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-trust-blue font-semibold"
              >
                Add
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue/90 shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4 text-brand-gold" />
              Save Header, Metrics &amp; Sectors
            </button>
          </div>
        </form>
      )}

      {/* Native <dialog>: Add / Edit Testimonial */}
      <dialog
        ref={testimonialDialogRef}
        aria-labelledby="testimonial-dialog-title"
        {...({ closedby: 'any' } as any)}
        className="m-auto w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-800"
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <h1 id="testimonial-dialog-title" className="text-lg font-display font-bold text-trust-blue">
            {editingTestimonialId ? 'Edit Client Testimonial' : 'Add Client Testimonial'}
          </h1>
          <button
            type="button"
            onClick={() => testimonialDialogRef.current?.close()}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSaveTestimonial} className="space-y-3.5 text-xs">
          <div>
            <label htmlFor="t-quote" className="block font-semibold text-trust-blue mb-1">
              Client Quote
            </label>
            <textarea
              id="t-quote"
              rows={4}
              required
              autoFocus
              value={tQuote}
              onChange={(e) => setTQuote(e.target.value)}
              placeholder="Paste verified client feedback..."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="t-role" className="block font-semibold text-trust-blue mb-1">
                Author Role / Name
              </label>
              <input
                id="t-role"
                type="text"
                required
                value={tRole}
                onChange={(e) => setTRole(e.target.value)}
                placeholder="e.g. Managing Director"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
              />
            </div>
            <div>
              <label htmlFor="t-context" className="block font-semibold text-trust-blue mb-1">
                Company / Sector Context
              </label>
              <input
                id="t-context"
                type="text"
                required
                value={tContext}
                onChange={(e) => setTContext(e.target.value)}
                placeholder="e.g. Lagos Fintech SME (45 Staff)"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={tPublished}
              onChange={(e) => setTPublished(e.target.checked)}
              className="rounded border-slate-300 text-trust-blue"
            />
            <span className="font-semibold text-trust-blue">Show on public homepage</span>
          </label>

          <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => testimonialDialogRef.current?.close()}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-trust-blue text-white font-semibold hover:bg-trust-blue/90 inline-flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold" />
              Save Testimonial
            </button>
          </div>
        </form>
      </dialog>

      {/* Native <dialog>: Add / Edit Case Study */}
      <dialog
        ref={caseStudyDialogRef}
        aria-labelledby="case-study-dialog-title"
        {...({ closedby: 'any' } as any)}
        className="m-auto w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl text-slate-800"
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <h1 id="case-study-dialog-title" className="text-lg font-display font-bold text-trust-blue">
            {editingStudyId ? 'Edit Case Study' : 'Add Anonymised Case Study'}
          </h1>
          <button
            type="button"
            onClick={() => caseStudyDialogRef.current?.close()}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSaveCaseStudy} className="space-y-3.5 text-xs">
          <div>
            <label htmlFor="c-sector" className="block font-semibold text-trust-blue mb-1">
              Sector &amp; Scale Header
            </label>
            <input
              id="c-sector"
              type="text"
              required
              autoFocus
              value={cSector}
              onChange={(e) => setCSector(e.target.value)}
              placeholder="e.g. Fintech Scale-up · Lagos (60 Staff)"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
            />
          </div>
          <div>
            <label htmlFor="c-challenge" className="block font-semibold text-trust-blue mb-1">
              Client Challenge
            </label>
            <textarea
              id="c-challenge"
              rows={2}
              required
              value={cChallenge}
              onChange={(e) => setCChallenge(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
            />
          </div>
          <div>
            <label htmlFor="c-outcome" className="block font-semibold text-trust-blue mb-1">
              Trustline Outcome
            </label>
            <textarea
              id="c-outcome"
              rows={2}
              required
              value={cOutcome}
              onChange={(e) => setCOutcome(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={cPublished}
              onChange={(e) => setCPublished(e.target.checked)}
              className="rounded border-slate-300 text-trust-blue"
            />
            <span className="font-semibold text-trust-blue">Show on public homepage</span>
          </label>

          <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => caseStudyDialogRef.current?.close()}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-trust-blue text-white font-semibold hover:bg-trust-blue/90 inline-flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold" />
              Save Case Study
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
