import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Zap, Brain, Search, CheckCircle, Phone } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const geoStrategies = [
  { title: 'Authoritative Citation Building', desc: 'Get your brand cited in Wikipedia, tier-1 publications, .edu and .gov domains — the sources AI systems trust most.' },
  { title: 'Structured Data Markup', desc: 'Comprehensive schema implementation helps AI systems accurately understand and extract information about your brand and services.' },
  { title: 'Entity Optimization', desc: 'Building your brand as a clearly defined knowledge entity that AI can confidently reference and describe accurately.' },
  { title: 'Question-Based Content', desc: 'Crafting content that directly answers the specific questions users ask AI systems — in the format AI prefers to cite.' },
  { title: 'Fact-Dense Content', desc: 'Creating factually rich, verifiable content that AI systems can confidently extract and present as authoritative information.' },
  { title: 'AI Platform Monitoring', desc: 'Tracking brand mentions and citations across ChatGPT, Perplexity, Gemini, Claude, and Google AI Overviews.' },
];

const aiPlatforms = [
  { name: 'Google AI Overviews', desc: 'SGE citations and featured snippet optimization' },
  { name: 'ChatGPT / OpenAI', desc: 'Knowledge base and brand entity presence' },
  { name: 'Perplexity AI', desc: 'Citation optimization for research queries' },
  { name: 'Microsoft Copilot', desc: 'Bing integration and entity optimization' },
  { name: 'Google Gemini', desc: 'Multimodal content and entity graphs' },
  { name: 'Claude (Anthropic)', desc: 'Training data and authoritative citations' },
];

export default function GEO() {
  const h = usePageSection('geo', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'of AI Search.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Rank in the Age';
  const heroDesc = h?.content ?? 'When users ask ChatGPT, Perplexity, or Google AI Overviews about your industry, will your brand be cited? GEO ensures the answer is yes.';
  return (
    <>
      {/* Hero — deep space / neural network feel */}
      <section className="relative overflow-hidden" style={{ minHeight: 560, background: 'linear-gradient(135deg, #050810 0%, #06091a 60%, #080c12 100%)' }}>
        <img
          src="https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=1920&h=900&dpr=1"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(139,92,246,0.3) 0%, transparent 60%)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 40% 40% at 90% 60%, rgba(6,182,212,0.15) 0%, transparent 60%)' }} />
        <div className="absolute inset-0 grid-bg opacity-15" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24">
          <nav className="flex items-center gap-2 text-xs mb-6" style={{ color: 'rgba(255,255,255,0.45)' }}>
            <Link to="/seo" className="hover:text-purple-400 transition-colors" style={{ color: 'rgba(255,255,255,0.45)' }}>SEO</Link>
            <span>/</span>
            <span style={{ color: 'rgba(255,255,255,0.65)' }}>GEO / AI Search Optimization</span>
          </nav>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6"
            style={{ background: 'rgba(6,182,212,0.12)', border: '1px solid rgba(6,182,212,0.3)', color: '#22d3ee' }}>
            <Brain size={12} /> Generative Engine Optimization
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6" style={{ color: 'white' }}>
            {heroPlain}<br />
            <span style={{ background: 'linear-gradient(120deg,#22d3ee,#a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{heroGrad}</span>
          </h1>
          <p className="text-xl max-w-2xl mb-8 leading-relaxed" style={{ color: 'rgba(255,255,255,0.85)' }}>
            {heroDesc}
          </p>
          <div className="flex flex-wrap gap-4 mb-10">
            <Link to="/contact" className="btn-primary">GEO Strategy Session <ArrowRight size={14} /></Link>
            <Link to="/ai" className="btn-secondary" style={{ borderColor: 'rgba(6,182,212,0.3)', color: '#22d3ee' }}>AI Marketing Services <Brain size={14} /></Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl">
            {[
              { v: '73%', l: 'AI Citation Rate' },
              { v: '89%', l: 'Brand Search Growth' },
              { v: '6', l: 'AI Platforms Tracked' },
              { v: '2024', l: 'Methodology Developed' },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl p-4 text-center"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(6,182,212,0.2)', backdropFilter: 'blur(8px)' }}>
                <div className="text-2xl font-black font-jakarta" style={{ background: 'linear-gradient(120deg,#22d3ee,#a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.v}</div>
                <div className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is GEO + AI Platforms */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-start mb-16">
            <div>
              <div className="section-label" style={{ color: '#06b6d4', borderColor: 'rgba(6,182,212,0.25)', background: 'rgba(6,182,212,0.06)' }}>What Is GEO?</div>
              <h2 className="text-3xl font-black font-jakarta mb-6">The Next Frontier of Search Visibility</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>Generative Engine Optimization (GEO) is the discipline of optimizing your digital presence to appear in AI-generated responses from large language models and AI search tools like ChatGPT, Google AI Overviews, Perplexity AI, Microsoft Copilot, and Claude.</p>
                <p>Traditional SEO targets Google's ten blue links. GEO targets the conversational, authoritative responses that AI systems generate — which are increasingly the first (and only) result users see.</p>
                <p>Studies show that AI Overviews now appear in over 30% of all Google searches. Perplexity alone handles over 100 million queries per month. Being cited in these responses drives significant traffic, brand authority, and conversion.</p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden" style={{ background: 'white', border: '1px solid rgba(6,182,212,0.2)' }}>
              <div className="px-6 py-4" style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.08), rgba(139,92,246,0.06))', borderBottom: '1px solid rgba(6,182,212,0.15)' }}>
                <h3 className="text-base font-bold font-jakarta" style={{ color: 'var(--text-h)' }}>AI Platforms Optimized For</h3>
              </div>
              <div className="p-4 space-y-2">
                {aiPlatforms.map((platform) => (
                  <div key={platform.name} className="flex items-start gap-3 p-3 rounded-xl"
                    style={{ background: 'rgba(6,182,212,0.04)', border: '1px solid rgba(6,182,212,0.1)' }}>
                    <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: '#22d3ee' }} />
                    <div>
                      <div className="text-sm font-semibold" style={{ color: 'var(--text-h)' }}>{platform.name}</div>
                      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{platform.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="section-label mx-auto" style={{ color: '#06b6d4', borderColor: 'rgba(6,182,212,0.25)', background: 'rgba(6,182,212,0.06)' }}>GEO Strategy</div>
            <h2 className="text-3xl font-black font-jakarta">Strategy Components</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {geoStrategies.map((item) => (
              <div key={item.title} className="service-card" style={{ borderColor: 'rgba(6,182,212,0.15)' }}>
                <Globe size={16} className="mb-3" style={{ color: '#22d3ee' }} />
                <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="rounded-3xl p-12" style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.08), rgba(139,92,246,0.06))', border: '1px solid rgba(6,182,212,0.2)' }}>
            <h2 className="text-3xl font-black font-jakarta mb-4">Get Cited by <span style={{ background: 'linear-gradient(120deg,#22d3ee,#a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>AI Search Engines</span></h2>
            <p className="text-slate-400 mb-8">Discover how visible your brand is across AI platforms and what it takes to become the go-to citation in your industry.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">Free GEO Audit <ArrowRight size={14} /></Link>
              <a href="tel:+17253016081" className="btn-secondary"><Phone size={14} /> 725-301-6081</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
