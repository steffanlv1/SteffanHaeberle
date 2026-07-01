import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, CheckCircle, Database, TrendingUp, Phone, Zap } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const services = [
  { title: 'GA4 Setup & Configuration', desc: 'Complete Google Analytics 4 implementation with custom dimensions, event tracking, and conversion configuration.' },
  { title: 'Data Studio / Looker Dashboards', desc: 'Custom reporting dashboards that surface the KPIs that actually matter to your business goals.' },
  { title: 'Conversion Rate Optimization', desc: 'Data-driven CRO using heatmaps, session recordings, and A/B testing to increase conversion rates.' },
  { title: 'Attribution Modeling', desc: 'Understanding which channels truly drive revenue with multi-touch attribution beyond last-click.' },
  { title: 'SEO Analytics', desc: 'Deep integration of GSC, GA4, and rank tracking data into unified SEO performance reporting.' },
  { title: 'PPC Analytics', desc: 'Cross-platform paid media reporting with ROAS optimization and budget allocation recommendations.' },
  { title: 'Customer Journey Analysis', desc: 'Mapping the full customer path from first touch to purchase to identify optimization opportunities.' },
  { title: 'Predictive Analytics', desc: 'Machine learning models for customer lifetime value prediction, churn prevention, and demand forecasting.' },
];

const tools = ['Google Analytics 4', 'Google Looker Studio', 'Google Search Console', 'Google Tag Manager', 'Hotjar', 'Microsoft Clarity', 'SEMrush', 'Ahrefs', 'Screaming Frog', 'Tableau', 'Power BI', 'BigQuery'];

export default function Analytics() {
  const h = usePageSection('analytics', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'Measurable Results.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Data-Driven Decisions.';
  const heroDesc = h?.content ?? 'Stop guessing. Start knowing. I transform raw marketing data into clear, actionable insights that drive revenue growth and optimize every dollar you spend.';
  return (
    <>
      <section className="page-hero grid-bg overflow-hidden">
        <div className="glow-dot w-[600px] h-[400px] top-0 left-1/4 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(18,96,200,0.06) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-label"><BarChart3 size={12} /> Marketing Analytics &amp; Data</div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6">
                {heroPlain}<br /><span className="gradient-text">{heroGrad}</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mb-8 leading-relaxed">
                {heroDesc}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link to="/contact" className="btn-primary">Analytics Audit <ArrowRight size={14} /></Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
                {[
                  { v: '360°', l: 'Full Attribution View' },
                  { v: '12+', l: 'Analytics Platforms' },
                  { v: '47%', l: 'Avg CRO Improvement' },
                  { v: '100%', l: 'Data-Backed Strategy' },
                ].map((s) => (
                  <div key={s.l} className="stat-card">
                    <div className="text-2xl font-black gradient-text font-jakarta">{s.v}</div>
                    <div className="text-xs text-slate-400 mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block relative pb-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '4/3' }}>
                <img
                  src="https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Marketing analytics data dashboard"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(18,96,200,0.2) 0%, rgba(59,146,245,0.1) 100%)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">Analytics Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((svc) => (
              <div key={svc.title} className="service-card">
                <Database size={16} className="text-blue-600 mb-3" />
                <h3 className="text-sm font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12" style={{ background: 'rgba(18,96,200,0.03)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="section-label">Tools & Platforms</div>
              <h2 className="text-3xl font-black font-jakarta mb-6">Analytics Stack Expertise</h2>
              <p className="text-slate-400 leading-relaxed mb-6">Certified in the full Google Marketing Platform and experienced with enterprise analytics tools. I can work with your existing stack or build the ideal analytics infrastructure from scratch.</p>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span key={tool} className="px-3 py-1.5 rounded-lg text-sm" style={{ background: 'rgba(18,96,200,0.06)', border: '1px solid rgba(18,96,200,0.12)', color: '#64748b' }}>{tool}</span>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold font-jakarta text-white mb-4">What Good Analytics Unlocks</h3>
              {[
                'Know exactly which channels drive revenue — not just traffic',
                'Identify your highest-value customer segments',
                'Find the conversion bottlenecks killing your ROI',
                'Allocate budget to what actually works',
                'Predict future performance with confidence',
                'Justify every marketing investment with data',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                  <TrendingUp size={15} className="text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="rounded-3xl p-12" style={{ background: 'linear-gradient(135deg, rgba(18,96,200,0.08), rgba(59,146,245,0.05))', border: '1px solid rgba(18,96,200,0.2)' }}>
            <h2 className="text-3xl font-black font-jakarta mb-4">Turn Data Into <span className="gradient-text">Revenue</span></h2>
            <p className="text-slate-400 mb-8">Free analytics audit — discover what your data is telling you that you are not hearing.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">Free Analytics Audit <ArrowRight size={14} /></Link>
              <a href="tel:+17253016081" className="btn-secondary"><Phone size={14} /> 725-301-6081</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
