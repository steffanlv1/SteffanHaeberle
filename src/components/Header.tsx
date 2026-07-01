import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const services = [
  { label: 'SEO', href: '/seo', desc: 'Search Engine Optimization' },
  { label: 'Local SEO / Map Pack', href: '/seo/local-seo', desc: 'Google Maps Domination' },
  { label: 'GEO / AI Search', href: '/seo/geo', desc: 'Generative Engine Optimization' },
  { label: 'AI & Machine Learning', href: '/ai', desc: 'AI-Powered Marketing' },
  { label: 'Vibe Coding', href: '/ai/vibe-coding', desc: 'AI-Assisted Development' },
  { label: 'Digital Marketing', href: '/digital-marketing', desc: 'Full-Funnel Campaigns' },
  { label: 'PPC Advertising', href: '/ppc', desc: 'Pay-Per-Click Management' },
  { label: 'Content Marketing', href: '/content-marketing', desc: 'Content Strategy & Creation' },
  { label: 'Social Media', href: '/social-media', desc: 'Social Media Marketing' },
  { label: 'Affiliate Marketing', href: '/affiliate-marketing', desc: 'Affiliate Program Management' },
  { label: 'Mobile Marketing', href: '/mobile-marketing', desc: 'Mobile-First Strategies' },
  { label: 'Email Marketing', href: '/email-marketing', desc: 'Email Campaign Management' },
  { label: 'Marketing Analytics', href: '/analytics', desc: 'Data & Analytics' },
  { label: 'Google Suite', href: '/google-suite', desc: 'GSC, GA4, GMB' },
  { label: 'Web Development', href: '/coding', desc: 'Coding & Development' },
];

const navLinks = [
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b py-3'
          : 'bg-white/90 backdrop-blur-md py-4'
      }`}
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-sm"
            style={{ background: 'linear-gradient(140deg, var(--blue), var(--sky))', color: 'white' }}
          >
            SH
          </div>
          <div>
            <div className="text-sm font-bold leading-tight font-jakarta" style={{ color: 'var(--text-h)' }}>
              Steffan Haeberle
            </div>
            <div className="text-[10px] font-semibold leading-tight tracking-wider uppercase" style={{ color: 'var(--blue)' }}>
              SEO Expert · Las Vegas
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {/* Services dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropOpen(true)}
            onMouseLeave={() => setDropOpen(false)}
          >
            <button
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150"
              style={{ color: dropOpen ? 'var(--blue)' : 'var(--text-body)', background: dropOpen ? 'var(--pale)' : 'transparent' }}
            >
              Services
              <ChevronDown
                size={14}
                style={{ opacity: 0.6, transform: dropOpen ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }}
              />
            </button>

            {/* Mega menu */}
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[640px] rounded-2xl p-4 grid grid-cols-3 gap-1 transition-all duration-200 ${
                dropOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
              }`}
              style={{
                background: 'white',
                border: '1px solid var(--border)',
                boxShadow: '0 16px 48px rgba(9,33,61,.12), 0 4px 12px rgba(9,33,61,.06)',
              }}
            >
              {services.map((s) => (
                <Link
                  key={s.href}
                  to={s.href}
                  className="flex flex-col gap-0.5 px-3 py-2.5 rounded-xl transition-colors duration-150"
                  style={{}}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--pale)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  <span className="text-sm font-semibold" style={{ color: 'var(--text-h)' }}>{s.label}</span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.desc}</span>
                </Link>
              ))}
            </div>
          </div>

          {navLinks.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150"
              style={{
                color: location.pathname === item.href ? 'var(--blue)' : 'var(--text-body)',
                background: location.pathname === item.href ? 'var(--pale)' : 'transparent',
              }}
              onMouseEnter={(e) => {
                if (location.pathname !== item.href) {
                  (e.currentTarget as HTMLElement).style.color = 'var(--blue)';
                  (e.currentTarget as HTMLElement).style.background = 'var(--tint)';
                }
              }}
              onMouseLeave={(e) => {
                if (location.pathname !== item.href) {
                  (e.currentTarget as HTMLElement).style.color = 'var(--text-body)';
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                }
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+17253016081"
            className="text-sm font-medium transition-colors"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--blue)'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'; }}
          >
            725-301-6081
          </a>
          <Link to="/contact" className="btn-primary text-sm px-4 py-2">
            Free Consultation
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 rounded-lg transition-colors"
          style={{ color: 'var(--text-body)' }}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t max-h-[80vh] overflow-y-auto"
          style={{ background: 'white', borderColor: 'var(--border)' }}
        >
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            <div
              className="text-xs font-bold uppercase tracking-wider px-3 py-2"
              style={{ color: 'var(--text-dim)' }}
            >
              Services
            </div>
            {services.map((s) => (
              <Link
                key={s.href}
                to={s.href}
                className="px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
                style={{ color: 'var(--text-body)' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--blue)'; (e.currentTarget as HTMLElement).style.background = 'var(--tint)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-body)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
              >
                {s.label}
              </Link>
            ))}
            <div className="border-t my-2" style={{ borderColor: 'var(--border)' }} />
            {navLinks.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
                style={{ color: 'var(--text-body)' }}
              >
                {item.label}
              </Link>
            ))}
            <div className="border-t my-2" style={{ borderColor: 'var(--border)' }} />
            <Link to="/contact" className="btn-primary text-sm justify-center">Free Consultation</Link>
          </div>
        </div>
      )}
    </header>
  );
}
