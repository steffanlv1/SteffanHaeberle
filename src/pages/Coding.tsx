import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Zap, Target, CheckCircle, Phone, Gauge, Layers, Smartphone, Sparkles } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const codingServices = [
  { title: 'React & Vue.js Development', desc: 'Modern, component-based web applications built with React or Vue. Fast, interactive, and optimized for performance.' },
  { title: 'Next.js & Full-Stack Apps', desc: 'Full-stack applications with Next.js. Server-side rendering, API routes, authentication, and database integration.' },
  { title: 'Technical SEO-Optimized Sites', desc: 'Web development built from the ground up for search engines. Core Web Vitals optimization, schema markup, and crawlability.' },
  { title: 'WordPress Development', desc: 'Custom WordPress themes and functionality. We build fast, secure WordPress sites for businesses and content creators.' },
  { title: 'Headless CMS Integration', desc: 'Decouple content from presentation. Integrate Contentful, Strapi, Sanity, or other headless platforms for maximum flexibility.' },
  { title: 'Core Web Vitals Optimization', desc: 'Audit and optimize every performance metric. LCP, CLS, INP, TTFB — we make your site lightning-fast for users and search engines.' },
  { title: 'Progressive Web Apps', desc: 'Build app-like web experiences with offline functionality, push notifications, and installable capabilities.' },
  { title: 'Migration & Technical Audits', desc: 'Migrate from legacy platforms to modern architecture. We audit performance, security, and recommend optimizations.' },
];

export default function Coding() {
  const h = usePageSection('coding', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'Done Right.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Modern Web Development';
  const heroDesc = h?.content ?? 'Fast, secure, SEO-optimized websites built with modern frameworks and best practices. From React to Next.js to WordPress — we build web experiences that rank and convert.';
  return (
    <>
      {/* Hero */}
      <section className="page-hero grid-bg overflow-hidden">
        <div className="glow-dot w-[500px] h-[300px] top-0 left-1/2 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(18,96,200,0.06) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="section-label">
                <Code2 size={12} /> Web Development
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6">
                {heroPlain}<br /><span className="gradient-text">{heroGrad}</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mb-8 leading-relaxed">
                {heroDesc}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link to="/contact" className="btn-primary">Start Your Project <ArrowRight size={14} /></Link>
                <Link to="/digital-marketing" className="btn-secondary">Marketing Strategy</Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
                {[
                  { v: '150+', l: 'Sites Built' },
                  { v: '98', l: 'Avg Lighthouse Score' },
                  { v: '0.8s', l: 'Avg Load Time' },
                  { v: '99.9%', l: 'Uptime' },
                ].map((s) => (
                  <div key={s.l} className="stat-card">
                    <div className="text-2xl font-black gradient-text font-jakarta">{s.v}</div>
                    <div className="text-xs text-slate-400 mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Hero image */}
            <div className="hidden lg:flex items-center justify-center relative">
              <div className="absolute inset-0 rounded-3xl" style={{ background: 'radial-gradient(circle at 60% 40%, rgba(18,96,200,0.18) 0%, transparent 70%)' }} />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ width: 480, height: 380, border: '1px solid rgba(59,146,245,0.18)' }}>
                <img
                  src="https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=960&h=760&dpr=1"
                  alt="Web developer writing code on dual monitors"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 50%, rgba(5,8,22,0.55) 100%)' }} />
                {/* Floating badge */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 px-4 py-3 rounded-2xl"
                  style={{ background: 'rgba(5,8,22,0.75)', backdropFilter: 'blur(12px)', border: '1px solid rgba(59,146,245,0.25)' }}>
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-semibold text-slate-200">Built for speed, SEO &amp; conversions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Technical Excellence</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">Web Development Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {codingServices.map((svc) => (
              <div key={svc.title} className="service-card">
                <CheckCircle size={18} className="text-blue-500 mb-3" />
                <h3 className="text-sm font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-12" style={{ background: 'rgba(18,96,200,0.03)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Modern Stack</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Technologies We Master</h2>
            <p className="text-slate-400 max-w-xl mx-auto">We use cutting-edge tools and frameworks, always staying current with industry best practices.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Frontend Frameworks</h3>
              <div className="space-y-3">
                {[
                  { name: 'React', desc: 'Component-based, highly interactive applications' },
                  { name: 'Vue.js', desc: 'Progressive framework for scalable interfaces' },
                  { name: 'Next.js', desc: 'React framework with SSR, SSG, and API routes' },
                  { name: 'TypeScript', desc: 'Type-safe development with better tooling' },
                  { name: 'Tailwind CSS', desc: 'Utility-first CSS for rapid design implementation' },
                ].map((tech) => (
                  <div key={tech.name} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: 'rgba(18,96,200,0.04)' }}>
                    <Sparkles size={14} className="text-blue-500 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-semibold text-white">{tech.name}</div>
                      <div className="text-xs text-slate-400">{tech.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Backend &amp; Infrastructure</h3>
              <div className="space-y-3">
                {[
                  { name: 'Node.js & Express', desc: 'Scalable server-side JavaScript applications' },
                  { name: 'PostgreSQL', desc: 'Reliable, powerful relational database' },
                  { name: 'Supabase', desc: 'Firebase alternative with PostgreSQL and auth' },
                  { name: 'Vercel & AWS', desc: 'Enterprise-grade hosting and deployment' },
                  { name: 'REST & GraphQL APIs', desc: 'Modern API architectures for flexibility' },
                ].map((tech) => (
                  <div key={tech.name} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: 'rgba(18,96,200,0.04)' }}>
                    <Layers size={14} className="text-blue-500 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-semibold text-white">{tech.name}</div>
                      <div className="text-xs text-slate-400">{tech.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Focus */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="section-label">Performance Optimization</div>
              <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-6">Speed = Rankings + Conversions</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>Every 100ms of latency costs conversions. We build sites that load in under 1 second and maintain perfect Lighthouse scores.</p>
                <p>Google uses Core Web Vitals as a ranking signal. Our sites are built with these metrics in mind from day one — not bolted on afterward.</p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { metric: 'Largest Contentful Paint', val: '<1.2s' },
                  { metric: 'Cumulative Layout Shift', val: '<0.1' },
                  { metric: 'Interaction to Next Paint', val: '<100ms' },
                  { metric: 'Time to First Byte', val: '<100ms' },
                ].map((item) => (
                  <div key={item.metric} className="p-4 rounded-xl" style={{ background: 'rgba(18,96,200,0.04)', border: '1px solid rgba(18,96,200,0.08)' }}>
                    <div className="text-sm font-semibold text-blue-600">{item.val}</div>
                    <div className="text-xs text-slate-400 mt-1">{item.metric}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-jakarta text-white mb-6">Optimization Techniques</h3>
              {[
                'Image optimization and modern formats',
                'Code splitting and lazy loading',
                'Minification and compression',
                'Strategic caching strategies',
                'Content Delivery Network (CDN)',
                'Database query optimization',
                'API response time reduction',
                'Core Web Vitals mastery',
              ].map((technique, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Gauge size={16} className="text-blue-500 flex-shrink-0" />
                  <span className="text-sm text-slate-300">{technique}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-12" style={{ background: 'rgba(18,96,200,0.03)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Our Approach</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">Development Process</h2>
          </div>
          <div className="space-y-6">
            {[
              { num: '1', title: 'Discovery', desc: 'Understand your business goals, user needs, technical requirements, and SEO targets.' },
              { num: '2', title: 'Architecture', desc: 'Design scalable, performant architecture. Plan database schema, API design, and deployment strategy.' },
              { num: '3', title: 'Development', desc: 'Build with modern best practices. Test-driven development, code review, and continuous integration.' },
              { num: '4', title: 'Optimization', desc: 'Performance testing, security audits, SEO optimization, and Core Web Vitals tuning.' },
              { num: '5', title: 'Launch & Support', desc: 'Deploy to production with zero downtime. Monitor performance and provide ongoing maintenance.' },
            ].map((step) => (
              <div key={step.num} className="flex gap-6 items-start p-6 rounded-xl" style={{ background: 'white', border: '1px solid #E4EAF2' }}>
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #1260C8, #3B92F5)' }}>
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

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="relative rounded-3xl p-12 overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(18,96,200,0.08), rgba(59,146,245,0.05))', border: '1px solid rgba(18,96,200,0.2)' }}>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Build Your <span className="gradient-text">Dream Site</span></h2>
            <p className="text-slate-400 mb-8">Let's discuss your web development project. We'll provide a technical assessment and project timeline.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">Start Development <ArrowRight size={14} /></Link>
              <a href="tel:+17253016081" className="btn-secondary"><Phone size={14} /> 725-301-6081</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
