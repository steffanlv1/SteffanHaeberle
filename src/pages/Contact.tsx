import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, ArrowRight, FileText } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const services = [
  'SEO / Organic Search', 'Local SEO / Map Pack', 'GEO / AI Search', 'PPC / Paid Advertising',
  'Social Media Marketing', 'Content Marketing', 'Email Marketing', 'Analytics & Data',
  'Web Development', 'AI Marketing', 'Full-Service Digital Marketing', 'Other',
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', service: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const h = usePageSection('contact', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'Las Vegas SEO Journey';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : "Let's Start Your";
  const heroDesc = h?.content ?? 'Free consultation. No pressure. Just honest advice about what it takes to dominate your Las Vegas market.';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all required fields.');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-contact-email`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify(form),
        },
      );
      const data = await res.json();
      if (!res.ok || data.error) {
        setError(data.error ?? 'Something went wrong. Please try again or call 725-301-6081.');
      } else {
        setSuccess(true);
      }
    } catch {
      setError('Something went wrong. Please try again or call 725-301-6081.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="page-hero grid-bg">
        <div className="glow-dot w-[400px] h-[300px] top-0 left-1/2 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(18,96,200,0.06) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative text-center">
          <div className="section-label mx-auto"><Mail size={12} /> Get In Touch</div>
          <h1 className="text-5xl sm:text-6xl font-black font-jakarta mb-6">
            {heroPlain}<br /><span className="gradient-text">{heroGrad}</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-xl mx-auto">
            {heroDesc}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black font-jakarta text-slate-900 mb-2">Contact Information</h2>
                <p className="text-slate-600 text-sm leading-relaxed">Serving Las Vegas, Henderson, Summerlin, and businesses nationwide.</p>
              </div>
              {[
                { icon: MapPin, label: 'Location', value: 'Las Vegas, NV 89129' },
                { icon: Phone, label: 'Phone', value: '725-301-6081', href: 'tel:+17253016081' },
                { icon: Mail, label: 'Email', value: 'steffan@steffanhaeberle.com', href: 'mailto:steffan@steffanhaeberle.com' },
                { icon: Clock, label: 'Hours', value: 'Mon–Fri: 8am–6pm PST' },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4 p-4 rounded-xl" style={{ background: 'white', border: '1px solid #E4EAF2' }}>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(18,96,200,0.1)' }}>
                    <Icon size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 mb-0.5">{label}</div>
                    {href ? (
                      <a href={href} className="text-sm font-medium text-slate-900 hover:text-blue-600 transition-colors">{value}</a>
                    ) : (
                      <div className="text-sm font-medium text-slate-900">{value}</div>
                    )}
                  </div>
                </div>
              ))}

              <div className="p-5 rounded-2xl" style={{ background: 'rgba(18,96,200,0.04)', border: '1px solid rgba(18,96,200,0.08)' }}>
                <h3 className="text-sm font-bold text-slate-900 mb-3">What Happens Next?</h3>                <div className="space-y-2.5">
                  {[
                    'I review your website and market',
                    'We schedule a 30-min strategy call',
                    'You receive a custom SEO roadmap',
                    'We agree on a plan — zero pressure',
                  ].map((step, i) => (
                    <div key={step} className="flex items-center gap-2.5 text-sm text-slate-600">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background: 'rgba(18,96,200,0.15)', color: '#1260C8' }}>
                        {i + 1}
                      </div>
                      {step}
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="https://steffanhaeberle.com/resume.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-xl font-bold transition-all duration-200 px-5 py-3 text-sm"
                style={{ background: 'rgba(16,185,129,0.08)', color: '#059669', border: '1.5px solid rgba(16,185,129,0.25)', fontFamily: 'Manrope, system-ui, sans-serif' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(16,185,129,0.15)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(16,185,129,0.5)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 14px rgba(16,185,129,0.15)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(16,185,129,0.08)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(16,185,129,0.25)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
              >
                <FileText size={14} /> View Resume
              </a>
            </div>
            <div className="lg:col-span-2">
              {success ? (
                <div className="h-full flex items-center justify-center rounded-3xl p-12 text-center" style={{ background: 'white', border: '1px solid rgba(16,185,129,0.2)' }}>
                  <div>
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(16,185,129,0.1)' }}>
                      <CheckCircle size={32} className="text-emerald-400" />
                    </div>
                    <h2 className="text-2xl font-black font-jakarta text-slate-900 mb-3">Message Sent!</h2>
                    <p className="text-slate-600 mb-6">I'll review your inquiry and reach out within 1 business day. Expect a personal, detailed response — not a template.</p>
                    <a href="/" className="btn-primary">Back to Home <ArrowRight size={14} /></a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="rounded-3xl p-8" style={{ background: 'white', border: '1px solid #E4EAF2' }}>
                  <h2 className="text-xl font-black font-jakarta text-slate-900 mb-6">Send a Message</h2>
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    {[
                      { key: 'name', label: 'Full Name *', placeholder: 'John Smith', type: 'text' },
                      { key: 'email', label: 'Email Address *', placeholder: 'john@company.com', type: 'email' },
                      { key: 'phone', label: 'Phone Number', placeholder: '(725) 555-0000', type: 'tel' },
                      { key: 'company', label: 'Company / Website', placeholder: 'yourbusiness.com', type: 'text' },
                    ].map(({ key, label, placeholder, type }) => (
                      <div key={key}>
                        <label className="block text-xs font-medium text-slate-600 mb-1.5">{label}</label>
                        <input
                          type={type}
                          placeholder={placeholder}
                          value={form[key as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none transition-all duration-200"
                          style={{ background: 'white', border: '1px solid #C5D5E8' }}
                          onFocus={(e) => (e.target.style.borderColor = '#3B92F5')}
                          onBlur={(e) => (e.target.style.borderColor = '#C5D5E8')}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mb-4">
                    <label className="block text-xs font-medium text-slate-600 mb-1.5">Service Interested In</label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm text-slate-900 outline-none transition-all duration-200 appearance-none"
                      style={{ background: 'white', border: '1px solid #C5D5E8' }}
                    >
                      <option value="" className="bg-white text-slate-900">Select a service...</option>
                      {services.map((s) => <option key={s} value={s} className="bg-white text-slate-900">{s}</option>)}
                    </select>
                  </div>
                  <div className="mb-6">
                    <label className="block text-xs font-medium text-slate-600 mb-1.5">Message *</label>
                    <textarea
                      rows={5}
                      placeholder="Tell me about your business, your goals, and your biggest challenges..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 resize-none"
                      style={{ background: 'white', border: '1px solid #C5D5E8' }}
                      onFocus={(e) => (e.target.style.borderColor = '#3B92F5')}
                      onBlur={(e) => (e.target.style.borderColor = '#C5D5E8')}
                    />
                  </div>
                  {error && <p className="text-sm text-red-400 mb-4">{error}</p>}
                  <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-4 disabled:opacity-50 disabled:cursor-not-allowed">
                    {loading ? 'Sending...' : <><Send size={15} /> Send Message</>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
