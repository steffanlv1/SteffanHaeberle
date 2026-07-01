import { Link } from 'react-router-dom';
import { ArrowRight, Search, BarChart3, MapPin, CheckCircle, Phone, TrendingUp } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const suites = [
  {
    name: 'Google Search Console',
    icon: Search,
    color: '#F59E0B',
    desc: 'The definitive tool for understanding how Google sees your website.',
    features: [
      'Performance report analysis (CTR, impressions, average position)',
      'Coverage issues identification and resolution',
      'Core Web Vitals monitoring and improvement',
      'Manual action penalty identification and recovery',
      'Structured data validation and rich result eligibility',
      'International targeting and hreflang validation',
      'URL inspection for indexability diagnosis',
      'Sitemap submission and monitoring',
    ],
  },
  {
    name: 'Google Analytics 4',
    icon: BarChart3,
    color: '#f59e0b',
    desc: 'Event-based analytics for a complete picture of the customer journey.',
    features: [
      'GA4 migration from Universal Analytics',
      'Custom event and conversion configuration',
      'Funnel visualization and drop-off analysis',
      'Audience building for remarketing campaigns',
      'Cross-channel attribution modeling',
      'Looker Studio custom dashboard creation',
      'Enhanced e-commerce tracking setup',
      'BigQuery export for advanced analysis',
    ],
  },
  {
    name: 'Google Business Profile (GMB)',
    icon: MapPin,
    color: '#10b981',
    desc: 'Your most powerful local SEO asset — fully optimized.',
    features: [
      'Complete profile optimization for maximum visibility',
      'Category selection and service area configuration',
      'Photo and video content optimization',
      'Weekly Google Post publishing strategy',
      'Q&A management and proactive answers',
      'Review generation and response management',
      'Product and service catalog setup',
      'Booking and appointment link integration',
    ],
  },
];

export default function GoogleSuite() {
  const h = usePageSection('google-suite', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'Google Ecosystem.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Master the Entire';
  const heroDesc = h?.content ?? 'Google Search Console, Google Analytics 4, Google Business Profile — certified expertise across the complete Google Marketing Platform to maximize your visibility and performance.';
  return (
    <>
      <section className="page-hero grid-bg overflow-hidden">
        <div className="glow-dot w-[600px] h-[400px] top-0 left-1/4 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(59,146,245,0.08) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-label"><Search size={12} /> Google Suite Expert</div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6">
                {heroPlain}<br /><span className="gradient-text">{heroGrad}</span>
              </h1>
              <p className="text-xl mb-8 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {heroDesc}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link to="/contact" className="btn-primary">Google Suite Audit <ArrowRight size={14} /></Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
                {[
                  { v: 'GSC', l: 'Search Console Expert' },
                  { v: 'GA4', l: 'Analytics Certified' },
                  { v: 'GMB', l: 'Business Profile Pro' },
                  { v: '20+', l: 'Years with Google Tools' },
                ].map((s) => (
                  <div key={s.l} className="stat-card">
                    <div className="text-2xl font-black gradient-text font-jakarta">{s.v}</div>
                    <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '4/3' }}>
                <img
                  src="https://images.pexels.com/photos/67112/pexels-photo-67112.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Google analytics dashboard on monitor"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(59,146,245,0.18) 0%, rgba(18,96,200,0.12) 100%)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          {suites.map((suite) => {
            const Icon = suite.icon;
            return (
              <div key={suite.name} className="rounded-3xl p-8" style={{ background: 'white', border: '1px solid #E4EAF2' }}>
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${suite.color}18` }}>
                        <Icon size={22} style={{ color: suite.color }} />
                      </div>
                      <div>
                        <h2 className="text-2xl font-black font-jakarta" style={{ color: 'var(--text-h)' }}>{suite.name}</h2>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{suite.desc}</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {suite.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                        <CheckCircle size={14} className="flex-shrink-0 mt-0.5" style={{ color: suite.color }} />
                        {feat}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-12" style={{ background: 'var(--bg)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black font-jakarta">Additional Google Tools</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Google Tag Manager', desc: 'Tag and tracking code management without developer dependencies.' },
              { name: 'Google Ads', desc: 'Search, Display, Shopping, and Video campaign management.' },
              { name: 'Google Merchant Center', desc: 'Product feed optimization for Shopping campaigns and free listings.' },
              { name: 'Google PageSpeed Insights', desc: 'Core Web Vitals analysis and performance optimization.' },
              { name: 'Google Data Studio (Looker)', desc: 'Custom marketing dashboards and automated reporting.' },
              { name: 'Google Keyword Planner', desc: 'Search volume and competition data for SEO and PPC strategy.' },
              { name: 'Google Trends', desc: 'Search trend analysis for content strategy and seasonal planning.' },
              { name: 'Google My Business Insights', desc: 'Local search performance analysis and customer action tracking.' },
            ].map((tool) => (
              <div key={tool.name} className="service-card">
                <TrendingUp size={15} className="mb-3" style={{ color: 'var(--blue)' }} />
                <h3 className="text-sm font-bold mb-2" style={{ color: 'var(--text-h)' }}>{tool.name}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{tool.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="rounded-3xl p-12" style={{ background: 'linear-gradient(140deg, rgba(18,96,200,0.08), rgba(18,96,200,0.05))', border: '1px solid rgba(18,96,200,0.2)' }}>
            <h2 className="text-3xl font-black font-jakarta mb-4">Google Suite <span className="gradient-text">Deep Dive</span></h2>
            <p className="mb-8" style={{ color: 'var(--text-muted)' }}>Free audit of your Google Search Console, GA4, and Google Business Profile to identify quick wins and long-term opportunities.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">Free Google Audit <ArrowRight size={14} /></Link>
              <a href="tel:+17253016081" className="btn-secondary"><Phone size={14} /> 725-301-6081</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
