'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Tag,
  Mail,
  BookOpen,
} from 'lucide-react';
import Container from '@/components/ui/Container';
import {
  BlogPost,
  BlogStore,
  getRelatedPosts,
} from '@/lib/blog-data';

interface BlogPostViewProps {
  slug: string;
  initialPost?: BlogPost;
}

export default function BlogPostView({ slug, initialPost }: BlogPostViewProps) {
  const [post, setPost] = useState<BlogPost | undefined>(initialPost);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>(
    initialPost ? getRelatedPosts(initialPost.slug, initialPost.category, 3) : []
  );
  const [checkedStore, setCheckedStore] = useState(Boolean(initialPost));

  useEffect(() => {
    const found = BlogStore.getPostBySlug(slug);
    if (found) {
      setPost(found);
      const allPosts = BlogStore.getPosts(false);
      setRelatedPosts(getRelatedPosts(found.slug, found.category, 3, allPosts));
    }
    setCheckedStore(true);
  }, [slug]);

  if (!checkedStore) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] flex items-center justify-center py-24">
        <div className="w-7 h-7 border-2 border-trust-blue border-t-transparent rounded-full animate-spin" />
      </main>
    );
  }

  if (!post) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] py-24">
        <Container size="md">
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center space-y-4 shadow-sm">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
            <h1 className="text-2xl font-display font-bold text-trust-blue">Article Not Found</h1>
            <p className="text-sm text-slate-500">
              This briefing may have been moved, unpublished, or removed by an administrator.
            </p>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue/90 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Return to Blog Hub
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  const renderFormattedContent = (content: string) => {
    const lines = content.trim().split('\n');
    const elements: React.ReactNode[] = [];
    let currentParagraph: string[] = [];

    const flushParagraph = (key: number) => {
      if (currentParagraph.length > 0) {
        const text = currentParagraph.join(' ').trim();
        if (text) {
          elements.push(
            <p key={`p-${key}`} className="text-slate-700 leading-relaxed text-sm sm:text-base my-4">
              {text}
            </p>
          );
        }
        currentParagraph = [];
      }
    };

    lines.forEach((line, idx) => {
      const trimmed = line.trim();

      if (trimmed.startsWith('## ')) {
        flushParagraph(idx);
        elements.push(
          <h2
            key={`h2-${idx}`}
            className="text-2xl sm:text-3xl font-display font-bold text-trust-blue mt-8 mb-4 pt-4 border-t border-slate-100"
          >
            {trimmed.replace('## ', '')}
          </h2>
        );
      } else if (trimmed.startsWith('### ')) {
        flushParagraph(idx);
        elements.push(
          <h3
            key={`h3-${idx}`}
            className="text-lg sm:text-xl font-display font-bold text-trust-blue mt-6 mb-3"
          >
            {trimmed.replace('### ', '')}
          </h3>
        );
      } else if (trimmed.startsWith('> [!IMPORTANT]')) {
        flushParagraph(idx);
        elements.push(
          <div
            key={`callout-${idx}`}
            className="my-6 p-5 rounded-2xl bg-amber-50/80 border border-brand-gold/40 text-trust-blue space-y-2 shadow-xs"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold">
              <ShieldCheck className="w-4 h-4 text-brand-gold" />
              Statutory Governance Rule
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Organizations operating across multiple states must ensure state PAYE allocation schedules match residential status to prevent double-assessment penalties under the harmonized regime.
            </p>
          </div>
        );
      } else if (trimmed.startsWith('- ')) {
        flushParagraph(idx);
        elements.push(
          <li key={`li-${idx}`} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 my-2">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2 shrink-0" />
            <span>{trimmed.replace('- ', '')}</span>
          </li>
        );
      } else if (trimmed.startsWith('---')) {
        flushParagraph(idx);
        elements.push(<hr key={`hr-${idx}`} className="my-8 border-slate-200" />);
      } else if (trimmed === '') {
        flushParagraph(idx);
      } else {
        currentParagraph.push(trimmed);
      }
    });

    flushParagraph(lines.length);
    return elements;
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-24">
      <section className="bg-white border-b border-slate-200/80 pt-10 pb-12">
        <Container size="xl">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-2 text-xs text-slate-500 flex-wrap">
              <Link href="/" className="hover:text-trust-blue transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-trust-blue transition-colors">
                Blog
              </Link>
              <span>/</span>
              <span className="text-trust-blue font-medium truncate max-w-xs sm:max-w-md">
                {post.title}
              </span>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-trust-blue hover:text-brand-gold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all articles
            </Link>

            <div className="flex items-center gap-3 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-trust-blue/10 text-trust-blue border border-trust-blue/20">
                {post.category}
              </span>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" /> {post.readTime}
              </span>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" /> Published {post.publishedAt}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-trust-blue tracking-tight leading-tight">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              {post.excerpt}
            </p>

            <div className="pt-6 border-t border-slate-100 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-gold/40 shadow-xs"
                />
                <div>
                  <h4 className="text-sm font-bold text-trust-blue">
                    {post.author.name}
                  </h4>
                  <p className="text-xs text-slate-500">{post.author.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Peer Reviewed
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container size="xl" className="pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto">
          <article className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-sm space-y-6">
            <div className="prose prose-slate max-w-none">
              {renderFormattedContent(post.content)}
            </div>

            <div className="pt-8 border-t border-slate-100 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-trust-blue flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-brand-gold" />
                Key Topics &amp; Regulatory Focus
              </h4>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg bg-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-200 transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-trust-blue shrink-0"
              />
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-gold">
                  About the Contributor
                </span>
                <h4 className="text-sm font-bold text-trust-blue">
                  {post.author.name}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {post.author.bio}
                </p>
              </div>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl border border-brand-gold/30 bg-gradient-to-br from-trust-blue to-[#002244] p-6 text-white shadow-lg space-y-4">
              <div className="w-10 h-10 rounded-xl bg-brand-gold/20 flex items-center justify-center text-brand-gold border border-brand-gold/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-display font-bold text-white">
                Need Advisory on this Topic?
              </h4>
              <p className="text-xs text-white/80 leading-relaxed">
                Trustline&apos;s senior consultants guide corporate boards and leadership teams through statutory compliance, PAYE audits, and regulatory submissions.
              </p>
              <Link
                href="/#contact"
                className="block w-full py-2.5 text-center rounded-xl bg-brand-gold text-slate-900 font-bold text-xs hover:bg-brand-gold/90 transition-all shadow-md"
              >
                Schedule Executive Consultation
              </Link>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-trust-blue/70">
                Self-Service Enterprise Tech
              </span>
              <h4 className="text-base font-display font-bold text-trust-blue">
                Trustline HR Center Portal
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Automated Nigerian payroll calculations, PenCom deductions, NHF tracking, and digital attendance rosters in one unified multi-tenant platform.
              </p>
              <Link
                href="/hr/auth"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gold hover:underline"
              >
                Launch Company HR Center
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <h4 className="text-sm font-display font-bold text-trust-blue flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-gold" />
                Fortnightly Dispatch
              </h4>
              <p className="text-xs text-slate-500">
                Join 2,500+ Nigerian CEOs and HR leaders receiving statutory tax and labour briefings.
              </p>
              <Link
                href="/blog"
                className="block text-center py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-trust-blue text-xs font-semibold transition-colors"
              >
                Subscribe on Blog Home →
              </Link>
            </div>
          </aside>
        </div>

        {relatedPosts.length > 0 && (
          <section className="max-w-5xl mx-auto pt-16 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-display font-bold text-trust-blue">
                Related Articles in {post.category}
              </h3>
              <Link
                href="/blog"
                className="text-xs font-bold text-brand-gold hover:underline"
              >
                View all articles →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-brand-gold transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-bold text-trust-blue uppercase tracking-wider">
                      {rel.category}
                    </span>
                    <h4 className="text-sm font-display font-bold text-trust-blue group-hover:text-brand-gold transition-colors line-clamp-2">
                      {rel.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {rel.excerpt}
                    </p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                    <span>{rel.readTime}</span>
                    <span className="font-bold text-trust-blue group-hover:text-brand-gold flex items-center gap-1">
                      Read <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </Container>
    </main>
  );
}
