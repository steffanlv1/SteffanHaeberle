import { useEffect, useState } from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase, type PortfolioItem } from '../lib/supabase';

const categories = ['All', 'SEO', 'Local SEO', 'Technical SEO', 'PPC', 'GEO / AI SEO', 'Content Marketing'];

const clients = [
  { name: 'AdHive Media', url: 'https://adhive.media/', desc: 'Full-service digital media agency. Managed comprehensive SEO, content, and paid campaigns.', tags: ['SEO', 'PPC', 'Content'] },
  { name: 'AdHive Click', url: 'https://adhive.click/', desc: 'Performance marketing affiliate platform. Built SEO foundation and affiliate tracking systems.', tags: ['SEO', 'Affiliate'] },
  { name: 'MedHive Media', url: 'https://medhive.media/', desc: 'Healthcare media division. Specialized in compliant medical content and local SEO.', tags: ['SEO', 'Local SEO', 'Content'] },
  { name: 'Virtue Recovery Center', url: 'https://www.virtuerecoverycenter.com/', desc: 'Flagship addiction treatment center. Achieved Google Map Pack placement and top organic rankings.', tags: ['SEO', 'Local SEO'] },
  { name: 'Virtue Chandler', url: 'https://virtuerecoverychandler.com/', desc: 'Chandler, AZ location SEO buildout with local citation campaign.', tags: ['Local SEO'] },
  { name: 'Virtue Killeen', url: 'https://killeen.virtuerecoverycenter.com/', desc: 'Killeen, TX market entry SEO strategy with Map Pack ranking.', tags: ['Local SEO'] },
  { name: 'Virtue Las Vegas', url: 'https://lasvegas.virtuerecoverycenter.com/', desc: 'Las Vegas addiction treatment local SEO with competitive keyword strategy.', tags: ['SEO', 'Local SEO'] },
  { name: 'Virtue Houston', url: 'https://houston.virtuerecoverycenter.com/', desc: 'Houston, TX healthcare SEO in an extremely competitive market.', tags: ['Local SEO'] },
  { name: 'Virtue at the Pointe', url: 'https://virtueatthepointe.com/', desc: 'Luxury treatment center SEO with premium keyword targeting.', tags: ['SEO'] },
  { name: 'Silver State Adolescent', url: '#', desc: 'Adolescent treatment center SEO with youth-focused keyword strategy.', tags: ['SEO', 'Local SEO'] },
  { name: 'Virtue Eating Disorder', url: 'https://virtueeatingdisorder.com/', desc: 'Eating disorder treatment SEO with sensitive topic content strategy.', tags: ['SEO', 'Content'] },
  { name: 'Ambience Recovery', url: 'https://ambiencerecovery.com/', desc: 'Recovery center brand launch including SEO foundation and content strategy.', tags: ['SEO', 'Content'] },
  { name: 'Eric Roy Law Firm', url: 'https://ericroylawfirm.com', desc: 'Personal injury law SEO with highly competitive legal keyword targeting in Las Vegas.', tags: ['SEO', 'Local SEO'] },
  { name: 'Overnight Prints', url: 'https://overnightprints.com', desc: 'National e-commerce SEO and PPC management with shopping campaign optimization.', tags: ['SEO', 'PPC'] },
  { name: 'Rackwise', url: 'https://rackwise.com', desc: 'SaaS data center management platform. Technical SEO overhaul with 210% conversion increase.', tags: ['SEO', 'Technical SEO'] },
  { name: 'Spearmint Rhino LV', url: 'https://spearmintRhinolv.com', desc: 'Entertainment venue local SEO strategy with location-specific optimization.', tags: ['Local SEO'] },
];

export default function Portfolio() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    supabase.from('portfolio_items').select('*').eq('published', true).order('created_at', { ascending: false }).then(({ data }) => {
      if (data) setItems(data);
    });
  }, []);

  const filtered = activeCategory === 'All' ? items : items.filter((i) => i.category === activeCategory);

  return (
    <>
      <section className="page-hero grid-bg">
        <div className="glow-dot w-[400px] h-[300px] top-0 left-1/2 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(18,96,200,0.06) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="section-label lg:mx-0 mx-auto">Case Studies &amp; Results</div>
              <h1 className="text-5xl sm:text-6xl font-black font-jakarta mb-6">
                Portfolio &amp; <span className="gradient-text">Client Results</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-xl lg:mx-0 mx-auto">
                Real campaigns. Real numbers. Here is a sample of what nearly 20 years of Las Vegas SEO expertise looks like in practice.
              </p>
            </div>
            <div className="hidden lg:block relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '16/9' }}>
                <img
                  src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Digital marketing results and analytics"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(18,96,200,0.25) 0%, transparent 100%)' }} />
              </div>
              {/* Floating metric */}
              <div className="absolute -bottom-4 -left-4 rounded-2xl px-5 py-4 shadow-xl"
                style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                <div className="text-2xl font-black gradient-text font-jakarta">Dozens</div>
                <div className="text-xs" style={{ color: 'var(--text-dim)' }}>Campaigns delivered</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-black font-jakarta text-white mb-6">Case Studies</h2>
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${activeCategory === cat ? 'text-[#050810]' : 'text-slate-400 hover:text-white'}`}
                style={activeCategory === cat
                  ? { background: 'linear-gradient(140deg,#1260C8,#3B92F5)' }
                  : { background: 'rgba(18,96,200,0.03)', border: '1px solid #D5E9FF' }}>
                {cat}
              </button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {filtered.map((item) => (
              <div key={item.id} className="rounded-2xl p-6" style={{ background: 'white', border: '1px solid #E4EAF2' }}>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{item.category}</span>
                  {item.client && <span className="text-xs text-slate-400">{item.client}</span>}
                </div>
                <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                {item.description && <p className="text-sm text-slate-400 leading-relaxed mb-4">{item.description}</p>}
                {item.results && (
                  <div className="p-3 rounded-xl" style={{ background: 'rgba(18,96,200,0.03)', border: '1px solid rgba(18,96,200,0.12)' }}>
                    <div className="text-xs font-bold text-amber-400 mb-1">Results</div>
                    <div className="text-xs text-slate-400">{item.results}</div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Client List */}
          <div className="mb-4">
            <div className="section-label">Client Roster</div>
            <h2 className="text-2xl font-black font-jakarta text-white mb-6">Full Client List</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {clients.map((client) => (
              <div key={client.name} className="rounded-xl p-4" style={{ background: 'white', border: '1px solid #E4EAF2' }}>
                <div className="flex items-start justify-between mb-2">
                  <div className="text-sm font-bold text-white">{client.name}</div>
                  {client.url !== '#' && (
                    <a href={client.url} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-amber-400 transition-colors ml-1">
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-2">{client.desc}</p>
                <div className="flex flex-wrap gap-1">
                  {client.tags.map((tag) => (
                    <span key={tag} className="px-1.5 py-0.5 rounded text-xs" style={{ background: 'rgba(18,96,200,0.06)', color: 'var(--blue)' }}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="rounded-3xl p-12" style={{ background: 'linear-gradient(135deg,rgba(18,96,200,0.06),rgba(59,146,245,0.05))', border: '1px solid rgba(18,96,200,0.2)' }}>
            <h2 className="text-3xl font-black font-jakarta mb-4">Ready to Add Your <span className="gradient-text">Success Story?</span></h2>
            <p className="text-slate-400 mb-8">Schedule a free consultation to discuss how we can achieve similar results for your Las Vegas business.</p>
            <Link to="/contact" className="btn-primary">Get Started <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
