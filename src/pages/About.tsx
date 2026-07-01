import { Link } from 'react-router-dom';
import { ArrowRight, Award, TrendingUp, Users, MapPin, Star, Code, Brain, Zap, FileText } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const timeline = [
  { year: '2005–2008', title: 'Early Days of SEO', desc: 'Started in SEO during the Wild West era — keyword density, directory submissions, and link schemes. Quickly recognized the need for sustainable, white-hat methodology.' },
  { year: '2008–2012', title: 'Algorithm Mastery', desc: 'Survived and thrived through Google\'s Panda and Penguin updates when most agencies lost rankings. Built a methodology focused on genuine quality signals.' },
  { year: '2012–2016', title: 'Agency & Enterprise Work', desc: 'Worked with AdHive Media and national brands. Managed SEO campaigns with $1M+ monthly search revenue at stake. Developed enterprise-scale processes.' },
  { year: '2016–2020', title: 'Multi-Channel Expansion', desc: 'Expanded expertise into PPC, social media, content marketing, and email marketing — becoming a true full-stack digital marketer.' },
  { year: '2020–2023', title: 'Technical & Local Domination', desc: 'Deep specialization in technical SEO, Core Web Vitals, and local SEO. Helped Virtue Recovery Centers build an 8-location SEO infrastructure.' },
  { year: '2023–Present', title: 'AI-First Marketing', desc: 'Pioneering Generative Engine Optimization (GEO) and AI-assisted marketing strategies. Staying ahead of the curve as AI reshapes search.' },
];

const expertise = [
  { icon: TrendingUp, title: 'SEO & GEO', level: 99 },
  { icon: MapPin, title: 'Local SEO', level: 98 },
  { icon: Users, title: 'Digital Marketing', level: 95 },
  { icon: Code, title: 'Web Development', level: 88 },
  { icon: Brain, title: 'AI Marketing', level: 92 },
  { icon: Zap, title: 'Marketing Analytics', level: 94 },
];

export default function About() {
  const h = usePageSection('about', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'One Obsession.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Nearly 20 Years.';
  const heroDesc = h?.content ?? 'I am Steffan Haeberle — a Las Vegas-based SEO expert, digital marketer, and AI enthusiast who has spent nearly two decades helping businesses dominate their markets online.';
  return (
    <>
      <section className="page-hero grid-bg">
        {/* Pug hero image */}
        <img
          src="/image.png"
          alt="Two pugs"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ zIndex: 0 }}
        />
        {/* Overlay — keeps text readable */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(120deg, rgba(5,8,22,0.92) 0%, rgba(5,8,22,0.78) 55%, rgba(5,8,22,0.55) 100%)', zIndex: 1 }}
        />
        <div className="glow-dot w-[500px] h-[300px] top-0 left-1/2 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(18,96,200,0.08) 0%, transparent 70%)', zIndex: 2 }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative" style={{ zIndex: 2 }}>
          <div className="section-label" style={{ color: '#60a5fa', borderColor: 'rgba(96,165,250,0.3)' }}><Users size={12} /> About Steffan</div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6" style={{ color: 'white' }}>
            {heroPlain}<br /><span className="gradient-text">{heroGrad}</span>
          </h1>
          <p className="text-xl max-w-2xl mb-8 leading-relaxed" style={{ color: 'rgba(203,213,225,0.95)' }}>
            {heroDesc}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">Work With Me <ArrowRight size={14} /></Link>
            <a
              href="https://steffanhaeberle.com/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl font-bold transition-all duration-200 px-5 py-3 text-sm"
              style={{ background: 'rgba(16,185,129,0.18)', color: '#34d399', border: '1.5px solid rgba(52,211,153,0.45)', fontFamily: 'Manrope, system-ui, sans-serif' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(16,185,129,0.28)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(52,211,153,0.7)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(16,185,129,0.25)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(16,185,129,0.18)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(52,211,153,0.45)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
            >
              <FileText size={14} /> View Resume
            </a>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Full-width image banner */}
          <div className="relative rounded-3xl overflow-hidden mb-12" style={{ height: 280 }}>
            <img
              src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1920&h=600&dpr=1"
              alt="Professional digital marketing workspace"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(5,8,16,0.85) 0%, rgba(5,8,16,0.4) 60%, rgba(5,8,16,0.2) 100%)' }} />
            <div className="absolute inset-0 flex items-center px-10">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#60a5fa' }}>Las Vegas, NV · Since 2005</div>
                <div className="text-3xl sm:text-4xl font-black font-jakarta" style={{ color: 'white' }}>Helping Businesses Dominate<br />Their Digital Markets</div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <div className="section-label">My Story</div>
              <h2 className="text-3xl font-black font-jakarta mb-6">From SEO Experimenter to Las Vegas Search Authority</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>My journey into SEO started in 2005 when most people had never heard the term. I was fascinated by the idea that you could build something online and have people find it organically — without paying for every click. I spent countless hours studying, testing, and refining what worked.</p>
                <p>Over nearly 20 years, I have navigated every major shift in the digital landscape: from the early directory-submission era through Google's algorithm revolutions, the mobile transition, social media's rise, and now the AI transformation of search. Each shift was a new puzzle to solve.</p>
                <p>Today, I work with businesses in Las Vegas, Henderson, Summerlin, and beyond — helping them achieve and maintain dominant positions in an increasingly competitive digital marketplace. My approach combines deep technical knowledge, creative content strategy, and data-driven decision making.</p>
                <p>I believe great SEO is not a trick or a shortcut — it is the long game of building a website that genuinely deserves to rank because it serves users better than anything else on the internet.</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary text-sm">Schedule Consultation <ArrowRight size={13} /></Link>
                <Link to="/portfolio" className="btn-secondary text-sm">View Results</Link>
                <a href="https://steffanhaeberle.com/resume.html" target="_blank" rel="noopener noreferrer"
                  className="text-sm inline-flex items-center gap-2 rounded-xl font-bold transition-all duration-200 px-4 py-2.5"
                  style={{ background: 'rgba(16,185,129,0.1)', color: '#059669', border: '1.5px solid rgba(16,185,129,0.3)', fontFamily: 'Manrope, system-ui, sans-serif' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(16,185,129,0.18)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(16,185,129,0.55)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 14px rgba(16,185,129,0.18)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(16,185,129,0.1)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(16,185,129,0.3)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
                >
                  <FileText size={13} /> View Resume
                </a>
              </div>
            </div>
            <div>
              {/* Profile card */}
              <div className="rounded-3xl p-8 mb-6" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center font-black text-3xl flex-shrink-0"
                    style={{ background: 'linear-gradient(140deg, #1260C8, #3B92F5)', color: 'white' }}>
                    SH
                  </div>
                  <div>
                    <h3 className="text-xl font-black font-jakarta text-white">Steffan Haeberle</h3>
                    <p className="text-blue-600 text-sm">Las Vegas SEO Expert</p>
                    <div className="flex items-center gap-0.5 mt-1">
                      {[...Array(5)].map((_, i) => <Star key={i} size={12} className="text-blue-600 fill-blue-600" />)}
                      <span className="text-xs text-slate-400 ml-1">50+ reviews</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  {expertise.map(({ icon: Icon, title, level }) => (
                    <div key={title}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Icon size={12} className="text-blue-600" /> {title}
                        </div>
                        <span className="text-blue-600">{level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full" style={{ background: 'rgba(18,96,200,0.03)' }}>
                        <div className="h-full rounded-full transition-all" style={{ width: `${level}%`, background: 'linear-gradient(90deg, #1260C8, #3B92F5)' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Based In', value: 'Las Vegas, NV' },
                  { label: 'Experience', value: '20+ Years' },
                  { label: 'Clients Served', value: 'Dozens' },
                  { label: 'Languages', value: 'English' },
                ].map((item) => (
                  <div key={item.label} className="p-4 rounded-xl text-center" style={{ background: 'rgba(18,96,200,0.04)', border: '1px solid rgba(18,96,200,0.1)' }}>
                    <div className="text-sm font-bold text-white">{item.value}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12" style={{ background: 'rgba(18,96,200,0.03)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="section-label mx-auto">Career Journey</div>
            <h2 className="text-3xl font-black font-jakarta">20 Years of Digital Evolution</h2>
          </div>
          <div className="space-y-4">
            {timeline.map((item, i) => (
              <div key={item.year} className="flex gap-5 items-stretch group">
                {/* Year column */}
                <div className="flex flex-col items-center flex-shrink-0 w-24">
                  <div className="rounded-xl px-3 py-2 text-center w-full"
                    style={{ background: 'linear-gradient(135deg, var(--blue), var(--sky))' }}>
                    <div className="text-xs font-black leading-tight" style={{ color: 'white' }}>{item.year.split('–')[0]}</div>
                    {item.year.includes('–') && (
                      <div className="text-xs font-bold leading-tight" style={{ color: 'rgba(255,255,255,0.7)' }}>{item.year.split('–')[1]}</div>
                    )}
                  </div>
                  {i < timeline.length - 1 && (
                    <div className="w-px flex-1 mt-2" style={{ background: 'linear-gradient(to bottom, rgba(18,96,200,0.3), rgba(18,96,200,0.05))' }} />
                  )}
                </div>
                {/* Content card */}
                <div className="flex-1 rounded-2xl p-5 mb-1 transition-all duration-200"
                  style={{ background: 'white', border: '1px solid rgba(18,96,200,0.1)', borderLeft: '3px solid var(--blue)' }}>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-base font-bold font-jakarta" style={{ color: 'var(--text-h)' }}>{item.title}</h3>
                    <span className="text-xs font-semibold px-2 py-1 rounded-md flex-shrink-0"
                      style={{ background: 'rgba(18,96,200,0.07)', color: 'var(--blue)' }}>
                      {i === timeline.length - 1 ? 'Now' : `Era ${i + 1}`}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="rounded-3xl p-12" style={{ background: 'linear-gradient(135deg, rgba(18,96,200,0.08), rgba(59,146,245,0.05))', border: '1px solid rgba(18,96,200,0.2)' }}>
            <h2 className="text-3xl font-black font-jakarta mb-4">Let's Build Something <span className="gradient-text">Remarkable Together</span></h2>
            <p className="text-slate-400 mb-8">Nearly 20 years of expertise, ready to be deployed for your business. Schedule a free strategy session today.</p>
            <Link to="/contact" className="btn-primary">Schedule Free Consultation <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
