import { Link } from 'react-router-dom';
import { ArrowRight, Users, Zap, Target, CheckCircle, Phone, TrendingUp, Network, BarChart3, Percent } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const affiliateServices = [
  { title: 'Affiliate Program Setup', desc: 'Design profitable affiliate commission structures, terms, and operations. Platform selection and configuration.' },
  { title: 'Partner Recruitment', desc: 'Identify, recruit, and onboard high-quality affiliates in your niche. Vet for quality and brand fit.' },
  { title: 'Commission Structure Optimization', desc: 'Design commission models that incentivize performance while protecting profit margins.' },
  { title: 'Tracking & Attribution', desc: 'Implement reliable tracking systems (ShareASale, CJ Affiliate, Impact) that accurately credit sales to partners.' },
  { title: 'Marketing Materials', desc: 'Create assets, banners, landing pages, and promotional materials that affiliates can use.' },
  { title: 'Affiliate Support & Training', desc: 'Ongoing support, best practices coaching, and resources to help partners succeed.' },
  { title: 'Performance Monitoring', desc: 'Real-time dashboards tracking affiliate performance, ROI, and payment processing.' },
  { title: 'Fraud Prevention', desc: 'Monitor for suspicious activity, invalid traffic, and fraudulent conversions.' },
];

const platforms = [
  { name: 'ShareASale', desc: 'Largest affiliate network with 40K+ merchants. Easy setup and reliable tracking.' },
  { name: 'CJ Affiliate', desc: 'Enterprise affiliate network for Fortune 500s. Deep analytics and premium support.' },
  { name: 'Impact', desc: 'Modern platform with influencer and strategic partnerships focus.' },
  { name: 'Rakuten Advertising', desc: 'Major retailer-focused network with strong brand recognition.' },
  { name: 'In-House Programs', desc: 'Custom affiliate platforms with white-label solutions for large programs.' },
];

export default function AffiliateMarketing() {
  const h = usePageSection('affiliate-marketing', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'At Scale.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Affiliate Marketing';
  const heroDesc = h?.content ?? 'Turn your Las Vegas business into a sales machine through affiliate partnerships. You only pay for results — affiliates do the work, you capture the revenue.';
  return (
    <>
      {/* Hero */}
      <section className="page-hero grid-bg">
        <div className="glow-dot w-[500px] h-[300px] top-0 left-1/2 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(18,96,200,0.08) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="section-label">
            <Network size={12} /> Affiliate Marketing
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6">
            {heroPlain}<br /><span className="gradient-text">{heroGrad}</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mb-8 leading-relaxed">
            {heroDesc}
          </p>
          <div className="flex flex-wrap gap-4 mb-8">
            <Link to="/contact" className="btn-primary">Start Affiliate Program <ArrowRight size={14} /></Link>
            <Link to="/digital-marketing" className="btn-secondary">Marketing Strategy</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
            {[
              { v: '50+', l: 'Programs Launched' },
              { v: '$8.2M', l: 'Affiliate Revenue' },
              { v: '300+', l: 'Active Partners' },
              { v: '3.2x', l: 'Avg ROI' },
            ].map((s) => (
              <div key={s.l} className="stat-card">
                <div className="text-2xl font-black gradient-text font-jakarta">{s.v}</div>
                <div className="text-xs text-slate-400 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Complete Program</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">Affiliate Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {affiliateServices.map((svc) => (
              <div key={svc.title} className="service-card">
                <CheckCircle size={18} className="text-blue-600 mb-3" />
                <h3 className="text-sm font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Affiliate Marketing */}
      <section className="py-12" style={{ background: 'rgba(18,96,200,0.03)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="section-label">Strategic Advantages</div>
              <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-6">Why Affiliate Marketing?</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>Affiliate marketing is performance-based marketing at its core. You only pay for results — every sale, lead, or action driven by an affiliate partner.</p>
                <p>Unlike paid ads where you pay upfront for uncertain results, affiliate programs let you leverage a network of partners who are incentivized to sell your products or services.</p>
                <p>It's scalable, cost-effective, and proven. For Las Vegas businesses, affiliate programs create new distribution channels and revenue streams.</p>
              </div>
              <div className="mt-8 space-y-3">
                {[
                  'Pay only for actual results',
                  'Leverage partner networks',
                  'Infinite scalability',
                  'Reduced customer acquisition costs',
                  'Access new markets and audiences',
                  'Build long-term partnerships',
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-blue-600 mt-1 flex-shrink-0" />
                    <span className="text-sm text-slate-300">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-jakarta text-white mb-6">Types of Affiliates</h3>
              {[
                {
                  type: 'Content Publishers',
                  desc: 'Bloggers, YouTubers, and media sites that recommend your products in articles and videos.',
                },
                {
                  type: 'Influencers',
                  desc: 'Social media personalities in your niche promoting to engaged audiences.',
                },
                {
                  type: 'Review Sites',
                  desc: 'Comparison and review platforms that influence purchase decisions.',
                },
                {
                  type: 'Email List Owners',
                  desc: 'Newsletter publishers with engaged subscriber bases.',
                },
                {
                  type: 'Coupons & Deals',
                  desc: 'Deal aggregators and coupon sites driving purchase-ready traffic.',
                },
                {
                  type: 'Complementary Businesses',
                  desc: 'Non-competing businesses recommending your products to their customers.',
                },
              ].map((item) => (
                <div key={item.type} className="p-3 rounded-lg" style={{ background: 'rgba(18,96,200,0.04)' }}>
                  <div className="text-sm font-semibold text-white mb-1">{item.type}</div>
                  <div className="text-xs text-slate-400">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Platform Options</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Affiliate Networks We Manage</h2>
            <p className="text-slate-400 max-w-xl mx-auto">We have expertise across all major affiliate platforms and custom solutions.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {platforms.map((platform) => (
              <div key={platform.name} className="p-6 rounded-2xl" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                <h3 className="text-lg font-bold text-white mb-2">{platform.name}</h3>
                <p className="text-sm text-slate-400">{platform.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commission Models */}
      <section className="py-12" style={{ background: 'rgba(18,96,200,0.03)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Profitable Models</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Commission Structures</h2>
            <p className="text-slate-400 max-w-xl mx-auto">Commission models vary based on industry, product type, and affiliate effort.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                model: 'Pay-Per-Sale (CPS)',
                rate: 'Typically 5-30% of sale',
                best: 'E-commerce and digital products',
                desc: 'Affiliate earns commission only on completed purchases. Lowest risk for merchant.',
              },
              {
                model: 'Pay-Per-Lead (CPL)',
                rate: '$5 - $100+ per qualified lead',
                best: 'Services, software, insurance',
                desc: 'Affiliate earns commission for qualifying leads sent to your sales team.',
              },
              {
                model: 'Pay-Per-Click (CPC)',
                rate: '$0.10 - $5 per click',
                best: 'Lead generation, traffic plays',
                desc: 'Affiliate earns small commission just for sending traffic to your site.',
              },
              {
                model: 'Tiered Commission',
                rate: 'Escalating based on performance',
                best: 'Performance-based scaling',
                desc: 'Higher commissions for top performers. Incentivizes growth and quality.',
              },
            ].map((item) => (
              <div key={item.model} className="p-6 rounded-2xl" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{item.model}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <Percent size={14} className="text-blue-600" />
                  <span className="text-sm font-semibold text-blue-600">{item.rate}</span>
                </div>
                <div className="mb-3">
                  <div className="text-xs text-slate-500 font-medium">Best for:</div>
                  <div className="text-sm text-slate-600">{item.best}</div>
                </div>
                <p className="text-sm text-slate-600 border-t border-slate-200 pt-3">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Implementation</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">From Strategy to Launch</h2>
          </div>
          <div className="space-y-6">
            {[
              { num: '1', title: 'Program Design', desc: 'Determine affiliate program model, commission structure, terms, and ROI targets.' },
              { num: '2', title: 'Platform Setup', desc: 'Configure affiliate platform (ShareASale, CJ, Impact, or custom) with tracking and automation.' },
              { num: '3', title: 'Partner Recruitment', desc: 'Identify and recruit high-quality affiliates in your niche. Vet for brand fit.' },
              { num: '4', title: 'Marketing Materials', desc: 'Create banners, emails, landing pages, and resources affiliates can use to promote.' },
              { num: '5', title: 'Ongoing Management', desc: 'Monitor performance, support partners, optimize commissions, prevent fraud, process payments.' },
            ].map((step) => (
              <div key={step.num} className="flex gap-6 items-start p-6 rounded-xl" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold"
                  style={{ background: 'linear-gradient(140deg, #1260C8, #3B92F5)', color: 'white' }}>
                  {step.num}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Las Vegas Opportunity */}
      <section className="py-12" style={{ background: 'rgba(18,96,200,0.03)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Local Advantage</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Affiliate Marketing in Las Vegas</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Tourism Revenue',
                desc: 'Leverage 42 million annual visitors through travel bloggers, review sites, and tourism affiliates.',
              },
              {
                title: 'Local Partnerships',
                desc: 'Build mutually beneficial relationships with Las Vegas businesses, chambers, and local networks.',
              },
              {
                title: 'Influencer Network',
                desc: 'Las Vegas has a vibrant influencer scene across entertainment, lifestyle, and hospitality.',
              },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-2xl text-center" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                <p className="text-sm text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="relative rounded-3xl p-12 overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(18,96,200,0.08), rgba(59,146,245,0.05))', border: '1px solid rgba(18,96,200,0.2)' }}>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Launch Your <span className="gradient-text">Affiliate Program</span></h2>
            <p className="text-slate-400 mb-8">Let's build a profitable affiliate program for your Las Vegas business. Free consultation on program structure and ROI potential.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">Start Your Program <ArrowRight size={14} /></Link>
              <a href="tel:+17253016081" className="btn-secondary"><Phone size={14} /> 725-301-6081</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
