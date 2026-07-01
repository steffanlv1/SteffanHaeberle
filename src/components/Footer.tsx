import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

const serviceLinks = [
  { label: 'Las Vegas SEO', href: '/seo' },
  { label: 'Local SEO & Map Pack', href: '/seo/local-seo' },
  { label: 'GEO / AI Search', href: '/seo/geo' },
  { label: 'PPC Management', href: '/ppc' },
  { label: 'Content Marketing', href: '/content-marketing' },
  { label: 'Social Media Marketing', href: '/social-media' },
  { label: 'Email Marketing', href: '/email-marketing' },
  { label: 'Marketing Analytics', href: '/analytics' },
];

const quickLinks = [
  { label: 'About Steffan', href: '/about' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm"
                style={{ background: 'linear-gradient(140deg, var(--blue), var(--sky))', color: 'white' }}
              >
                SH
              </div>
              <div>
                <div className="font-bold font-jakarta" style={{ color: 'var(--text-h)' }}>Steffan Haeberle</div>
                <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--blue)' }}>
                  Las Vegas SEO Expert
                </div>
              </div>
            </Link>

            <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>
              Nearly 20 years of digital marketing expertise serving businesses in Las Vegas, Henderson, Summerlin, and beyond.
            </p>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                <MapPin size={14} style={{ color: 'var(--blue)', flexShrink: 0 }} />
                Las Vegas, NV 89129
              </div>
              <a
                href="tel:+17253016081"
                className="flex items-center gap-2 text-sm transition-colors"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--blue)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'; }}
              >
                <Phone size={14} style={{ color: 'var(--blue)', flexShrink: 0 }} />
                725-301-6081
              </a>
              <a
                href="mailto:steffan@steffanhaeberle.com"
                className="flex items-center gap-2 text-sm transition-colors"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--blue)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'; }}
              >
                <Mail size={14} style={{ color: 'var(--blue)', flexShrink: 0 }} />
                steffan@steffanhaeberle.com
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-wider mb-4"
              style={{ color: 'var(--text-h)' }}
            >
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm transition-colors flex items-center gap-1.5 group"
                    style={{ color: 'var(--text-muted)' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--blue)'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'; }}
                  >
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: 'var(--blue-sec-b)' }}
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-wider mb-4"
              style={{ color: 'var(--text-h)' }}
            >
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm transition-colors flex items-center gap-1.5"
                    style={{ color: 'var(--text-muted)' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--blue)'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'; }}
                  >
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: 'var(--blue-sec-b)' }}
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-wider mb-4"
              style={{ color: 'var(--text-h)' }}
            >
              Ready to Rank?
            </h4>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
              Get a free SEO audit and discover exactly what it will take to dominate your Las Vegas market.
            </p>
            <Link to="/contact" className="btn-primary text-sm w-full justify-center">
              Free SEO Audit
            </Link>
            <div
              className="mt-4 p-4 rounded-xl"
              style={{ background: 'var(--blue-sec)', border: '1px solid var(--blue-sec-b)' }}
            >
              <div className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-dim)' }}>
                Serving
              </div>
              <div className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Las Vegas · Henderson · Summerlin · North Las Vegas · Boulder City · Mesquite
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor: 'var(--border)' }}
        >
          <p className="text-xs" style={{ color: 'var(--text-dim)' }}>
            &copy; {year} Steffan Haeberle. All rights reserved. | steffanhaeberle.com
          </p>
          <div className="flex items-center gap-5">
            <Link to="/terms" className="text-xs transition-colors" style={{ color: 'var(--text-dim)' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--blue)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-dim)'; }}>
              Terms
            </Link>
            <Link to="/privacy" className="text-xs transition-colors" style={{ color: 'var(--text-dim)' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--blue)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-dim)'; }}>
              Privacy
            </Link>
            {/* Admin access — intentionally low-profile */}
            <Link to="/admin" className="text-xs transition-colors" style={{ color: 'var(--text-dim)' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-dim)'; }}>
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
