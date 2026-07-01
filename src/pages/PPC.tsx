import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Zap, Target, CheckCircle, Phone, DollarSign, BarChart3, Sparkles } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const ppcServices = [
  { title: 'Google Ads (Search & Performance Max)', desc: 'Highly targeted search campaigns optimized for conversions, e-commerce tracking, and full return-on-ad-spend measurement.' },
  { title: 'Meta Ads (Facebook & Instagram)', desc: 'Audience targeting, creative testing, and campaign optimization to maximize lead generation and sales on Meta platforms.' },
  { title: 'Display Advertising', desc: 'Reach customers across the web with strategic display campaigns, remarketing, and brand awareness on the Google Display Network.' },
  { title: 'Remarketing Campaigns', desc: 'Bring back website visitors with targeted ads showing them products, services, or special offers tailored to their behavior.' },
  { title: 'Shopping Campaigns', desc: 'E-commerce product promotion on Google Shopping, optimized feed management, and competitive bidding strategies.' },
  { title: 'LinkedIn & Managed Placements', desc: 'B2B advertising on LinkedIn, Microsoft Ads, and premium placements for high-value audience targeting.' },
  { title: 'Landing Page Optimization', desc: 'Custom landing pages designed to convert PPC traffic. A/B testing, CRO, and conversion rate optimization.' },
  { title: 'Conversion Tracking & Analytics', desc: 'Enterprise-level tracking setup, attribution modeling, and data analysis to prove and improve ROI.' },
];

export default function PPC() {
  const h = usePageSection('ppc', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'At Scale.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Profitable PPC';
  const heroDesc = h?.content ?? 'Stop wasting money on ads. We build high-performance PPC campaigns that generate profitable leads and sales — with full transparency on every dollar spent.';
  return (
    <>
      {/* Hero — split with ROI image */}
      <section className="page-hero grid-bg overflow-hidden">
        <div className="glow-dot w-[600px] h-[400px] top-0 right-0" style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-label" style={{ color: '#d97706', borderColor: 'rgba(245,158,11,0.25)', background: 'rgba(245,158,11,0.06)' }}>
                <DollarSign size={12} /> Pay-Per-Click Advertising
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6">
                {heroPlain}<br /><span style={{ background: 'linear-gradient(120deg,#f59e0b,#fbbf24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{heroGrad}</span>
              </h1>
              <p className="text-xl mb-8 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {heroDesc}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link to="/contact" className="btn-primary">Free PPC Audit <ArrowRight size={14} /></Link>
                <Link to="/digital-marketing" className="btn-secondary">Marketing Strategy</Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl">
                {[
                  { v: '4.2x', l: 'Average ROAS' },
                  { v: '$15M+', l: 'Ad Spend Managed' },
                  { v: '250+', l: 'Campaigns Live' },
                  { v: '52%', l: 'Cost Reduction' },
                ].map((s) => (
                  <div key={s.l} className="stat-card" style={{ borderColor: 'rgba(245,158,11,0.15)' }}>
                    <div className="text-2xl font-black font-jakarta" style={{ background: 'linear-gradient(120deg,#f59e0b,#fbbf24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.v}</div>
                    <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero image panel */}
            <div className="hidden lg:block relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '4/3' }}>
                <img
                  src="https://images.pexels.com/photos/6476808/pexels-photo-6476808.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="PPC advertising analytics"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.2) 0%, rgba(18,96,200,0.2) 100%)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Comprehensive PPC</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">PPC Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ppcServices.map((svc) => (
              <div key={svc.title} className="service-card">
                <CheckCircle size={18} className="mb-3" style={{ color: 'var(--blue)' }} />
                <h3 className="text-sm font-bold mb-2" style={{ color: 'var(--text-h)' }}>{svc.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-12" style={{ background: 'var(--bg)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Multi-Platform Expertise</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">We Master All Major Platforms</h2>
            <p className="max-w-xl mx-auto" style={{ color: 'var(--text-muted)' }}>Your customers are on multiple platforms. We reach them where they are with targeted, optimized campaigns.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                platform: 'Google Ads',
                desc: 'Search ads for high-intent keywords, Performance Max for e-commerce, and display for brand awareness.',
                strength: 'Highest intent, immediate results',
              },
              {
                platform: 'Meta Ads (Facebook & Instagram)',
                desc: 'Visual storytelling, precise audience targeting, and dynamic retargeting for Las Vegas customers.',
                strength: 'Largest audience reach, creative flexibility',
              },
              {
                platform: 'Microsoft Ads',
                desc: 'Less competitive than Google, often lower CPC with strong intent from Bing and Edge users.',
                strength: 'Lower cost, underutilized opportunity',
              },
              {
                platform: 'LinkedIn Ads',
                desc: 'B2B lead generation, thought leadership, and professional targeting for Las Vegas businesses.',
                strength: 'High-value professional audience',
              },
            ].map((item) => (
              <div key={item.platform} className="p-6 rounded-2xl" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                <h3 className="text-lg font-bold mb-3" style={{ color: 'var(--text-h)' }}>{item.platform}</h3>
                <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
                <div className="flex items-center gap-2">
                  <TrendingUp size={14} style={{ color: 'var(--blue)' }} />
                  <span className="text-xs font-semibold" style={{ color: 'var(--sky)' }}>{item.strength}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategy */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="section-label">Our Approach</div>
              <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-6">PPC Done Right</h2>
              <div className="space-y-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                <p>Most PPC agencies optimize for clicks or impressions. We optimize for profit. Every decision is made with ROI in mind.</p>
                <p>We start with comprehensive account audits, competitive analysis, and audience research. Then we build campaigns from scratch with proper structure, targeting, and tracking.</p>
                <p>Continuous monitoring, testing, and optimization ensure your costs go down and conversions go up.</p>
              </div>
              <div className="mt-8 space-y-3">
                {[
                  'Account audit and competitive analysis',
                  'Campaign structure and organization',
                  'Keyword research and bid strategy',
                  'Ad copywriting and creative testing',
                  'Landing page optimization',
                  'Conversion tracking setup',
                  'Weekly monitoring and optimization',
                  'Monthly performance reports',
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle size={16} className="mt-1 flex-shrink-0" style={{ color: 'var(--blue)' }} />
                    <span className="text-sm" style={{ color: 'var(--text-body)' }}>{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-jakarta mb-6" style={{ color: 'var(--text-h)' }}>Results We Deliver</h3>
              <div className="space-y-4">
                {[
                  { metric: 'Quality Score', before: '5/10', after: '8.5/10' },
                  { metric: 'Cost Per Conversion', before: '$85', after: '$34' },
                  { metric: 'Conversion Rate', before: '2.1%', after: '5.8%' },
                  { metric: 'Return on Ad Spend', before: '1.8x', after: '4.2x' },
                  { metric: 'Account Efficiency', before: '40%', after: '87%' },
                  { metric: 'Monthly Leads', before: '24', after: '156' },
                ].map((result) => (
                  <div key={result.metric} className="flex items-center justify-between p-4 rounded-xl" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                    <span className="text-sm font-semibold" style={{ color: 'var(--text-body)' }}>{result.metric}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{result.before}</span>
                      <ArrowRight size={12} style={{ color: 'var(--blue)' }} />
                      <span className="text-sm font-bold" style={{ color: 'var(--sky)' }}>{result.after}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-12" style={{ background: 'var(--bg)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">The Framework</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">How We Build Profitable PPC</h2>
          </div>
          <div className="space-y-6">
            {[
              { num: '1', title: 'Audit & Strategy', desc: 'Analyze your current campaigns, competitors, and business goals. Identify inefficiencies and opportunities.' },
              { num: '2', title: 'Build & Structure', desc: 'Design optimal account architecture with proper campaigns, ad groups, and targeting for maximum efficiency.' },
              { num: '3', title: 'Launch & Optimize', desc: 'Deploy campaigns with all best practices implemented. Monitor performance and make data-driven adjustments daily.' },
              { num: '4', title: 'Test & Scale', desc: 'A/B test creative, copy, bidding strategies, and audiences. Scale what works, pause what doesn\'t.' },
              { num: '5', title: 'Report & Improve', desc: 'Monthly performance reviews, ROI analysis, and strategic recommendations for continuous improvement.' },
            ].map((step) => (
              <div key={step.num} className="flex gap-6 items-start p-6 rounded-xl" style={{ background: 'white', border: '1px solid #E4EAF2' }}>
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold"
                  style={{ background: 'linear-gradient(135deg, #1260C8, #3B92F5)', color: 'white' }}>
                  {step.num}
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-h)' }}>{step.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Budget */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Investment Options</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Flexible Budget Models</h2>
            <p className="max-w-xl mx-auto" style={{ color: 'var(--text-muted)' }}>We work with businesses at all scales — from $500/month to $500k+ monthly ad spend.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Small Business',
                budget: '$500 - $2,000',
                focus: 'Local search, limited platforms, essential optimization',
              },
              {
                name: 'Growing Business',
                budget: '$2,000 - $10,000',
                focus: 'Multi-platform campaigns, advanced targeting, full optimization',
              },
              {
                name: 'Enterprise',
                budget: '$10,000+',
                focus: 'Full-funnel orchestration, dedicated team, advanced analytics',
              },
            ].map((model) => (
              <div key={model.name} className="p-6 rounded-2xl text-center" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-h)' }}>{model.name}</h3>
                <div className="text-2xl font-black gradient-text font-jakarta mb-4">{model.budget}/month</div>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{model.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="relative rounded-3xl p-12 overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(18,96,200,0.08), rgba(18,96,200,0.05))', border: '1px solid rgba(18,96,200,0.2)' }}>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Get Your <span className="gradient-text">ROAS Up</span></h2>
            <p className="mb-8" style={{ color: 'var(--text-muted)' }}>Free PPC audit showing your current performance, opportunities for improvement, and projected ROI improvements.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">Free PPC Audit <ArrowRight size={14} /></Link>
              <a href="tel:+17253016081" className="btn-secondary"><Phone size={14} /> 725-301-6081</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
