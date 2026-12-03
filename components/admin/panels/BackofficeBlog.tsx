'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Plus,
  Search,
  Star,
  Edit3,
  Trash2,
  ExternalLink,
  X,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  BlogPost,
  BLOG_CATEGORIES,
  AUTHORS,
  BlogStore,
} from '@/lib/blog-data';

interface BackofficeBlogProps {
  posts: BlogPost[];
  onRefresh: () => void;
}

const AUTHOR_KEYS = Object.keys(AUTHORS);

function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export default function BackofficeBlog({ posts, onRefresh }: BackofficeBlogProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState<BlogPost['category']>('Tax & Regulatory');
  const [authorKey, setAuthorKey] = useState<string>('babatunde');
  const [readTime, setReadTime] = useState('5 min read');
  const [status, setStatus] = useState<'Published' | 'Draft'>('Published');
  const [featured, setFeatured] = useState(false);
  const [excerpt, setExcerpt] = useState('');
  const [tagsInput, setTagsInput] = useState('Tax Reform, Compliance, PAYE');
  const [content, setContent] = useState('');

  const openCreateModal = () => {
    setEditingSlug(null);
    setTitle('');
    setSlug('');
    setCategory('Tax & Regulatory');
    setAuthorKey('babatunde');
    setReadTime('5 min read');
    setStatus('Published');
    setFeatured(false);
    setExcerpt('');
    setTagsInput('PAYE, Compliance, Nigeria');
    setContent(`## Executive Summary\n\nWrite your authoritative briefing here.\n\n---\n\n### Key Takeaways\n- Statutory compliance checklist item\n- Actionable step for Nigerian business leaders`);
    setIsModalOpen(true);
  };

  const openEditModal = (post: BlogPost) => {
    setEditingSlug(post.slug);
    setTitle(post.title);
    setSlug(post.slug);
    setCategory(post.category);
    const matchedKey =
      AUTHOR_KEYS.find((k) => AUTHORS[k].name === post.author.name) || 'babatunde';
    setAuthorKey(matchedKey);
    setReadTime(post.readTime);
    setStatus(post.status || 'Published');
    setFeatured(Boolean(post.featured));
    setExcerpt(post.excerpt);
    setTagsInput(post.tags.join(', '));
    setContent(post.content);
    setIsModalOpen(true);
  };

  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const finalSlug = slug.trim() || slugifyTitle(title) || `post-${Date.now()}`;
    const existing = editingSlug ? posts.find((p) => p.slug === editingSlug) : undefined;

    const newPost: BlogPost = {
      slug: finalSlug,
      title: title.trim(),
      excerpt: excerpt.trim(),
      content: content.trim(),
      category,
      readTime: readTime.trim() || '5 min read',
      publishedAt:
        existing?.publishedAt ||
        new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      author: AUTHORS[authorKey] || AUTHORS.babatunde,
      featured,
      status,
      tags: tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    };

    if (editingSlug && editingSlug !== finalSlug) {
      BlogStore.deletePost(editingSlug);
    }
    BlogStore.savePost(newPost);
    onRefresh();
    setIsModalOpen(false);
  };

  const handleToggleStatus = (post: BlogPost) => {
    const nextStatus = (post.status || 'Published') === 'Published' ? 'Draft' : 'Published';
    BlogStore.savePost({ ...post, status: nextStatus });
    onRefresh();
  };

  const handleSetFeatured = (slugTarget: string) => {
    BlogStore.setFeaturedPost(slugTarget);
    onRefresh();
  };

  const handleDelete = (post: BlogPost) => {
    if (!confirm(`Delete article "${post.title}"?`)) return;
    BlogStore.deletePost(post.slug);
    onRefresh();
  };

  const filtered = posts.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      p.author.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-trust-blue flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-brand-gold" />
            Blog &amp; Editorial CMS
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Create, edit, feature, publish, or archive Trustline Journal articles. Published posts update live on{' '}
            <Link href="/blog" target="_blank" className="text-brand-gold font-semibold hover:underline">
              /blog
            </Link>
            .
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue/90 shadow-sm transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-brand-gold" />
          Write New Article
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search articles by title, excerpt, or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-trust-blue focus:outline-none focus:ring-2 focus:ring-trust-blue/20"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-trust-blue"
        >
          {BLOG_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Articles Table */}
      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3 font-semibold">Article Title</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Author</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((post) => {
                const isPublished = (post.status || 'Published') === 'Published';
                return (
                  <tr key={post.slug} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-4 py-3.5 max-w-md">
                      <div className="flex items-start gap-2">
                        {post.featured && (
                          <span title="Featured Editorial Lead" className="mt-0.5 shrink-0">
                            <Star className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
                          </span>
                        )}
                        <div className="min-w-0">
                          <p className="font-bold text-trust-blue line-clamp-1">{post.title}</p>
                          <p className="text-[11px] text-slate-400 font-mono truncate">
                            /blog/{post.slug} • {post.readTime}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold text-[11px]">
                        {post.category}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-slate-800">{post.author.name}</p>
                      <p className="text-[11px] text-slate-400">{post.publishedAt}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        onClick={() => handleToggleStatus(post)}
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border transition-colors ${
                          isPublished
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                        }`}
                        title="Click to toggle Published / Draft"
                      >
                        {isPublished ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {isPublished ? 'Published' : 'Draft'}
                      </button>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => handleSetFeatured(post.slug)}
                          className={`p-1.5 rounded-lg border transition-colors ${
                            post.featured
                              ? 'border-brand-gold bg-amber-50 text-brand-gold'
                              : 'border-slate-200 text-slate-400 hover:text-brand-gold hover:border-brand-gold'
                          }`}
                          title="Set as Featured Lead"
                        >
                          <Star className={`w-3.5 h-3.5 ${post.featured ? 'fill-current' : ''}`} />
                        </button>
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-trust-blue hover:border-trust-blue transition-colors"
                          title="View Live Article"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => openEditModal(post)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-trust-blue hover:border-trust-blue transition-colors"
                          title="Edit Article"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(post)}
                          className="p-1.5 rounded-lg border border-slate-200 text-rose-500 hover:bg-rose-50 hover:border-rose-200 transition-colors"
                          title="Delete Article"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-slate-400">
                    No matching blog articles found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Article Editor Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-2xl p-6 shadow-2xl space-y-4 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-display font-bold text-trust-blue">
                {editingSlug ? 'Edit Blog Article' : 'Create New Blog Article'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSavePost} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-trust-blue mb-1">Article Headline</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (!editingSlug) {
                      setSlug(slugifyTitle(e.target.value));
                    }
                  }}
                  placeholder="e.g. 2027 FIRS E-Invoicing Mandate for Nigerian Corporates"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">URL Slug</label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(slugifyTitle(e.target.value))}
                    placeholder="firs-e-invoicing-mandate"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono text-trust-blue"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as BlogPost['category'])}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue bg-white"
                  >
                    {BLOG_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Author</label>
                  <select
                    value={authorKey}
                    onChange={(e) => setAuthorKey(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue bg-white"
                  >
                    {AUTHOR_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {AUTHORS[key].name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Read Time</label>
                  <input
                    type="text"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-trust-blue mb-1">Publish Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as 'Published' | 'Draft')}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue bg-white"
                  >
                    <option value="Published">Published (Live)</option>
                    <option value="Draft">Draft (Hidden)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">Summary Excerpt</label>
                <textarea
                  rows={2}
                  required
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Concise 1-2 sentence overview displayed on blog feed cards..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
                />
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-trust-blue"
                />
              </div>

              <div>
                <label className="block font-semibold text-trust-blue mb-1">
                  Article Body (Markdown supported: ## Headings, - Bullets, ---)
                </label>
                <textarea
                  rows={8}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono text-[11px] text-trust-blue"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="rounded border-slate-300 text-trust-blue focus:ring-trust-blue"
                />
                <span className="font-semibold text-trust-blue">
                  Feature as Editorial Lead at top of /blog
                </span>
              </label>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-trust-blue text-white font-semibold hover:bg-trust-blue/90 shadow-sm flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold" />
                  <span>{editingSlug ? 'Update Article' : 'Publish Article'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
