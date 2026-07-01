import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Star, CheckCircle, Phone, Globe } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const mapPackFactors = [
  { title: 'Google Business Profile', desc: 'Complete, verified, and optimized GBP with photos, posts, Q&A, products, and regular updates to maximize local prominence.' },
  { title: 'NAP Consistency', desc: 'Name, Address, Phone consistency across all citations, directories, and data aggregators — a foundational local ranking signal.' },
  { title: 'Local Citations', desc: 'Building authoritative local citations in Yelp, BBB, Bing Places, Apple Maps, and 50+ industry-specific directories.' },
  { title: 'Review Generation', desc: 'Systematic review acquisition strategies for Google, Yelp, and industry platforms — and professional response management.' },
  { title: 'Local Schema Markup', desc: 'LocalBusiness, Service, and Review schema implementation for enhanced local search appearance and AI understanding.' },
  { title: 'Proximity & Relevance', desc: 'Content and link strategies that maximize proximity signals and topical relevance for target service areas.' },
  { title: 'Local Link Building', desc: 'Acquiring links from Las Vegas-specific chambers, associations, local publications, and community organizations.' },
  { title: 'Behavioral Signals', desc: 'Click-through rate optimization and engagement strategies that signal business quality to Google\'s local algorithm.' },
];

const serviceAreas = [
  'Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas', 'Spring Valley',
  'Enterprise', 'Sunrise Manor', 'Paradise', 'Whitney', 'Boulder City',
  'Mesquite', 'Pahrump', 'Blue Diamond', 'Jean', 'Sloan'
];

export default function LocalSEO() {
  const h = usePageSection('local-seo', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'Map Pack.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Own the Google';
  const heroDesc = h?.content ?? "The Google 3-Pack captures 44% of all local search clicks. I'll get your Las Vegas business into those top three spots — and keep you there.";
  return (
    <>
      {/* Hero — city image with overlay */}
      <section className="relative overflow-hidden" style={{ minHeight: 520 }}>
        {/* Background image */}
        <img
          src="https://images.pexels.com/photos/2695232/pexels-photo-2695232.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800&dpr=1"
          alt="Las Vegas skyline"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(5,8,16,0.88) 0%, rgba(5,8,16,0.70) 60%, rgba(5,8,16,0.55) 100%)' }} />
        {/* subtle grid overlay */}
        <div className="absolute inset-0 grid-bg opacity-30" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24">
          <nav className="flex items-center gap-2 text-xs mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
            <Link to="/seo" className="hover:text-blue-400 transition-colors" style={{ color: 'rgba(255,255,255,0.5)' }}>SEO</Link>
            <span>/</span>
            <span style={{ color: 'rgba(255,255,255,0.75)' }}>Local SEO &amp; Map Pack</span>
          </nav>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6"
              style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', color: '#10b981' }}>
              <MapPin size={12} /> Local SEO &amp; Google Map Pack
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6" style={{ color: 'white' }}>
              {heroPlain}<br /><span style={{ background: 'linear-gradient(120deg,#10b981,#34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{heroGrad}</span>
            </h1>
            <p className="text-xl mb-8 leading-relaxed" style={{ color: 'rgba(255,255,255,0.85)' }}>
              {heroDesc}
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <Link to="/contact" className="btn-primary">Get Map Pack Audit <ArrowRight size={14} /></Link>
              <Link to="/seo" className="btn-secondary">All SEO Services</Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
              {[
                { v: '44%', l: 'Map Pack Click Share' },
                { v: '#1', l: 'Henderson Local SEO' },
                { v: '8', l: 'Multi-Location Clients' },
                { v: '195%', l: 'Avg Inquiry Increase' },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl p-4 text-center" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)' }}>
                  <div className="text-2xl font-black font-jakarta" style={{ color: '#34d399' }}>{s.v}</div>
                  <div className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map Pack Factors */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto" style={{ color: '#10b981', borderColor: 'rgba(16,185,129,0.25)', background: 'rgba(16,185,129,0.06)' }}>Map Pack Ranking Factors</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">Every Signal That Matters</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mapPackFactors.map((item) => (
              <div key={item.title} className="service-card" style={{ borderColor: 'rgba(16,185,129,0.15)' }}>
                <CheckCircle size={16} className="text-emerald-400 mb-3" />
                <h3 className="text-sm font-bold mb-2" style={{ color: 'var(--text-h)' }}>{item.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-location + Map Pack visual */}
      <section className="py-12" style={{ background: 'var(--bg)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div>
              <div className="section-label" style={{ color: '#10b981', borderColor: 'rgba(16,185,129,0.25)', background: 'rgba(16,185,129,0.06)' }}>Multi-Location Expertise</div>
              <h2 className="text-3xl font-black font-jakarta mb-6">Las Vegas Multi-Location Local SEO</h2>
              <div className="space-y-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                <p>Managing local SEO for multiple Las Vegas locations requires a sophisticated, coordinated approach. Each location needs its own optimized GBP, location-specific landing pages, and individual citation profiles — while maintaining consistent brand messaging across the entire operation.</p>
                <p>I managed the full local SEO buildout for Virtue Recovery Centers across 8 locations in Nevada, Texas, and Arizona — increasing organic inquiries by 195% and achieving Map Pack placement for all priority locations.</p>
              </div>
              <div className="mt-8 p-6 rounded-2xl" style={{ background: 'white', border: '1px solid rgba(16,185,129,0.2)' }}>
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} size={13} className="text-emerald-500 fill-emerald-500" />)}
                </div>
                <p className="text-sm italic mb-3" style={{ color: 'var(--text-muted)' }}>"Steffan developed a comprehensive SEO strategy across 8 locations that drove measurable increases in admissions. His local SEO knowledge is unmatched."</p>
                <div className="text-sm font-semibold" style={{ color: 'var(--text-h)' }}>Jennifer Walsh</div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Marketing Director, Virtue Recovery Centers</div>
              </div>
            </div>
            <div>
              {/* Styled Google 3-Pack mockup */}
              <div className="rounded-2xl overflow-hidden mb-6 shadow-lg" style={{ border: '1px solid rgba(16,185,129,0.2)' }}>
                <div className="px-4 py-3 flex items-center gap-2" style={{ background: 'linear-gradient(135deg, #0e1a2b, #0e2340)' }}>
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  </div>
                  <div className="flex-1 rounded-md px-3 py-1 text-xs" style={{ background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.5)' }}>
                    google.com/maps
                  </div>
                </div>
                <div className="p-4" style={{ background: '#f9fafb' }}>
                  <div className="text-xs font-medium text-slate-500 mb-3">Top 3 results for "plumber las vegas"</div>
                  {[
                    { name: 'Your Business', stars: 4.9, reviews: 127, badge: true },
                    { name: 'Competitor A', stars: 4.3, reviews: 89, badge: false },
                    { name: 'Competitor B', stars: 4.1, reviews: 44, badge: false },
                  ].map((biz, i) => (
                    <div key={i} className={`flex items-center gap-3 p-3 rounded-xl mb-2 ${biz.badge ? 'ring-2 ring-emerald-400' : ''}`}
                      style={{ background: 'white', border: '1px solid #e5e7eb' }}>
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                        style={{ background: biz.badge ? 'linear-gradient(135deg,#10b981,#34d399)' : '#e5e7eb', color: biz.badge ? 'white' : '#9ca3af' }}>
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-slate-800 truncate">{biz.name}</div>
                        <div className="flex items-center gap-1 mt-0.5">
                          <span className="text-xs font-semibold text-amber-500">{biz.stars}</span>
                          <div className="flex">
                            {[...Array(5)].map((_, j) => (
                              <svg key={j} className="w-2.5 h-2.5 text-amber-400 fill-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.97c.3.921-.755 1.688-1.54 1.118l-3.386-2.46a1 1 0 00-1.175 0l-3.386 2.46c-.784.57-1.838-.197-1.54-1.118l1.287-3.97a1 1 0 00-.364-1.118L2.045 9.397c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.97z"/></svg>
                            ))}
                          </div>
                          <span className="text-xs text-slate-400">({biz.reviews})</span>
                        </div>
                      </div>
                      {biz.badge && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981' }}>Your spot</span>}
                    </div>
                  ))}
                </div>
              </div>

              <h3 className="text-xl font-bold font-jakarta mb-4" style={{ color: 'var(--text-h)' }}>Las Vegas Service Areas</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {serviceAreas.map((area) => (
                  <span key={area} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm"
                    style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)', color: 'var(--text-muted)' }}>
                    <MapPin size={11} className="text-emerald-500" /> {area}
                  </span>
                ))}
              </div>
              <div className="space-y-3">
                {[
                  { label: 'GBP Optimization', pct: 95 },
                  { label: 'Citation Building', pct: 90 },
                  { label: 'Review Management', pct: 88 },
                  { label: 'Local Link Building', pct: 85 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span style={{ color: 'var(--text-muted)' }}>{item.label}</span>
                      <span style={{ color: '#10b981' }}>{item.pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ background: 'rgba(16,185,129,0.08)' }}>
                      <div className="h-full rounded-full" style={{ width: `${item.pct}%`, background: 'linear-gradient(90deg,#10b981,#34d399)' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="rounded-3xl p-12" style={{ background: 'linear-gradient(135deg,rgba(16,185,129,0.08),rgba(16,185,129,0.04))', border: '1px solid rgba(16,185,129,0.2)' }}>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Get in the <span style={{ background: 'linear-gradient(120deg,#10b981,#34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Map Pack</span></h2>
            <p className="mb-8" style={{ color: 'var(--text-muted)' }}>Free Google Business Profile audit showing exactly what's preventing you from ranking in the Las Vegas 3-Pack.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">Free GBP Audit <ArrowRight size={14} /></Link>
              <a href="tel:+17253016081" className="btn-secondary"><Phone size={14} /> 725-301-6081</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
