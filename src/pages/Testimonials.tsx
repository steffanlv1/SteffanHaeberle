import { useEffect, useState } from 'react';
import { Star, Users } from 'lucide-react';
import { supabase, type Testimonial } from '../lib/supabase';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('testimonials').select('*').eq('published', true).order('created_at', { ascending: false }).then(({ data }) => {
      if (data) setTestimonials(data);
      setLoading(false);
    });
  }, []);

  return (
    <>
      <section className="page-hero grid-bg">
        <div className="glow-dot w-[400px] h-[300px] top-0 left-1/2 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(59,146,245,0.08) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative text-center">
          <div className="section-label mx-auto"><Star size={12} /> Testimonials &amp; Reviews</div>
          <h1 className="text-5xl sm:text-6xl font-black font-jakarta mb-6">
            Real Results.<br /><span className="gradient-text">Real Clients.</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-xl mx-auto">
            Don't take my word for it — hear directly from Las Vegas businesses I have helped dominate their markets.
          </p>
          <div className="flex items-center justify-center gap-2 mt-6">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} className="text-blue-500 fill-blue-500" />)}
            <span className="text-slate-400 text-sm ml-2">5.0 average · 50+ reviews</span>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-48 rounded-2xl animate-pulse" style={{ background: 'var(--tint)' }} />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div key={t.id} className="rounded-2xl p-6 flex flex-col" style={{ background: 'white', border: '1px solid #E4EAF2' }}>
                  <div className="flex items-center gap-0.5 mb-4">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} className="text-blue-500 fill-blue-500" />)}
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-1 italic">"{t.content}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0" style={{ background: 'rgba(18,96,200,0.15)', color: '#1260C8' }}>
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{t.name}</div>
                      {(t.role || t.company) && <div className="text-xs text-slate-500">{[t.role, t.company].filter(Boolean).join(', ')}</div>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="rounded-3xl p-12" style={{ background: 'linear-gradient(135deg,rgba(18,96,200,0.08),rgba(14,165,233,0.05))', border: '1px solid rgba(18,96,200,0.2)' }}>
            <h2 className="text-3xl font-black font-jakarta mb-4">Ready to Be Our <span className="gradient-text">Next Success Story?</span></h2>
            <p className="text-slate-400 mb-8">Join the dozens of businesses that have trusted Steffan Haeberle to grow their online presence.</p>
            <a href="/contact" className="btn-primary">Free Consultation</a>
          </div>
        </div>
      </section>
    </>
  );
}
