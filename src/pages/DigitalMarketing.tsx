import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, BarChart3, Zap, Target, CheckCircle, Phone, Users, Megaphone, BarChart2 } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const digitalMarketingServices = [
  { title: 'Marketing Strategy', desc: 'Comprehensive analysis of your market, competitors, and audience. We develop a full-funnel strategy that drives awareness, engagement, and conversions.' },
  { title: 'Funnel Architecture', desc: 'Designed conversion funnels from top-of-funnel awareness through retention and advocacy. Each stage optimized for maximum performance.' },
  { title: 'Multi-Channel Campaigns', desc: 'Orchestrated campaigns across Google, Meta, LinkedIn, email, SMS, and display advertising for maximum reach and impact.' },
  { title: 'Lead Generation Optimization', desc: 'Strategic lead capture, qualification, and nurturing systems that fill your sales pipeline with pre-qualified prospects.' },
  { title: 'Conversion Rate Optimization', desc: 'Data-driven landing page, checkout, and form optimization to maximize the value of your traffic.' },
  { title: 'Marketing Attribution', desc: 'Multi-touch attribution modeling to understand exactly which channels, campaigns, and touchpoints drive real revenue.' },
  { title: 'Analytics & Dashboards', desc: 'Real-time reporting and dashboards showing revenue impact, customer acquisition cost, lifetime value, and ROI by channel.' },
  { title: 'Integration & Automation', desc: 'Connect all your tools — CRM, email, ad platforms, analytics — into a seamless system that works 24/7 automatically.' },
];

export default function DigitalMarketing() {
  const h = usePageSection('digital-marketing', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'Drives Revenue.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Digital Marketing That';
  const heroDesc = h?.content ?? 'Most Las Vegas agencies focus on vanity metrics. We focus on revenue. Our full-funnel strategies generate qualified leads, conversions, and customers — with complete transparency on ROI.';
  return (
    <>
      {/* Hero */}
      <section className="page-hero grid-bg overflow-hidden">
        <div className="glow-dot w-[600px] h-[400px] top-0 left-1/4 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(18,96,200,0.1) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-label">
                <Megaphone size={12} /> Full-Funnel Digital Marketing
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6">
                {heroPlain}<br /><span className="gradient-text">{heroGrad}</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mb-8 leading-relaxed">
                {heroDesc}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link to="/contact" className="btn-primary">Start Digital Strategy <ArrowRight size={14} /></Link>
                <Link to="/ppc" className="btn-secondary">Paid Ads <Zap size={14} /></Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
                {[
                  { v: '2.8x', l: 'Avg ROAS' },
                  { v: '150+', l: 'Campaigns Managed' },
                  { v: '$12M+', l: 'Revenue Generated' },
                  { v: '42%', l: 'Lead Cost Reduction' },
                ].map((s) => (
                  <div key={s.l} className="stat-card">
                    <div className="text-2xl font-black gradient-text font-jakarta">{s.v}</div>
                    <div className="text-xs text-slate-400 mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '4/3' }}>
                <img
                  src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Digital marketing strategy team"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(18,96,200,0.2) 0%, rgba(59,146,245,0.1) 100%)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Complete Integration</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">Full-Funnel Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {digitalMarketingServices.map((svc) => (
              <div key={svc.title} className="service-card">
                <CheckCircle size={18} className="text-blue-500 mb-3" />
                <h3 className="text-sm font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Full Funnel */}
      <section className="py-12" style={{ background: 'rgba(18,96,200,0.03)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Strategic Framework</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">The Digital Marketing Funnel</h2>
            <p className="text-slate-400 max-w-xl mx-auto">Every stage of your customer journey requires a different strategy. We orchestrate them all.</p>
          </div>
          <div className="space-y-6">
            {[
              {
                stage: 'Awareness',
                desc: 'Build brand awareness and reach ideal customers through SEO, content, paid search, display, and social media.',
                channels: ['Organic Search', 'Paid Search', 'Social Media', 'Content Marketing', 'Display Ads'],
              },
              {
                stage: 'Consideration',
                desc: 'Engage prospects who are actively researching. Provide valuable content, testimonials, and comparisons.',
                channels: ['Email Nurture', 'Retargeting', 'Landing Pages', 'Webinars', 'Case Studies'],
              },
              {
                stage: 'Conversion',
                desc: 'Remove friction and objections. Optimize landing pages, checkout flows, and sales processes.',
                channels: ['CRO', 'Lead Forms', 'Checkout Optimization', 'Sales Chat', 'Sales Pages'],
              },
              {
                stage: 'Retention & Advocacy',
                desc: 'Turn customers into repeat buyers and advocates. Build loyalty and generate referrals.',
                channels: ['Email Marketing', 'SMS', 'Community', 'Loyalty Programs', 'Referral Systems'],
              },
            ].map((funnel) => (
              <div key={funnel.stage} className="p-6 rounded-2xl" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                <h3 className="text-lg font-bold text-white mb-3">{funnel.stage}</h3>
                <p className="text-slate-400 mb-4 text-sm">{funnel.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {funnel.channels.map((ch) => (
                    <span key={ch} className="px-3 py-1 rounded-lg text-xs font-semibold text-white"
                      style={{ background: 'rgba(18,96,200,0.22)' }}>
                      {ch}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialization */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="section-label">Las Vegas Digital Expertise</div>
              <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-6">We Understand Las Vegas Marketing</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>Las Vegas isn't just another market. You're competing for tourists, locals, and transient populations. You have seasonal fluctuations driven by conventions, events, and entertainment cycles.</p>
                <p>We've spent years understanding Las Vegas customer behavior — from the consumer market to B2B service providers. We know which channels work here, what messaging resonates, and how to compete effectively.</p>
              </div>
              <div className="mt-8 space-y-3">
                {[
                  'Event-driven marketing strategies',
                  'Tourism and local intent optimization',
                  'Multi-location Las Vegas businesses',
                  'Convention and visitor targeting',
                  'Seasonal campaign planning',
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-blue-500 mt-1 flex-shrink-0" />
                    <span className="text-sm text-slate-300">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-jakarta text-white">Our Proven Results</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { metric: 'Avg Client ROI', value: '280%' },
                  { metric: 'Lead Volume', value: '+340%' },
                  { metric: 'Cost Per Lead', value: '-52%' },
                  { metric: 'Conversion Rate', value: '+156%' },
                  { metric: 'Customer LTV', value: '+185%' },
                  { metric: 'Campaign Velocity', value: '+420%' },
                ].map((result) => (
                  <div key={result.metric} className="p-4 rounded-xl" style={{ background: 'rgba(18,96,200,0.06)', border: '1px solid rgba(18,96,200,0.12)' }}>
                    <div className="text-2xl font-black gradient-text font-jakarta mb-1">{result.value}</div>
                    <div className="text-xs text-slate-400">{result.metric}</div>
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
          <div className="relative rounded-3xl p-12 overflow-hidden"
            style={{ background: 'linear-gradient(140deg, rgba(18,96,200,0.08), rgba(59,146,245,0.05))', border: '1px solid rgba(18,96,200,0.2)' }}>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Get More <span className="gradient-text">Qualified Leads</span></h2>
            <p className="text-slate-400 mb-8">Schedule a free digital marketing consultation. We'll analyze your current funnel and show you exactly where the opportunities are.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">Free Strategy Session <ArrowRight size={14} /></Link>
              <a href="tel:+17253016081" className="btn-secondary"><Phone size={14} /> 725-301-6081</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
