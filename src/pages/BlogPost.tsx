import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';
import { supabase, type BlogPost } from '../lib/supabase';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    supabase.from('blog_posts').select('*').eq('slug', slug).eq('published', true).maybeSingle().then(({ data }) => {
      setPost(data);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-32 pb-20 max-w-3xl mx-auto px-4">
        <div className="h-8 rounded-lg animate-pulse mb-4" style={{ background: 'rgba(18,96,200,0.03)' }} />
        <div className="h-4 rounded animate-pulse mb-2" style={{ background: 'rgba(18,96,200,0.03)' }} />
        <div className="h-4 rounded animate-pulse w-3/4" style={{ background: 'rgba(18,96,200,0.03)' }} />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="text-3xl font-black font-jakarta text-slate-900 mb-4">Article Not Found</h1>
        <Link to="/blog" className="btn-primary">Back to Blog</Link>
      </div>
    );
  }

  return (
    <article className="pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 transition-colors mb-8">
          <ArrowLeft size={14} /> Back to Blog
        </Link>

        <div className="mb-8">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{post.category}</span>
          <h1 className="text-4xl sm:text-5xl font-black font-jakarta text-slate-900 mt-3 mb-4 leading-tight">{post.title}</h1>
          {post.excerpt && <p className="text-lg text-slate-600 leading-relaxed">{post.excerpt}</p>}
          <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-slate-600">
            <span className="flex items-center gap-1.5"><User size={12} /> {post.author}</span>
            <span className="flex items-center gap-1.5"><Calendar size={12} /> {new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            <span className="flex items-center gap-1.5"><Tag size={12} /> {post.category}</span>
          </div>
        </div>

        {post.image_url && (
          <div className="rounded-2xl overflow-hidden mb-10">
            <img src={post.image_url} alt={post.title} className="w-full h-64 object-cover" />
          </div>
        )}

        {post.content && (
          <div className="prose-dark" dangerouslySetInnerHTML={{ __html: post.content }} />
        )}

        <div className="mt-12 pt-8 border-t border-slate-200">
          <div className="rounded-2xl p-6" style={{ background: 'rgba(18,96,200,0.04)', border: '1px solid rgba(18,96,200,0.08)' }}>
            <h3 className="text-lg font-bold font-jakarta text-slate-900 mb-2">About the Author</h3>
            <p className="text-sm text-slate-600 mb-4">Steffan Haeberle is a Las Vegas-based SEO expert with nearly 20 years of experience helping businesses dominate organic search. He serves clients throughout Las Vegas, Henderson, Summerlin, and nationwide.</p>
            <Link to="/contact" className="btn-primary text-sm">Work With Steffan</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
