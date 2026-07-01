import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Zap, Target, CheckCircle, Phone, MessageSquare, Bell, Search, TrendingUp } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const mobileServices = [
  { title: 'SMS Marketing Campaigns', desc: 'Text message campaigns for promotions, reminders, alerts, and customer updates. High open rates (98%) and engagement.' },
  { title: 'Push Notifications', desc: 'App-based push notifications to drive engagement, app opens, and conversions. Timing and targeting optimization.' },
  { title: 'Mobile SEO Optimization', desc: 'Optimize your site for mobile search. Mobile-first indexing, local mobile rankings, and on-the-go user experience.' },
  { title: 'App Store Optimization (ASO)', desc: 'Keyword research, app listing optimization, screenshot design, and review management for app store visibility.' },
  { title: 'Mobile Advertising', desc: 'Google App Campaigns, Meta mobile ads, in-app advertising, and mobile search ads for immediate visibility.' },
  { title: 'Conversational Marketing', desc: 'SMS/WhatsApp bots, chatbots, and messaging for customer support, lead qualification, and sales.' },
  { title: 'Mobile App Development', desc: 'Native and cross-platform apps built for engagement, monetization, and user retention.' },
  { title: 'Mobile Analytics & Tracking', desc: 'Mobile-specific analytics, user behavior tracking, cohort analysis, and retention metrics.' },
];

export default function MobileMarketing() {
  const h = usePageSection('mobile-marketing', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'In Your Pocket.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Mobile Marketing';
  const heroDesc = h?.content ?? '79% of Las Vegas consumers access the internet primarily on mobile. We deliver mobile-first strategies that reach, engage, and convert on phones and apps.';
  return (
    <>
      {/* Hero */}
      <section className="page-hero grid-bg overflow-hidden">
        <div className="glow-dot w-[600px] h-[400px] top-0 left-1/4 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(18,96,200,0.1) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-label">
                <Smartphone size={12} /> Mobile Marketing
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6">
                {heroPlain}<br /><span className="gradient-text">{heroGrad}</span>
              </h1>
              <p className="text-xl mb-8 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {heroDesc}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link to="/contact" className="btn-primary">Start Mobile Strategy <ArrowRight size={14} /></Link>
                <Link to="/digital-marketing" className="btn-secondary">Marketing Strategy</Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
                {[
                  { v: '79%', l: 'Mobile Internet Usage' },
                  { v: '98%', l: 'SMS Open Rate' },
                  { v: '340%', l: 'Avg Mobile ROI' },
                  { v: '2.4s', l: 'Avg Response Time' },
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
                  src="https://images.pexels.com/photos/6214476/pexels-photo-6214476.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Mobile marketing on smartphone"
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
            <div className="section-label mx-auto">Complete Mobile</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">Mobile Marketing Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mobileServices.map((svc) => (
              <div key={svc.title} className="service-card">
                <CheckCircle size={18} className="mb-3" style={{ color: 'var(--blue)' }} />
                <h3 className="text-sm font-bold mb-2" style={{ color: 'var(--text-h)' }}>{svc.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile is Essential */}
      <section className="py-12" style={{ background: 'var(--bg)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="section-label">Mobile Reality</div>
              <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-6">Why Mobile-First Marketing Matters</h2>
              <div className="space-y-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                <p>Mobile is no longer optional — it's essential. The majority of Las Vegas consumers research and purchase on phones. If your marketing isn't mobile-first, you're missing the majority of your market.</p>
                <p>Google ranks mobile-friendly sites higher, SMS has 98% open rates, push notifications drive immediate engagement, and apps create direct customer relationships.</p>
                <p>Your competitors who ignore mobile are ceding market share to those who embrace it.</p>
              </div>
              <div className="mt-8 space-y-3">
                {[
                  'Mobile-first indexing by Google',
                  'Direct SMS communication channel',
                  'App-based customer loyalty',
                  'Location-based targeting',
                  'Push notification engagement',
                  'Mobile payment integration',
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle size={16} className="mt-1 flex-shrink-0" style={{ color: 'var(--blue)' }} />
                    <span className="text-sm" style={{ color: 'var(--text-body)' }}>{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-jakarta mb-6" style={{ color: 'var(--text-h)' }}>Mobile Channels</h3>
              {[
                {
                  channel: 'SMS & Text Marketing',
                  stat: '98% open rate',
                  desc: 'Direct, personal, immediate communication with opt-in customers.',
                },
                {
                  channel: 'Push Notifications',
                  stat: '7-8% click rate',
                  desc: 'Drive app opens, engagement, and conversions with timely messages.',
                },
                {
                  channel: 'Mobile Search',
                  stat: '61% of searches',
                  desc: 'Capture intent-driven mobile traffic with mobile SEO and ads.',
                },
                {
                  channel: 'In-App Marketing',
                  stat: '5+ hours/day',
                  desc: 'Reach users within apps they use most — social, shopping, news.',
                },
                {
                  channel: 'Mobile Apps',
                  stat: '88% of time',
                  desc: 'Build direct relationship with customers through branded apps.',
                },
                {
                  channel: 'Location-Based',
                  stat: '76% conversion',
                  desc: 'Geo-targeted offers and notifications when customers are nearby.',
                },
              ].map((item) => (
                <div key={item.channel} className="p-4 rounded-lg" style={{ background: 'rgba(18,96,200,0.06)' }}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm font-semibold" style={{ color: 'var(--text-h)' }}>{item.channel}</div>
                    <span className="text-xs font-bold" style={{ color: 'var(--blue)' }}>{item.stat}</span>
                  </div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SMS Marketing */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">High ROI Channel</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">SMS Marketing Excellence</h2>
            <p className="max-w-xl mx-auto" style={{ color: 'var(--text-muted)' }}>SMS is the highest ROI marketing channel. Direct access to customers' pockets with 98% open rates.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--text-h)' }}>
                <MessageSquare size={18} style={{ color: 'var(--blue)' }} />
                Campaign Types
              </h3>
              <div className="space-y-4">
                {[
                  {
                    type: 'Promotional',
                    desc: 'Limited-time offers, discounts, and sales announcements.',
                  },
                  {
                    type: 'Transactional',
                    desc: 'Order confirmations, shipping updates, appointment reminders.',
                  },
                  {
                    type: 'Behavioral',
                    desc: 'Triggered by user actions — cart abandoned, browse, milestone.',
                  },
                  {
                    type: 'Retention',
                    desc: 'Re-engagement campaigns for lapsed customers and VIP programs.',
                  },
                  {
                    type: 'Segmented',
                    desc: 'Targeted messages to specific customer segments and behaviors.',
                  },
                  {
                    type: 'Two-Way',
                    desc: 'Interactive SMS with polls, surveys, and customer feedback.',
                  },
                ].map((item) => (
                  <div key={item.type} className="p-3 rounded-lg" style={{ background: 'rgba(18,96,200,0.06)' }}>
                    <div className="text-sm font-semibold mb-1" style={{ color: 'var(--text-h)' }}>{item.type}</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--text-h)' }}>
                <TrendingUp size={18} style={{ color: 'var(--blue)' }} />
                SMS Results
              </h3>
              <div className="space-y-4">
                {[
                  { metric: 'Open Rate', value: '98%', comp: 'vs email 20%' },
                  { metric: 'Click Rate', value: '19%', comp: 'vs email 3%' },
                  { metric: 'Response Time', value: '2.4s avg', comp: 'vs email 24hrs' },
                  { metric: 'Conversion Rate', value: '8-12%', comp: 'varies by use case' },
                  { metric: 'ROI', value: '$42 per $1', comp: 'highest channel' },
                  { metric: 'Opt-In Rate', value: '35%+', comp: 'of audience' },
                ].map((item) => (
                  <div key={item.metric} className="p-4 rounded-lg" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold" style={{ color: 'var(--text-body)' }}>{item.metric}</span>
                      <span className="text-lg font-black gradient-text font-jakarta">{item.value}</span>
                    </div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{item.comp}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile SEO */}
      <section className="py-12" style={{ background: 'var(--bg)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Search Optimization</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Mobile SEO Optimization</h2>
            <p className="max-w-xl mx-auto" style={{ color: 'var(--text-muted)' }}>Google's mobile-first indexing means mobile optimization is essential for rankings.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                aspect: 'Mobile Responsiveness',
                details: 'Your site must look perfect on all devices. Responsive design is non-negotiable.',
              },
              {
                aspect: 'Page Speed',
                details: 'Mobile users expect fast loading. We optimize for under 2-second load times.',
              },
              {
                aspect: 'Touch Optimization',
                details: 'Buttons and links sized for fingers. No hover-dependent functionality.',
              },
              {
                aspect: 'Local Mobile',
                details: '"Near me" searches are mobile-dominant. Local SEO is critical.',
              },
              {
                aspect: 'Mobile UX',
                details: 'Simple navigation, large text, minimal scrolling, and easy CTAs.',
              },
              {
                aspect: 'Core Web Vitals',
                details: 'LCP, CLS, INP — Google\'s mobile ranking factors.',
              },
            ].map((item) => (
              <div key={item.aspect} className="p-6 rounded-2xl" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ color: 'var(--text-h)' }}>
                  <Search size={16} style={{ color: 'var(--blue)' }} />
                  {item.aspect}
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{item.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Las Vegas Mobile */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Local Mobile Opportunity</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Mobile Marketing in Las Vegas</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Tourist Mobile Marketing',
                desc: 'Target 42M annual visitors with mobile ads, location-based offers, and event notifications.',
              },
              {
                title: 'Local Mobile Search',
                desc: 'Dominate "near me" searches and local mobile rankings across Las Vegas and suburbs.',
              },
              {
                title: 'Location-Based Targeting',
                desc: 'Geo-fence competitor locations, events, and high-traffic areas to target on-the-go consumers.',
              },
              {
                title: 'Mobile Payment Apps',
                desc: 'Integrate with Apple Pay, Google Pay, and mobile wallets for frictionless transactions.',
              },
              {
                title: 'App Marketing',
                desc: 'Build and promote mobile apps that create direct customer relationships and repeat engagement.',
              },
              {
                title: 'Event Mobile Marketing',
                desc: 'Leverage Las Vegas events and conventions with real-time mobile campaigns and push notifications.',
              },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-2xl" style={{ background: 'white', border: '1px solid #E4EAF2' }}>
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ color: 'var(--text-h)' }}>
                  <Smartphone size={16} style={{ color: 'var(--blue)' }} />
                  {item.title}
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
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
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Go Mobile-<span className="gradient-text">First</span></h2>
            <p className="mb-8" style={{ color: 'var(--text-muted)' }}>Schedule a free mobile marketing strategy consultation. We'll audit your current mobile presence and show you the opportunities.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">Free Mobile Audit <ArrowRight size={14} /></Link>
              <a href="tel:+17253016081" className="btn-secondary"><Phone size={14} /> 725-301-6081</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
