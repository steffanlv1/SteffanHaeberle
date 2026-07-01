import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Calendar } from 'lucide-react';
import { supabase, type BlogPost } from '../lib/supabase';

const categories = ['All', 'SEO', 'Local SEO', 'GEO', 'PPC', 'Content Marketing', 'Social Media', 'Analytics', 'AI Marketing'];

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filtered, setFiltered] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    supabase.from('blog_posts').select('*').eq('published', true).order('created_at', { ascending: false }).then(({ data }) => {
      if (data) { setPosts(data); setFiltered(data); }
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    let result = posts;
    if (activeCategory !== 'All') result = result.filter((p) => p.category === activeCategory);
    if (search) result = result.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()) || (p.excerpt || '').toLowerCase().includes(search.toLowerCase()));
    setFiltered(result);
  }, [activeCategory, search, posts]);

  const featured = filtered.find((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured || p !== featured);

  return (
    <>
      <section className="page-hero grid-bg">
        <div className="glow-dot w-[400px] h-[300px] top-0 left-1/2 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(18,96,200,0.06) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative text-center">
          <div className="section-label mx-auto">Digital Marketing Insights</div>
          <h1 className="text-5xl sm:text-6xl font-black font-jakarta mb-6">
            Las Vegas SEO <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-xl mx-auto mb-8">
            Expert insights on SEO, digital marketing, and AI search from nearly 20 years in the trenches.
          </p>
          <div className="relative max-w-lg mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-slate-800 placeholder-slate-400 outline-none"
              style={{ background: 'white', border: '1px solid rgba(18,96,200,0.08)' }}
            />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${activeCategory === cat ? 'text-white' : 'text-slate-600 hover:text-slate-800'}`}
                style={activeCategory === cat
                  ? { background: 'linear-gradient(140deg, #1260C8, #3B92F5)' }
                  : { background: 'white', border: '1px solid #C5D5E8' }}>
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => <div key={i} className="h-64 rounded-2xl animate-pulse" style={{ background: 'rgba(18,96,200,0.03)' }} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-400">No articles found. Try a different search or category.</div>
          ) : (
            <>
              {/* Featured */}
              {featured && (
                <Link to={`/blog/${featured.slug}`} className="group block rounded-3xl overflow-hidden mb-8 transition-all duration-300"
                  style={{ background: 'white', border: '1px solid #E4EAF2' }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#3B92F5')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#E4EAF2')}>
                  <div className="grid md:grid-cols-2">
                    {featured.image_url && (
                      <div className="h-64 md:h-auto overflow-hidden">
                        <img src={featured.image_url} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    )}
                    <div className="p-8 flex flex-col justify-center">
                      <span className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-3">Featured · {featured.category}</span>
                      <h2 className="text-2xl font-black font-jakarta text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">{featured.title}</h2>
                      {featured.excerpt && <p className="text-sm text-slate-600 leading-relaxed mb-4">{featured.excerpt}</p>}
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <Calendar size={12} />
                        {new Date(featured.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                      </div>
                    </div>
                  </div>
                </Link>
              )}

              {/* Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.map((post) => (
                  <Link key={post.id} to={`/blog/${post.slug}`}
                    className="group rounded-2xl overflow-hidden transition-all duration-300"
                    style={{ background: 'white', border: '1px solid #E4EAF2' }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#3B92F5')}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#E4EAF2')}>
                    {post.image_url && (
                      <div className="h-44 overflow-hidden">
                        <img src={post.image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    )}
                    <div className="p-5">
                      <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{post.category}</span>
                      <h3 className="text-base font-bold text-slate-900 mt-2 mb-2 group-hover:text-blue-600 transition-colors leading-snug">{post.title}</h3>
                      {post.excerpt && <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 mb-3">{post.excerpt}</p>}
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <Calendar size={11} />
                        {new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
