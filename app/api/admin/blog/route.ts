import { NextRequest, NextResponse } from 'next/server';
import { hasAdminSession } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabase/server';
import { BLOG_POSTS } from '@/lib/blog-data';

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await (supabase.from('blog_posts') as any)
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return NextResponse.json({ success: true, posts: data || BLOG_POSTS });
  } catch {
    return NextResponse.json({ success: true, posts: BLOG_POSTS, fallback: true });
  }
}

export async function POST(req: NextRequest) {
  const ok = await hasAdminSession();
  if (!ok) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const post = await req.json();
    if (!post?.slug || !post?.title) {
      return NextResponse.json({ success: false, error: 'Missing slug or title' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await (supabase.from('blog_posts') as any)
      .upsert(
        {
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt || '',
          content: post.content || '',
          category: post.category || 'Tax & Regulatory',
          read_time: post.readTime || '5 min read',
          published_at: post.publishedAt || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          author_name: post.author?.name || 'Trustline Editorial',
          featured: Boolean(post.featured),
          status: post.status || 'Published',
          tags: post.tags || [],
        },
        { onConflict: 'slug' }
      )
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, post: data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Saved locally via BlogStore', fallback: true },
      { status: 200 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const ok = await hasAdminSession();
  if (!ok) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const slug = searchParams.get('slug');
  if (!slug) {
    return NextResponse.json({ success: false, error: 'Missing slug' }, { status: 400 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { error } = await (supabase.from('blog_posts') as any).delete().eq('slug', slug);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Deleted locally via BlogStore', fallback: true },
      { status: 200 }
    );
  }
}
