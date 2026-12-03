import React from 'react';
import BlogPostView from '@/components/blog/BlogPostView';
import { BLOG_POSTS, getPostBySlug } from '@/lib/blog-data';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const initialPost = getPostBySlug(slug);

  return <BlogPostView slug={slug} initialPost={initialPost} />;
}
