'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  BookOpen,
  Mail,
  CheckCircle2,
  Sparkles,
  Filter,
  Tag,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';
import GlassOverlay from '@/components/ui/GlassOverlay';
import Container from '@/components/ui/Container';
import {
  BLOG_POSTS,
  BLOG_CATEGORIES,
  BlogCategory,
  BlogPost,
  BlogStore,
  getFeaturedPost,
} from '@/lib/blog-data';

export default function BlogIndexPage() {
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    setPosts(BlogStore.getPosts(false));
  }, []);

  const featuredPost = useMemo(() => getFeaturedPost(posts), [posts]);

  // Filtered posts based on category and search query
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        searchQuery.trim() === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
        post.author.name.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesQuery;
    });
  }, [posts, selectedCategory, searchQuery]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes('@')) return;
    BlogStore.addSubscriber(emailInput);
    setSubscribed(true);
    setEmailInput('');
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Tax & Regulatory':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Payroll & Pensions':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'HR & Workforce':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Corporate Governance':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Legal & Privacy':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* ============================================================== */}
      {/* 1. HERO / MASTHEAD HEADER (Inspired by Bitoshi Blog)            */}
      {/* ============================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-[#F8FAFC] pt-14 pb-12 border-b border-slate-200/80">
        {/* Ambient brand lighting blobs */}
        <div className="pointer-events-none absolute -top-40 right-1/4 w-[450px] h-[450px] bg-brand-gold/10 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -top-20 left-10 w-[400px] h-[400px] bg-trust-blue/10 rounded-full blur-3xl" />

        <Container size="xl" className="relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            {/* Breadcrumb Navigation to other parts of the site */}
            <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
              <Link href="/" className="hover:text-trust-blue transition-colors font-medium">
                Home
              </Link>
              <span>/</span>
              <span className="text-trust-blue font-semibold">Blog &amp; Strategic Insights</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-trust-blue/10 border border-trust-blue/20 text-xs font-semibold text-trust-blue">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              The Trustline Journal • Regulatory &amp; Workforce Intelligence
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-trust-blue tracking-tight leading-tight">
              Institutional Intelligence for Nigerian Enterprise Leaders
            </h1>

            <p className="text-sm sm:text-base text-trust-blue/70 max-w-2xl mx-auto leading-relaxed">
              Authoritative briefings, regulatory analyses, and practical guides on Nigerian tax reforms, PAYE &amp; PenCom compliance, CAMA governance, and modern HR infrastructure.
            </p>

            {/* Search Input Bar (Directly beneath hero header) */}
            <div className="pt-4 max-w-xl mx-auto">
              <div className="relative flex items-center rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_24px_rgba(0,51,102,0.06)] overflow-hidden focus-within:border-brand-gold focus-within:ring-2 focus-within:ring-brand-gold/20 transition-all">
                <Search className="w-5 h-5 text-slate-400 ml-4 shrink-0" />
                <input
                  type="text"
                  placeholder="Search articles, acts, keywords (e.g. FIRS, PAYE, CAMA, PenCom)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-3.5 pl-3 pr-10 text-sm text-trust-blue placeholder:text-slate-400 bg-transparent focus:outline-none font-medium"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 text-slate-400 hover:text-trust-blue p-1 rounded-full hover:bg-slate-100 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Quick Hub Navigation Links */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="text-slate-400 text-[11px] font-medium mr-1">Quick Links:</span>
              <Link
                href="/#practice-areas"
                className="px-3 py-1 rounded-full bg-white border border-slate-200/80 hover:border-brand-gold text-slate-600 hover:text-trust-blue transition-colors shadow-xs"
              >
                Services &amp; Practice Areas →
              </Link>
              <Link
                href="/recruitment"
                className="px-3 py-1 rounded-full bg-white border border-slate-200/80 hover:border-brand-gold text-slate-600 hover:text-trust-blue transition-colors shadow-xs"
              >
                Executive Search →
              </Link>
              <Link
                href="/people-shield"
                className="px-3 py-1 rounded-full bg-white border border-slate-200/80 hover:border-brand-gold text-slate-600 hover:text-trust-blue transition-colors shadow-xs"
              >
                People Shield™ →
              </Link>
              <Link
                href="/hr/auth"
                className="px-3 py-1 rounded-full bg-trust-blue/5 border border-trust-blue/20 hover:bg-trust-blue hover:text-white text-trust-blue font-semibold transition-all shadow-xs"
              >
                HR Center Portal →
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ============================================================== */}
      {/* 2. CATEGORY FILTER TABS                                        */}
      {/* ============================================================== */}
      <section className="sticky top-20 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm py-3 transition-all">
        <Container size="xl">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mr-2 shrink-0">
              <Filter className="w-3.5 h-3.5 text-brand-gold" /> Filter:
            </span>
            {BLOG_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count =
                cat === 'All'
                  ? posts.length
                  : posts.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-trust-blue text-white shadow-sm ring-1 ring-trust-blue'
                      : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-slate-600 shadow-xs'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      <Container size="xl" className="pt-10 space-y-12">
        {/* ============================================================== */}
        {/* 3. FEATURED POST CARD (When viewing "All" and no search query) */}
        {/* ============================================================== */}
        {selectedCategory === 'All' && !searchQuery && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-trust-blue/70 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-gold animate-pulse" />
                Featured Editorial Lead
              </h2>
              <span className="text-xs font-semibold text-brand-gold">
                Priority Reading
              </span>
            </div>

            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group block relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_16px_40px_rgba(0,51,102,0.06)] hover:shadow-[0_24px_55px_rgba(0,51,102,0.12)] hover:border-brand-gold/60 transition-all duration-300"
            >
              <div className="grid lg:grid-cols-12 gap-6 p-6 sm:p-8 lg:p-10 items-center">
                {/* Visual / Decorative Side */}
                <div className="lg:col-span-5 relative h-64 lg:h-80 rounded-2xl overflow-hidden bg-gradient-to-br from-trust-blue via-[#002244] to-[#0F2942] p-8 flex flex-col justify-between text-white shadow-inner">
                  <GlassOverlay variant="light" withRefraction={true} />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-md border border-white/30 text-white">
                      {featuredPost.category}
                    </span>
                    <span className="text-xs font-medium text-white/80 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {featuredPost.readTime}
                    </span>
                  </div>

                  <div className="relative z-10 space-y-2">
                    <div className="w-12 h-12 rounded-xl bg-brand-gold/20 flex items-center justify-center text-brand-gold border border-brand-gold/30">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-semibold text-white/90">
                      Presidential Tax Committee • 2026 Policy Overhaul
                    </p>
                  </div>
                </div>

                {/* Content Side */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {featuredPost.publishedAt}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 font-medium text-trust-blue">
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" /> Peer-reviewed by Trustline Tax Advisory
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-trust-blue group-hover:text-brand-gold transition-colors leading-snug">
                    {featuredPost.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {featuredPost.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-slate-100 text-[11px] font-semibold text-slate-600"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={featuredPost.author.avatar}
                        alt={featuredPost.author.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <p className="text-xs font-bold text-trust-blue">
                          {featuredPost.author.name}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {featuredPost.author.role}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-trust-blue text-white text-xs font-bold group-hover:bg-brand-gold group-hover:text-slate-900 transition-all shadow-sm">
                      Read Full Guide
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* ============================================================== */}
        {/* 4. MAIN ARTICLES FEED (3-Column Grid)                          */}
        {/* ============================================================== */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-display font-bold text-trust-blue">
              {searchQuery
                ? `Search Results for "${searchQuery}" (${filteredPosts.length})`
                : selectedCategory === 'All'
                ? 'Latest Strategic Briefings'
                : `${selectedCategory} Articles (${filteredPosts.length})`}
            </h2>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs font-semibold text-brand-gold hover:underline"
              >
                Clear Search
              </button>
            )}
          </div>

          {filteredPosts.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-3xl border border-slate-200 p-8 space-y-4 shadow-sm">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-lg font-display font-bold text-trust-blue">
                No matching articles found
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                We couldn't find any articles matching your search criteria. Try using different keywords or resetting filters.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2 rounded-xl bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue/90 transition-all"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => {
                const categoryClass = getCategoryColor(post.category);

                return (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm hover:shadow-xl hover:border-brand-gold/60 transition-all duration-300 relative overflow-hidden"
                  >
                    <div className="space-y-3.5">
                      {/* Meta Pill bar */}
                      <div className="flex items-center justify-between text-[11px] gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-bold border ${categoryClass}`}
                        >
                          {post.category}
                        </span>
                        <span className="text-slate-400 flex items-center gap-1 font-medium">
                          <Clock className="w-3 h-3" /> {post.readTime}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-base font-display font-bold text-trust-blue group-hover:text-brand-gold transition-colors leading-snug line-clamp-2">
                        {post.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 pt-1">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-slate-50 text-[10px] font-medium text-slate-500"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Author & Footer */}
                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          className="w-7 h-7 rounded-full object-cover shrink-0 border border-slate-200"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-trust-blue truncate">
                            {post.author.name}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            {post.publishedAt}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs font-bold text-trust-blue group-hover:text-brand-gold flex items-center gap-1 shrink-0 transition-colors">
                        Read
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* ============================================================== */}
        {/* 5. NEWSLETTER SECTION (Inspired by Bitoshi Blog)               */}
        {/* ============================================================== */}
        <section className="relative overflow-hidden rounded-3xl border border-brand-gold/30 bg-gradient-to-br from-trust-blue via-[#002B55] to-[#001F3F] p-8 sm:p-12 text-white shadow-xl">
          <GlassOverlay variant="light" withRefraction={true} />
          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-brand-gold border border-brand-gold/30">
              <Mail className="w-3.5 h-3.5" />
              Fortnightly Regulatory Dispatch
            </div>

            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
              Stay Ahead of Nigerian Regulatory &amp; Workforce Changes
            </h2>

            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Join 2,500+ Nigerian CEOs, HR Directors, and Finance Officers receiving our weekly breakdown of statutory deadlines, PenCom rules, and tax filing updates.
            </p>

            {subscribed ? (
              <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs flex items-center justify-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Thank you for subscribing! Your first regulatory briefing will arrive this Friday.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="pt-2 flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  placeholder="name@company.com.ng"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 text-xs focus:outline-none focus:ring-2 focus:ring-brand-gold backdrop-blur-md shadow-inner"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-brand-gold text-slate-900 font-bold text-xs hover:bg-brand-gold/90 transition-all shadow-md shrink-0 flex items-center justify-center gap-1.5"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            <p className="text-[11px] text-white/50">
              No spam. Unsubscribe anytime. Compliant with NDPA 2023 data privacy provisions.
            </p>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 6. BOTTOM CALL TO ACTION                                      */}
        {/* ============================================================== */}
        <section className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-xl sm:text-2xl font-display font-bold text-trust-blue">
              Ready to Institutionalize Your Company&apos;s HR &amp; Governance?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Deploy our compliant multi-tenant HR Center, automated Nigerian payroll, or book a confidential diagnostic with our advisory partners.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/#contact"
              className="px-5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-trust-blue text-xs font-semibold transition-all shadow-sm"
            >
              Book Diagnostic
            </Link>
            <Link
              href="/hr/auth"
              className="px-5 py-3 rounded-xl bg-trust-blue text-white text-xs font-bold hover:bg-trust-blue/90 transition-all shadow-md flex items-center gap-1.5"
            >
              <span>Launch HR Center</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </Container>
    </main>
  );
}
