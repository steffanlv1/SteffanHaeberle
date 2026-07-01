import { Link } from 'react-router-dom';
import {
  ArrowRight, Star, MapPin, Phone, ChevronRight,
  TrendingUp, Users, Award, Zap, Search, BarChart3,
  Globe, Code, Mail, Smartphone, Target, Share2, Database, FileText,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase, type Testimonial, type BlogPost, type PageSection } from '../lib/supabase';

const services = [
  { icon: Search,    title: 'Las Vegas SEO',        desc: 'Dominate organic search in one of the most competitive markets in America.',       href: '/seo' },
  { icon: MapPin,    title: 'Local SEO & Map Pack', desc: 'Rank in the Google 3-Pack and capture high-intent local customers.',               href: '/seo/local-seo' },
  { icon: Globe,     title: 'GEO / AI Search',      desc: 'Optimize your brand for ChatGPT, Perplexity, and Google AI Overviews.',            href: '/seo/geo' },
  { icon: Zap,       title: 'AI & Machine Learning',desc: 'Leverage AI tools to accelerate marketing outcomes exponentially.',                href: '/ai' },
  { icon: Target,    title: 'PPC Advertising',      desc: 'Data-driven paid campaigns with proven 4x+ ROAS results.',                        href: '/ppc' },
  { icon: BarChart3, title: 'Digital Marketing',    desc: 'Comprehensive full-funnel strategies built to convert.',                           href: '/digital-marketing' },
  { icon: Share2,    title: 'Social Media',         desc: 'Build authority and engagement across all major social platforms.',                href: '/social-media' },
  { icon: Mail,      title: 'Email Marketing',      desc: 'High-converting email sequences that nurture leads and drive revenue.',            href: '/email-marketing' },
  { icon: Code,      title: 'Web Development',      desc: 'Lightning-fast, SEO-optimised websites engineered for conversions.',              href: '/coding' },
  { icon: Database,  title: 'Analytics & Data',     desc: 'Turn raw data into actionable insights that fuel growth decisions.',              href: '/analytics' },
  { icon: Smartphone,title: 'Mobile Marketing',     desc: 'Mobile-first strategies for the platform where your audience lives.',             href: '/mobile-marketing' },
  { icon: Globe,     title: 'Affiliate Marketing',  desc: 'Build and scale high-performing affiliate programs and partnerships.',             href: '/affiliate-marketing' },
];

const stats = [
  { value: '20+',  label: 'Years Experience', desc: 'Industry veteran since 2005' },
  { value: '340%', label: 'Avg Traffic Growth', desc: 'Across all active SEO clients' },
  { value: '4.2x', label: 'Average ROAS', desc: 'On managed PPC campaigns' },
  { value: 'Dozens', label: 'Clients Served', desc: 'Local businesses to national brands' },
];

const clients = [
  { name: 'AdHive Media',          url: 'https://adhive.media/', desc: 'Digital Media Agency' },
  { name: 'Virtue Recovery Centers', url: 'https://www.virtuerecoverycenter.com/', desc: 'Multi-Location Healthcare' },
  { name: 'Overnight Prints',      url: 'https://overnightprints.com', desc: 'National E-Commerce' },
  { name: 'Eric Roy Law Firm',     url: 'https://ericroylawfirm.com', desc: 'Personal Injury Law' },
  { name: 'Rackwise',              url: 'https://rackwise.com', desc: 'SaaS / Data Center' },
  { name: 'Spearmint Rhino LV',    url: 'https://spearmintRhinolv.com', desc: 'Entertainment Venue' },
];

const processSteps = [
  { n: '01', title: 'Free SEO Audit',     desc: 'Comprehensive analysis of your rankings, technical health, and competitive gap.' },
  { n: '02', title: 'Strategy Session',   desc: 'We review findings together and define the exact roadmap to your goals.' },
  { n: '03', title: 'Execution',          desc: 'Technical fixes, content, links, and AI optimisation on a clear monthly schedule.' },
  { n: '04', title: 'Report & Scale',     desc: 'Monthly KPI reporting. Double down on what works, cut what doesn\'t.' },
];

export default function Home() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [posts, setPosts]               = useState<BlogPost[]>([]);
  const [hero, setHero]                 = useState<PageSection | null>(null);

  useEffect(() => {
    supabase.from('testimonials').select('*').eq('published', true).limit(3)
      .then(({ data }) => { if (data) setTestimonials(data); });
    supabase.from('blog_posts').select('*').eq('published', true).limit(3)
      .order('created_at', { ascending: false })
      .then(({ data }) => { if (data) setPosts(data); });
    supabase.from('page_sections').select('*').eq('page', 'home').eq('section', 'hero').maybeSingle()
      .then(({ data }) => { if (data) setHero(data); });
  }, []);

  const heroBadge  = (hero?.extra as any)?.badge       ?? 'Las Vegas · Henderson · Summerlin';
  const heroTitle  = hero?.title                        ?? 'Dominate Las Vegas Search Results.';
  const heroGrad   = (hero?.extra as any)?.title_gradient ?? 'Search Results.';
  const heroDesc   = hero?.content                      ?? 'Nearly 20 years of SEO expertise. From local Map Pack domination to AI-powered search — I help Las Vegas businesses rank higher, convert more, and grow faster.';
  const heroCta1   = (hero?.extra as any)?.cta_primary  ?? 'Get Free SEO Audit';
  const heroTrust  = (hero?.extra as any)?.trust_line   ?? 'More than one hundred businesses served across Nevada';

  const heroTitlePlain = heroTitle.replace(heroGrad, '').trim();

  return (
    <>
      {/* ─── HERO ─────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-20 pb-16" style={{ background: 'white' }}>
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 65% 55% at 68% 40%, rgba(18,96,200,.06) 0%, transparent 70%), radial-gradient(ellipse 40% 60% at -5% 60%, rgba(59,146,245,.04) 0%, transparent 60%)' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-10">
          <div className="grid lg:grid-cols-[1fr_400px] gap-14 items-center">

            {/* Left: text */}
            <div>
              <div
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-6 px-4 py-1.5 rounded-full border"
                style={{ background: 'var(--pale)', color: 'var(--blue)', borderColor: 'rgba(18,96,200,.18)' }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--sky)' }} />
                {heroBadge}
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6 leading-[1.05]">
                {heroTitlePlain && <>{heroTitlePlain}<br /></>}
                <span className="gradient-text">{heroGrad}</span>
              </h1>

              <p className="text-lg sm:text-xl leading-relaxed max-w-xl mb-10" style={{ color: 'var(--text-muted)' }}>
                {heroDesc}
              </p>

              <div className="flex flex-wrap gap-3 mb-12">
                <Link to="/contact" className="btn-primary text-base px-7 py-3.5">
                  {heroCta1} <ArrowRight size={16} />
                </Link>
                <Link to="/portfolio" className="btn-secondary text-base px-7 py-3.5">
                  View Case Studies
                </Link>
                <a href="https://steffanhaeberle.com/resume.html" target="_blank" rel="noopener noreferrer"
                  className="text-base px-7 py-3.5 inline-flex items-center gap-2 rounded-xl font-bold transition-all duration-200"
                  style={{ background: 'rgba(16,185,129,0.1)', color: '#059669', border: '1.5px solid rgba(16,185,129,0.3)', fontFamily: 'Manrope, system-ui, sans-serif' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(16,185,129,0.18)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(16,185,129,0.55)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 14px rgba(16,185,129,0.18)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(16,185,129,0.1)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(16,185,129,0.3)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
                >
                  <FileText size={16} /> View Resume
                </a>
              </div>

              {/* Trust row */}
              <div className="flex items-center gap-4 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
                <div className="flex">
                  {['M','S','D','R'].map((l, i) => (
                    <div key={l} className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold"
                      style={{ background: 'linear-gradient(135deg, var(--blue), var(--sky))', color: 'white', marginLeft: i === 0 ? 0 : -8, zIndex: 4 - i }}>
                      {l}
                    </div>
                  ))}
                </div>
                <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  <strong style={{ display: 'block', color: 'var(--text-h)', fontWeight: 700 }}>
                    {heroTrust}
                  </strong>
                  Rated 5.0 stars · Google Partner Certified
                </div>
              </div>
            </div>

            {/* Right: data card */}
            <div
              className="rounded-2xl p-6 hidden lg:block"
              style={{ background: 'white', border: '1px solid var(--border)', boxShadow: '0 16px 56px rgba(9,33,61,.13), 0 4px 16px rgba(9,33,61,.07)' }}
            >
              {/* Profile row */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg"
                    style={{ background: 'linear-gradient(140deg, var(--blue), var(--sky))', color: 'white' }}>
                    SH
                  </div>
                  <div>
                    <div className="font-bold text-sm font-jakarta" style={{ color: 'var(--text-h)' }}>Steffan Haeberle</div>
                    <div className="text-xs font-semibold" style={{ color: 'var(--blue)' }}>Las Vegas SEO Expert</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#16a34a' }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#22c55e' }} />
                  Available
                </div>
              </div>

              {/* Rank chips */}
              <div className="grid grid-cols-2 gap-2.5 mb-5">
                {[
                  { v: '#1',   l: 'Las Vegas SEO' },
                  { v: '#1',   l: 'Summerlin SEO' },
                  { v: '20+',  l: 'Years Experience' },
                  { v: '340%', l: 'Avg Traffic Lift' },
                ].map((r) => (
                  <div key={r.l} className="rounded-xl p-3"
                    style={{ background: 'var(--blue-sec)', border: '1px solid var(--blue-sec-b)' }}>
                    <div className="font-black text-xl font-jakarta" style={{ color: 'var(--blue)', lineHeight: 1 }}>{r.v}</div>
                    <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{r.l}</div>
                  </div>
                ))}
              </div>

              {/* Free audit checklist */}
              <div className="mb-5">
                <div className="text-xs font-semibold uppercase tracking-wider mb-2.5" style={{ color: 'var(--text-dim)' }}>
                  Free SEO Audit Includes
                </div>
                <div className="flex flex-col gap-1.5">
                  {[
                    'Full technical site audit',
                    'Competitor gap analysis',
                    'Local ranking opportunities',
                    'Custom growth roadmap',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5 rounded-lg px-3 py-1.5"
                      style={{ background: 'var(--blue-sec)', border: '1px solid var(--blue-sec-b)' }}>
                      <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                        style={{ background: 'linear-gradient(135deg, var(--blue), var(--sky))' }}>
                        <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                          <path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {['Technical SEO','GEO / AI Search','Local SEO','PPC','E-E-A-T','Core Web Vitals'].map((t) => (
                  <span key={t} className="text-xs font-semibold px-2 py-1 rounded-md"
                    style={{ background: 'var(--pale)', color: 'var(--blue)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUST BAR ────────────────────────────────── */}
      <div style={{ background: 'var(--blue-sec)', borderTop: '1px solid var(--blue-sec-b)', borderBottom: '1px solid var(--blue-sec-b)', padding: '18px 0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-8 flex-wrap">
          <span className="text-xs font-bold uppercase tracking-wider flex-shrink-0" style={{ color: '#7AAED4' }}>
            Trusted By
          </span>
          {clients.map((c) => (
            <a key={c.name} href={c.url} target="_blank" rel="noopener noreferrer"
              className="text-sm font-bold transition-colors"
              style={{ color: '#7AAED4' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--blue)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#7AAED4'; }}>
              {c.name}
            </a>
          ))}
        </div>
      </div>

      {/* ─── STATS ────────────────────────────────────── */}
      <section className="py-16" style={{ background: 'white' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden"
            style={{ background: 'var(--border)', border: '1px solid var(--border)', boxShadow: '0 2px 8px rgba(9,33,61,.06)' }}>
            {stats.map((s) => (
              <div key={s.label} className="py-8 px-6" style={{ background: 'white' }}>
                <div className="text-4xl sm:text-5xl font-black font-jakarta mb-2" style={{ color: 'var(--blue)' }}>
                  {s.value}
                </div>
                <div className="text-sm font-bold mb-1" style={{ color: 'var(--text-h)' }}>{s.label}</div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─────────────────────────────────── */}
      <section className="py-16 sec-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="section-label mx-auto">Full-Service Digital Marketing</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">
              Everything You Need to <span className="gradient-text">Win Online</span>
            </h2>
            <p className="max-w-xl mx-auto" style={{ color: 'var(--text-muted)' }}>
              From technical SEO foundations to AI search optimisation — one expert, every lever.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {services.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link key={svc.href} to={svc.href} className="service-card group">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: 'var(--pale)' }}>
                    <Icon size={18} style={{ color: 'var(--blue)' }} />
                  </div>
                  <h3 className="text-sm font-bold mb-2 font-jakarta" style={{ color: 'var(--text-h)' }}>
                    {svc.title}
                  </h3>
                  <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
                    {svc.desc}
                  </p>
                  <div className="flex items-center gap-1 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: 'var(--blue)' }}>
                    Learn more <ChevronRight size={12} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── ABOUT / WHY ME ───────────────────────────── */}
      <section className="py-16" style={{ background: 'white' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Timeline card */}
            <div className="relative">
              <div
                className="absolute top-[-20px] right-[-20px] z-10 rounded-xl px-5 py-4 text-center"
                style={{ background: 'var(--blue)', boxShadow: '0 8px 32px rgba(18,96,200,.35)', color: 'white' }}
              >
                <div className="text-3xl font-black font-jakarta leading-none">#1</div>
                <div className="text-xs opacity-85 mt-1 whitespace-nowrap">Las Vegas SEO</div>
              </div>
              <div
                className="rounded-2xl p-8"
                style={{ background: 'white', border: '1px solid var(--border)', boxShadow: '0 12px 40px rgba(9,33,61,.1)' }}
              >
                {[
                  { year: '2005', title: 'Started in Digital Marketing', sub: 'Early SEO, PPC & web strategy' },
                  { year: '2012', title: 'Launched Las Vegas SEO Practice', sub: 'Dedicated local & multi-location SEO' },
                  { year: '2020', title: 'AI & Machine Learning Integration', sub: 'First-mover in AI-assisted campaigns' },
                  { year: '2024', title: 'GEO / AI Search Optimization', sub: 'ChatGPT, Perplexity & AI Overviews' },
                ].map((e, i, arr) => (
                  <div key={e.year} className={`flex items-start gap-5 ${i < arr.length - 1 ? 'pb-6' : ''}`}
                    style={{ borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none', marginBottom: i < arr.length - 1 ? 0 : undefined }}>
                    <div className="font-black text-3xl font-jakarta min-w-[72px]" style={{ color: 'var(--blue)', lineHeight: 1 }}>
                      {e.year}
                    </div>
                    <div className="pt-1">
                      <div className="text-sm font-bold font-jakarta" style={{ color: 'var(--text-h)' }}>{e.title}</div>
                      <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{e.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Text */}
            <div>
              <div className="section-label">Why Work With Me</div>
              <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-6">
                Nearly 20 Years at the <span className="gradient-text">Cutting Edge</span>
              </h2>
              <p className="leading-relaxed mb-4" style={{ color: 'var(--text-body)' }}>
                Since 2005 I've been at the forefront of every major shift in digital marketing — from the era of PageRank manipulation to today's AI-powered search landscape. I've lived through every core algorithm update and adapted ahead of the curve each time.
              </p>
              <p className="leading-relaxed mb-8" style={{ color: 'var(--text-body)' }}>
                That depth means I don't just react to changes. I anticipate them. Las Vegas businesses that work with me gain a competitive advantage that takes years to build.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { icon: Award,      label: 'Google Partner Certified' },
                  { icon: TrendingUp, label: 'Proven ROI Track Record' },
                  { icon: Users,      label: 'Dozens of Clients Served' },
                  { icon: Zap,        label: 'AI-First Methodology' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: 'var(--blue-sec)', border: '1px solid var(--blue-sec-b)' }}>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'var(--pale)' }}>
                      <Icon size={15} style={{ color: 'var(--blue)' }} />
                    </div>
                    <span className="text-sm font-semibold" style={{ color: 'var(--text-h)' }}>{label}</span>
                  </div>
                ))}
              </div>

              <Link to="/about" className="btn-secondary">
                About Steffan <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROCESS ──────────────────────────────────── */}
      <section className="py-16 sec-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="section-label mx-auto">How It Works</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">
              From Audit to <span className="gradient-text">Measurable Growth</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-7 left-[15%] right-[15%] h-px"
              style={{ background: 'linear-gradient(90deg, transparent, var(--blue-sec-b) 20%, var(--blue-sec-b) 80%, transparent)' }} />
            {processSteps.map((s) => (
              <div key={s.n} className="text-center px-4 group">
                <div
                  className="w-14 h-14 rounded-full mx-auto mb-5 flex items-center justify-center font-black text-lg font-jakarta relative z-10 transition-all duration-200"
                  style={{ background: 'white', border: '2px solid var(--border-h)', color: 'var(--blue)' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'var(--blue)';
                    (e.currentTarget as HTMLElement).style.color = 'white';
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--blue)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(18,96,200,.35)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'white';
                    (e.currentTarget as HTMLElement).style.color = 'var(--blue)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-h)';
                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  }}
                >
                  {s.n}
                </div>
                <h3 className="text-sm font-bold mb-2 font-jakarta" style={{ color: 'var(--text-h)' }}>{s.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CLIENTS ──────────────────────────────────── */}
      <section className="py-14" style={{ background: 'white' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="section-label mx-auto">Trusted By</div>
            <h2 className="text-3xl font-black font-jakarta">Client Roster</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {clients.map((c) => (
              <a key={c.name} href={c.url} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 p-5 rounded-2xl transition-all duration-200"
                style={{ background: 'white', border: '1px solid var(--border)', boxShadow: '0 1px 3px rgba(9,33,61,.04)' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--blue)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(18,96,200,.1)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 1px 3px rgba(9,33,61,.04)';
                }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
                  style={{ background: 'var(--pale)', color: 'var(--blue)' }}>
                  {c.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-bold" style={{ color: 'var(--text-h)' }}>{c.name}</div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{c.desc}</div>
                </div>
              </a>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/portfolio" className="btn-secondary text-sm">View Full Portfolio <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────── */}
      {testimonials.length > 0 && (
        <section className="py-14 sec-blue">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <div className="section-label mx-auto">Client Results</div>
              <h2 className="text-3xl font-black font-jakarta">What Las Vegas Businesses Are Saying</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div key={t.id} className="rounded-2xl p-6 flex flex-col"
                  style={{ background: 'white', border: '1px solid var(--border)', boxShadow: '0 1px 3px rgba(9,33,61,.04)' }}>
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={14} style={{ color: '#F59E0B', fill: '#F59E0B' }} />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed italic flex-1 mb-4" style={{ color: 'var(--text-body)' }}>
                    "{t.content}"
                  </p>
                  <div className="pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                    <div className="text-sm font-bold" style={{ color: 'var(--text-h)' }}>{t.name}</div>
                    {t.role && (
                      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {t.role}{t.company ? `, ${t.company}` : ''}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/testimonials" className="btn-secondary text-sm">Read All Reviews <ArrowRight size={14} /></Link>
            </div>
          </div>
        </section>
      )}

      {/* ─── BLOG ─────────────────────────────────────── */}
      {posts.length > 0 && (
        <section className="py-14" style={{ background: 'white' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="section-label">Latest Insights</div>
                <h2 className="text-3xl font-black font-jakarta">From the Blog</h2>
              </div>
              <Link to="/blog" className="btn-secondary text-sm hidden sm:inline-flex">
                All Articles <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link key={post.id} to={`/blog/${post.slug}`}
                  className="group rounded-2xl overflow-hidden transition-all duration-200"
                  style={{ background: 'white', border: '1px solid var(--border)', boxShadow: '0 1px 3px rgba(9,33,61,.04)' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--blue)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(18,96,200,.1)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 1px 3px rgba(9,33,61,.04)';
                  }}
                >
                  {post.image_url && (
                    <div className="h-44 overflow-hidden">
                      <img src={post.image_url} alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                  <div className="p-5">
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--blue)' }}>
                      {post.category}
                    </span>
                    <h3 className="text-base font-bold mt-2 mb-2 leading-snug font-jakarta transition-colors"
                      style={{ color: 'var(--text-h)' }}>
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--text-muted)' }}>
                        {post.excerpt}
                      </p>
                    )}
                    <div className="flex items-center gap-1 text-xs font-bold mt-3 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: 'var(--blue)' }}>
                      Read Article <ChevronRight size={12} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── CTA BAND ─────────────────────────────────── */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, var(--navy) 0%, #10356B 100%)' }}
      >
        {/* Ambient */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 80% at 80% 50%, rgba(59,146,245,.1) 0%, transparent 60%)' }} />
        <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-6 px-4 py-1.5 rounded-full border"
            style={{ background: 'rgba(59,146,245,.12)', borderColor: 'rgba(59,146,245,.28)', color: '#93c5fd' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            No Contracts · No Risk
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4" style={{ color: 'white' }}>
            Ready to Dominate Las Vegas Search?
          </h2>
          <p className="text-lg mb-10 leading-relaxed" style={{ color: 'rgba(255,255,255,.65)' }}>
            Get a comprehensive free SEO audit and discover exactly what it takes to outrank your competitors in Las Vegas, Henderson, and Summerlin.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/contact"
              className="inline-flex items-center gap-2 font-bold text-sm px-7 py-3.5 rounded-xl transition-all"
              style={{ background: 'white', color: 'var(--navy)', boxShadow: '0 4px 16px rgba(0,0,0,.15)', fontFamily: 'Manrope, system-ui, sans-serif' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(0,0,0,.2)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(0,0,0,.15)'; }}
            >
              Schedule Free Consultation <ArrowRight size={16} />
            </Link>
            <a href="tel:+17253016081"
              className="inline-flex items-center gap-2 font-bold text-sm px-7 py-3.5 rounded-xl transition-all"
              style={{ background: 'transparent', color: 'white', border: '1.5px solid rgba(255,255,255,.35)', fontFamily: 'Manrope, system-ui, sans-serif' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'white'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,.08)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,.35)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              <Phone size={16} /> 725-301-6081
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
