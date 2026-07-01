import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Zap, Target, CheckCircle, Phone, Pen, Camera, FileText, Sparkles } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const contentServices = [
  { title: 'Content Strategy & Planning', desc: 'Topic research, keyword mapping, content gap analysis, and editorial calendar creation. We build long-term content roadmaps.' },
  { title: 'Blog Writing & Publishing', desc: 'In-depth, SEO-optimized blog articles that drive organic traffic and establish authority in your Las Vegas industry.' },
  { title: 'SEO Content Optimization', desc: 'Content written to rank. We optimize for target keywords, user intent, search features, and E-E-A-T signals.' },
  { title: 'Video Scripts & Production Support', desc: 'Compelling video scripts, YouTube SEO optimization, and video content strategy to dominate visual search.' },
  { title: 'Whitepapers & Case Studies', desc: 'In-depth resources that build credibility, generate leads, and support your B2B sales process.' },
  { title: 'Email Content & Sequences', desc: 'Engaging email campaigns, autoresponder sequences, and nurture content that converts subscribers into customers.' },
  { title: 'Landing Page Copy', desc: 'High-converting landing pages with persuasive copy, clear value propositions, and strategic CTAs.' },
  { title: 'Local Content Marketing', desc: 'Las Vegas-focused content that speaks to your local audience — neighborhood guides, event coverage, local news.' },
];

export default function ContentMarketing() {
  const h = usePageSection('content-marketing', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'Converts & Builds Authority.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Content That Ranks,';
  const heroDesc = h?.content ?? 'Content is still king. We create high-quality, SEO-optimized content that drives organic traffic, establishes your expertise, and converts readers into customers.';
  return (
    <>
      {/* Hero */}
      <section className="page-hero grid-bg overflow-hidden">
        <div className="glow-dot w-[600px] h-[400px] top-0 left-1/4 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(18,96,200,0.1) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-label">
                <BookOpen size={12} /> Content Marketing
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6">
                {heroPlain}<br /><span className="gradient-text">{heroGrad}</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mb-8 leading-relaxed">
                {heroDesc}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link to="/contact" className="btn-primary">Start Content Strategy <ArrowRight size={14} /></Link>
                <Link to="/seo" className="btn-secondary">SEO Services <Zap size={14} /></Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
                {[
                  { v: '500+', l: 'Articles Published' },
                  { v: '2.4M', l: 'Organic Impressions' },
                  { v: '340%', l: 'Traffic Growth' },
                  { v: '95%', l: 'Content Retention' },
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
                  src="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Content marketing strategy and writing"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(18,96,200,0.18) 0%, rgba(59,146,245,0.1) 100%)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Content Excellence</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">Content Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contentServices.map((svc) => (
              <div key={svc.title} className="service-card">
                <CheckCircle size={18} className="text-blue-500 mb-3" />
                <h3 className="text-sm font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Strategy */}
      <section className="py-12" style={{ background: 'rgba(18,96,200,0.03)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="section-label">Strategic Approach</div>
              <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-6">Content Marketing That Works</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>Most content marketing fails because there's no strategy behind it. Random blog posts don't drive traffic or build authority.</p>
                <p>We develop comprehensive content strategies aligned with your business goals. Every piece of content serves a purpose — ranking for keywords, nurturing leads, building authority, or closing sales.</p>
                <p>We write from the perspective of your audience, addressing their pain points, questions, and needs. The result: content that ranks organically and converts readers.</p>
              </div>
              <div className="mt-8 space-y-3">
                {[
                  'Audience research and buyer personas',
                  'Keyword research and topic mapping',
                  'Content calendar and publishing schedule',
                  'Brand voice and messaging guidelines',
                  'Performance tracking and optimization',
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-blue-500 mt-1 flex-shrink-0" />
                    <span className="text-sm text-slate-300">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-jakarta text-white mb-6">Content Types We Create</h3>
              {[
                { type: 'Blog Articles', icon: BookOpen, desc: '2,000-4,000 word SEO-optimized posts' },
                { type: 'Whitepapers', icon: FileText, desc: 'In-depth guides and industry reports' },
                { type: 'Case Studies', icon: CheckCircle, desc: 'Real results and success stories' },
                { type: 'Video Scripts', icon: Camera, desc: 'YouTube and social media video content' },
                { type: 'Email Sequences', icon: Sparkles, desc: 'Nurture campaigns and newsletters' },
                { type: 'Landing Pages', icon: Target, desc: 'High-converting promotional pages' },
              ].map((item) => (
                <div key={item.type} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: 'rgba(18,96,200,0.06)' }}>
                  <item.icon size={14} className="text-blue-500 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-white">{item.type}</div>
                    <div className="text-xs text-slate-400">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Las Vegas Focus */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Local Expertise</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Las Vegas Content Marketing</h2>
            <p className="text-slate-400 max-w-xl mx-auto">We create content that resonates with Las Vegas audiences — from tourists to residents to business owners.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Local News & Events',
                desc: 'Content about Las Vegas events, conventions, happenings, and community news that attracts local search traffic.',
                examples: ['Convention schedules', 'Event coverage', 'Neighborhood guides', 'Local trends'],
              },
              {
                title: 'Tourist-Focused Content',
                desc: 'Content for visitors planning trips to Las Vegas — guides, recommendations, and insider tips.',
                examples: ['What to do in Vegas', 'Restaurant guides', 'Entertainment reviews', 'Travel tips'],
              },
              {
                title: 'Industry Authority',
                desc: 'Establish your Las Vegas business as an industry expert through thought leadership content.',
                examples: ['Industry insights', 'Expert advice', 'Trend analysis', 'Best practices'],
              },
              {
                title: 'Local SEO Content',
                desc: 'Location-specific landing pages and content optimized for local search in Las Vegas, Henderson, and suburbs.',
                examples: ['Service area pages', 'Local comparisons', 'Geographic guides', 'Local testimonials'],
              },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-2xl" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <Pen size={18} className="text-blue-500" />
                  <h3 className="font-bold text-white">{item.title}</h3>
                </div>
                <p className="text-sm text-slate-400 mb-4">{item.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {item.examples.map((ex) => (
                    <span key={ex} className="px-2 py-1 text-xs rounded"
                      style={{ background: 'rgba(18,96,200,0.12)', color: 'var(--text-muted)' }}>
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="py-12" style={{ background: 'rgba(18,96,200,0.03)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">SEO-First Writing</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Every Article Ranks</h2>
            <p className="text-slate-400 max-w-xl mx-auto">We write content optimized for search engines AND readers — no keyword stuffing, no poor user experience.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Keyword Research', desc: 'Find high-intent, low-competition keywords that you can realistically rank for.' },
              { title: 'Semantic Optimization', desc: 'Write for related terms, synonyms, and semantic variations Google understands.' },
              { title: 'Featured Snippet Targeting', desc: 'Structure content to answer questions and appear in Position Zero.' },
              { title: 'Internal Linking Strategy', desc: 'Strategic linking to other content and conversion pages throughout.' },
              { title: 'E-E-A-T Signals', desc: 'Build expertise, experience, authoritativeness, and trust through content.' },
              { title: 'Mobile Optimization', desc: 'Content formatted for mobile readers with short paragraphs and clear structure.' },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-xl" style={{ background: 'white', border: '1px solid #E4EAF2' }}>
                <h3 className="font-bold text-white mb-2 text-sm">{item.title}</h3>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="relative rounded-3xl p-12 overflow-hidden"
            style={{ background: 'linear-gradient(140deg, rgba(18,96,200,0.08), rgba(59,146,245,0.05))', border: '1px solid rgba(18,96,200,0.2)' }}>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Build Your Content <span className="gradient-text">Authority</span></h2>
            <p className="text-slate-400 mb-8">Schedule a free content strategy consultation. We'll audit your current content and show you the opportunities.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">Free Content Audit <ArrowRight size={14} /></Link>
              <a href="tel:+17253016081" className="btn-secondary"><Phone size={14} /> 725-301-6081</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
