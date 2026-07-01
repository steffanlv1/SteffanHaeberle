import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Zap, TrendingUp, BarChart3, CheckCircle, Phone, Sparkles, Target, Lightbulb } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const aiServices = [
  { title: 'AI Content Generation', desc: 'Leverage ChatGPT, Claude, and specialized tools to create compelling marketing copy, blog posts, email sequences, and ad content at scale.' },
  { title: 'Predictive Analytics', desc: 'Use AI-powered analytics to forecast customer behavior, churn risk, lifetime value, and market trends before they materialize.' },
  { title: 'Chatbot Marketing Automation', desc: 'Deploy AI chatbots across your website, social media, and messaging platforms to engage leads 24/7 and qualify prospects automatically.' },
  { title: 'AI Ad Optimization', desc: 'Machine learning algorithms that continuously optimize ad targeting, bidding, creative rotation, and audience segmentation for maximum ROI.' },
  { title: 'Machine Learning Personalization', desc: 'Dynamic content, product recommendations, and user experiences powered by AI to increase engagement and conversion rates dramatically.' },
  { title: 'AI Competitor Analysis', desc: 'Automated competitor monitoring, pricing analysis, market positioning tracking, and strategic opportunity identification in real-time.' },
  { title: 'Voice Search Optimization', desc: 'Optimize your digital presence for AI voice assistants — Alexa, Google Assistant, Siri — capturing the growing voice search market.' },
  { title: 'Sentiment & Brand Monitoring', desc: 'AI-powered social listening, review analysis, and brand sentiment tracking to understand how customers truly perceive your business.' },
];

const aiTools = ['ChatGPT', 'Claude', 'Midjourney', 'Jasper', 'Copy.ai', 'Surfer SEO', 'MarketingGPT', 'Typeform AI', 'HubSpot AI', 'Zapier AI'];

export default function AI() {
  const h = usePageSection('ai', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'That Scales.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'AI-Powered Marketing';
  const heroDesc = h?.content ?? 'Stop doing manual marketing work. Harness artificial intelligence and machine learning to automate, optimize, and scale your Las Vegas marketing efforts 10x faster.';
  return (
    <>
      {/* Hero — dark, futuristic */}
      <section className="relative overflow-hidden" style={{ minHeight: 560, background: 'linear-gradient(135deg, #050810 0%, #0a1628 50%, #06101e 100%)' }}>
        {/* Background image overlay */}
        <img
          src="https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1920&h=900&dpr=1"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,92,246,0.25) 0%, transparent 70%)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 40% at 80% 50%, rgba(59,146,245,0.15) 0%, transparent 70%)' }} />
        {/* Grid */}
        <div className="absolute inset-0 grid-bg opacity-20" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6"
            style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)', color: '#a78bfa' }}>
            <Brain size={12} /> AI &amp; Machine Learning Marketing
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6" style={{ color: 'white' }}>
            {heroPlain}<br />
            <span style={{ background: 'linear-gradient(120deg,#a78bfa,#60a5fa,#34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{heroGrad}</span>
          </h1>
          <p className="text-xl max-w-2xl mb-8 leading-relaxed" style={{ color: 'rgba(255,255,255,0.85)' }}>
            {heroDesc}
          </p>
          <div className="flex flex-wrap gap-4 mb-10">
            <Link to="/contact" className="btn-primary">Explore AI Solutions <ArrowRight size={14} /></Link>
            <Link to="/ai/vibe-coding" className="btn-secondary" style={{ borderColor: 'rgba(139,92,246,0.3)', color: '#a78bfa' }}>Vibe Coding <Sparkles size={14} /></Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl">
            {[
              { v: '10x', l: 'Faster Content Creation' },
              { v: '340%', l: 'Avg ROI Improvement' },
              { v: '15+', l: 'AI Tools Integrated' },
              { v: '87%', l: 'Automation Efficiency' },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl p-4 text-center"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(139,92,246,0.2)', backdropFilter: 'blur(8px)' }}>
                <div className="text-2xl font-black font-jakarta" style={{ background: 'linear-gradient(120deg,#a78bfa,#60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.v}</div>
                <div className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Services Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto" style={{ color: '#8b5cf6', borderColor: 'rgba(139,92,246,0.25)', background: 'rgba(139,92,246,0.06)' }}>Complete AI Integration</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">AI Marketing Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {aiServices.map((svc) => (
              <div key={svc.title} className="service-card" style={{ borderColor: 'rgba(139,92,246,0.12)' }}>
                <Sparkles size={18} className="mb-3" style={{ color: '#a78bfa' }} />
                <h3 className="text-sm font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Tools & Platforms */}
      <section className="py-12" style={{ background: 'rgba(139,92,246,0.03)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto" style={{ color: '#8b5cf6', borderColor: 'rgba(139,92,246,0.25)', background: 'rgba(139,92,246,0.06)' }}>Enterprise AI Stack</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Tools We Master</h2>
            <p className="text-slate-400 max-w-xl mx-auto">We don't just use AI tools — we integrate them into cohesive, revenue-generating systems for Las Vegas businesses.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {aiTools.map((tool) => (
              <div key={tool} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300"
                style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)' }}>
                {tool}
              </div>
            ))}
          </div>
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              {[
                { Icon: CheckCircle, title: 'Intelligent Automation', desc: 'Eliminate repetitive marketing tasks. AI handles content scheduling, email sequences, social media posting, and campaign optimization automatically.', color: '#10b981' },
                { Icon: Target, title: 'Precision Targeting', desc: 'Machine learning identifies your ideal customers with surgical precision, focusing your budget where conversion probability is highest.', color: '#60a5fa' },
                { Icon: Lightbulb, title: 'Predictive Insights', desc: 'AI forecasts trends, customer churn, seasonal demand, and market opportunities — giving you first-mover advantage in Las Vegas.', color: '#a78bfa' },
              ].map(({ Icon, title, desc, color }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
                    <Icon size={18} style={{ color }} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">{title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-jakarta text-white">Why Las Vegas Businesses Choose AI Marketing</h3>
              <div className="space-y-2.5">
                {[
                  'Work faster than traditional agencies',
                  'Scale campaigns without scaling costs',
                  'Real-time optimization and reporting',
                  'Predictive analytics for smarter strategy',
                  'Personalization at enterprise scale',
                  'Stay ahead of Las Vegas competitors',
                  'Data-driven decision making',
                  'Multi-channel orchestration',
                ].map((point, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: 'rgba(139,92,246,0.05)', border: '1px solid rgba(139,92,246,0.1)' }}>
                    <CheckCircle size={15} style={{ color: '#a78bfa', flexShrink: 0 }} />
                    <span className="text-sm text-slate-300">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vibe Coding Integration */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl p-12 overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(59,146,245,0.06))', border: '1px solid rgba(139,92,246,0.2)' }}>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Take AI Further with <span style={{ background: 'linear-gradient(120deg,#a78bfa,#60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Vibe Coding</span></h2>
            <p className="text-slate-400 mb-8 max-w-2xl">Build custom AI-powered applications, automate complex workflows, and create proprietary tools that give you unfair competitive advantage.</p>
            <Link to="/ai/vibe-coding" className="btn-primary">Learn About Vibe Coding <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>

    </>
  );
}
