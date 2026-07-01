import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, TrendingUp, Search, Target, Globe, MapPin, Zap, BarChart3, Star, Phone } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const seoServices = [
  { title: 'Technical SEO Audit', desc: 'Comprehensive crawl analysis, site architecture review, Core Web Vitals optimization, and indexability fixes.' },
  { title: 'On-Page Optimization', desc: 'Title tags, meta descriptions, header structure, internal linking, schema markup, and E-E-A-T signals.' },
  { title: 'Off-Page Authority Building', desc: 'White-hat link acquisition, digital PR, brand mentions, and authority domain outreach.' },
  { title: 'Content Strategy', desc: 'Keyword research, content gap analysis, topical authority mapping, and content calendar creation.' },
  { title: 'Local SEO', desc: 'Google Business Profile optimization, citation building, local schema, and Map Pack domination.' },
  { title: 'Competitor Analysis', desc: 'Deep dive into competitor strategies, backlink profiles, and content approaches to identify opportunities.' },
  { title: 'Algorithm Recovery', desc: 'Expert recovery from Panda, Penguin, Helpful Content, Spam updates, and manual penalties.' },
  { title: 'Reporting & Analytics', desc: 'Custom dashboards, monthly reports, and data-driven strategy adjustments.' },
];

const industries = ['Legal', 'Healthcare', 'Real Estate', 'E-Commerce', 'Hospitality', 'Finance', 'SaaS', 'Entertainment', 'Retail', 'Automotive', 'Home Services', 'Restaurants'];

const faqs = [
  { q: 'How long does SEO take to show results in Las Vegas?', a: 'For most competitive Las Vegas keywords, you can expect to see meaningful movement within 3-6 months. Highly competitive terms like "Las Vegas personal injury lawyer" may take 6-12 months for top rankings. Local SEO and less competitive niches often see results in 60-90 days.' },
  { q: 'What makes Las Vegas SEO different from other markets?', a: 'Las Vegas is unique because you are competing for both local residents AND 42 million annual tourists. Effective LV SEO requires balancing local intent signals for the residential market with broader transactional optimization for visitors. The tourism angle creates keyword opportunities that most local SEO practitioners miss.' },
  { q: 'Do you guarantee first page rankings?', a: 'No ethical SEO professional guarantees specific rankings — Google\'s algorithm makes that impossible. What I do guarantee is transparent reporting, proven methodologies, and a data-driven approach that has consistently produced first-page results for my clients across hundreds of competitive Las Vegas keywords.' },
  { q: 'What is included in a free SEO audit?', a: 'The free audit includes a technical site crawl, on-page optimization review, backlink profile analysis, local SEO assessment, competitor comparison, and a prioritized action plan with estimated impact and effort for each recommendation.' },
];

export default function SEO() {
  const h = usePageSection('seo', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'That Ranks.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Las Vegas SEO';
  const heroDesc = h?.content ?? 'Dominate organic search in one of the most competitive markets in America. Nearly 20 years of proven SEO results for Las Vegas, Henderson, and Summerlin businesses.';
  return (
    <>
      {/* Hero — split layout */}
      <section className="page-hero grid-bg overflow-hidden">
        <div className="glow-dot w-[600px] h-[400px] top-0 left-1/4 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(18,96,200,0.1) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-label">
                <MapPin size={12} /> Las Vegas SEO Expert
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6">
                {heroPlain}<br /><span className="gradient-text">{heroGrad}</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mb-8 leading-relaxed">
                {heroDesc}
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                <Link to="/contact" className="btn-primary">Get Free SEO Audit <ArrowRight size={14} /></Link>
                <Link to="/seo/local-seo" className="btn-secondary">Local SEO <MapPin size={14} /></Link>
                <Link to="/seo/geo" className="btn-secondary">GEO / AI Search <Globe size={14} /></Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-3xl">
                {[
                  { v: '340%', l: 'Avg Traffic Growth' },
                  { v: 'Dozens', l: 'Clients Ranked' },
                  { v: '20+', l: 'Years Experience' },
                  { v: '95%', l: 'Client Retention' },
                ].map((s) => (
                  <div key={s.l} className="stat-card">
                    <div className="text-2xl font-black gradient-text font-jakarta">{s.v}</div>
                    <div className="text-xs text-slate-500 mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero image panel */}
            <div className="hidden lg:block relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '4/3' }}>
                <img
                  src="https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="SEO analytics and data analysis"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(18,96,200,0.35) 0%, rgba(59,146,245,0.15) 100%)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">What's Included</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">Complete SEO Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {seoServices.map((svc) => (
              <div key={svc.title} className="service-card">
                <CheckCircle size={18} className="text-amber-400 mb-3" />
                <h3 className="text-sm font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Las Vegas Focus */}
      <section className="py-12 relative overflow-hidden">
        {/* Background image strip */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            alt=""
            className="w-full h-full object-cover opacity-[0.04]"
          />
        </div>
        <div className="absolute inset-0 z-0" style={{ background: 'rgba(18,96,200,0.02)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="section-label">Las Vegas Market Expertise</div>
              <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-6">Why Las Vegas SEO Is Uniquely Competitive</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>Las Vegas is not just another local market. You are competing for <strong className="text-white">42 million annual visitors</strong> plus 2.2 million residents — creating a dual-audience challenge that demands specialized expertise.</p>
                <p>Most SEO agencies treat Las Vegas like any other city. I have spent nearly 20 years studying this market's unique search patterns, seasonal fluctuations tied to conventions and events, and the interplay between tourist and local intent signals.</p>
                <p>From the Strip to Summerlin, from Henderson to North Las Vegas — each area has distinct competitive dynamics, keyword patterns, and consumer behaviors that require tailored strategies.</p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-2">
                {['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas', 'Boulder City', 'Mesquite', 'Paradise', 'Enterprise'].map((area) => (
                  <div key={area} className="flex items-center gap-2 text-sm text-slate-300">
                    <MapPin size={13} className="text-amber-400" /> {area}
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-jakarta text-white">Industries I Serve in Las Vegas</h3>
              <div className="flex flex-wrap gap-2">
                {industries.map((ind) => (
                  <span key={ind} className="px-3 py-1.5 rounded-lg text-sm font-medium"
                    style={{ background: 'rgba(18,96,200,0.06)', border: '1px solid rgba(18,96,200,0.12)', color: 'var(--text-muted)' }}>
                    {ind}
                  </span>
                ))}
              </div>
              <div className="mt-6 p-6 rounded-2xl" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                <div className="flex items-center gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-sm text-slate-400 italic mb-3">"Steffan helped us go from page 3 to the top 3 positions for our target keywords. His understanding of competitive Las Vegas SEO is remarkable."</p>
                <div className="text-sm font-semibold text-white">David Mercer</div>
                <div className="text-xs text-slate-400">Managing Partner, Eric Roy Law Firm</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Algorithm Expertise */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">20 Years of Algorithm Knowledge</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Every Update. Every Change.</h2>
            <p className="text-slate-400 max-w-xl mx-auto">From Florida 2003 to Helpful Content 2024 — I have navigated every major Google algorithm shift and know exactly how to build sites that endure.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {[
              { name: 'E-E-A-T Optimization', desc: 'Experience, Expertise, Authoritativeness, and Trustworthiness signals that Google values most.' },
              { name: 'Core Web Vitals', desc: 'LCP, CLS, INP optimization for maximum Page Experience scores and ranking signals.' },
              { name: 'Helpful Content', desc: 'People-first content strategies that align with Google\'s HCU guidelines.' },
              { name: 'AI Overviews', desc: 'Optimization for Google\'s SGE/AI Overview inclusion and prominent citation.' },
              { name: 'Structured Data', desc: 'Schema markup implementation for rich results, featured snippets, and knowledge panels.' },
              { name: 'Mobile-First SEO', desc: 'Technical optimization for Google\'s mobile-first indexing requirements.' },
            ].map((item) => (
              <div key={item.name} className="service-card">
                <Zap size={16} className="text-amber-400 mb-3" />
                <h3 className="text-sm font-bold text-white mb-2">{item.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12" style={{ background: 'rgba(18,96,200,0.02)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black font-jakarta">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="p-6 rounded-2xl" style={{ background: 'white', border: '1px solid #E4EAF2' }}>
                <h3 className="text-sm font-bold text-white mb-3">{faq.q}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="relative rounded-3xl p-12 overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(18,96,200,0.06), rgba(59,146,245,0.05))', border: '1px solid rgba(18,96,200,0.2)' }}>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Start Ranking Higher in <span className="gradient-text">Las Vegas</span></h2>
            <p className="text-slate-400 mb-8">Get a free, no-obligation SEO audit showing exactly where you stand and what it takes to dominate your Las Vegas market.</p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <Link to="/contact" className="btn-primary">Free SEO Audit <ArrowRight size={14} /></Link>
              <a href="tel:+17253016081" className="btn-secondary"><Phone size={14} /> 725-301-6081</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
