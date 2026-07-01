import { Link } from 'react-router-dom';
import { ArrowRight, Mail, TrendingUp, Users, Target, CheckCircle, Phone, BarChart3, Zap } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const services = [
  { title: 'Email Strategy & Planning', desc: 'Comprehensive email marketing roadmaps aligned with your sales funnel and revenue goals.' },
  { title: 'List Building & Segmentation', desc: 'Advanced segmentation strategies to deliver the right message to the right subscriber at the right time.' },
  { title: 'Automated Drip Sequences', desc: 'Behavior-triggered email sequences that nurture leads 24/7 without manual effort.' },
  { title: 'Promotional Campaigns', desc: 'High-converting promotional emails for product launches, sales events, and seasonal campaigns.' },
  { title: 'Newsletter Creation', desc: 'Engaging newsletters that build brand loyalty and keep your audience coming back.' },
  { title: 'A/B Testing', desc: 'Systematic split testing of subject lines, content, CTAs, and send times to maximize performance.' },
  { title: 'Deliverability Optimization', desc: 'Technical setup ensuring your emails land in the inbox, not the spam folder.' },
  { title: 'Analytics & Reporting', desc: 'Deep performance analysis with actionable recommendations for continuous improvement.' },
];

const platforms = ['Klaviyo', 'Mailchimp', 'ActiveCampaign', 'HubSpot', 'Constant Contact', 'Drip', 'ConvertKit', 'Marketo', 'Brevo', 'Omnisend'];

export default function EmailMarketing() {
  const h = usePageSection('email-marketing', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'Converts.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Email That';
  const heroDesc = h?.content ?? 'Email marketing delivers the highest ROI of any digital channel — $42 for every $1 spent. I build email systems that turn subscribers into loyal customers and revenue.';
  return (
    <>
      <section className="page-hero grid-bg overflow-hidden">
        <div className="glow-dot w-[500px] h-[300px] top-0 left-1/4 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(18,96,200,0.08) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-label"><Mail size={12} /> Email Marketing</div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6">
                {heroPlain}<br /><span className="gradient-text">{heroGrad}</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mb-8 leading-relaxed">
                {heroDesc}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link to="/contact" className="btn-primary">Email Strategy Session <ArrowRight size={14} /></Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
                {[
                  { v: '$42', l: 'Return Per Dollar' },
                  { v: '35%', l: 'Avg Open Rate' },
                  { v: '8.5%', l: 'Avg Click Rate' },
                  { v: '4x', l: 'Revenue Lift' },
                ].map((s) => (
                  <div key={s.l} className="stat-card">
                    <div className="text-2xl font-black gradient-text font-jakarta">{s.v}</div>
                    <div className="text-xs text-slate-400 mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '4/3' }}>
                <img
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Email marketing campaign on laptop"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(18,96,200,0.18) 0%, rgba(59,146,245,0.12) 100%)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">Email Marketing Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((svc) => (
              <div key={svc.title} className="service-card">
                <CheckCircle size={16} className="text-blue-500 mb-3" />
                <h3 className="text-sm font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12" style={{ background: 'rgba(18,96,200,0.03)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="section-label">Platform Expertise</div>
              <h2 className="text-3xl font-black font-jakarta mb-6">Every Major Email Platform</h2>
              <p className="text-slate-400 leading-relaxed mb-6">Whether you are using Klaviyo for e-commerce, HubSpot for B2B, or ActiveCampaign for complex automations, I have deep hands-on expertise across every major email platform to maximize your results.</p>
              <div className="flex flex-wrap gap-2">
                {platforms.map((p) => (
                  <span key={p} className="px-3 py-1.5 rounded-lg text-sm" style={{ background: 'rgba(18,96,200,0.06)', border: '1px solid rgba(18,96,200,0.12)', color: 'var(--text-muted)' }}>{p}</span>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-jakarta text-white">Email Automation Flows</h3>
              {[
                { name: 'Welcome Series', desc: 'Convert new subscribers into first-time buyers' },
                { name: 'Abandoned Cart Recovery', desc: 'Recover lost revenue automatically' },
                { name: 'Post-Purchase Follow-Up', desc: 'Build loyalty and drive repeat purchases' },
                { name: 'Win-Back Campaigns', desc: 'Re-engage dormant subscribers' },
                { name: 'Lead Nurture Sequences', desc: 'Move prospects through your sales funnel' },
              ].map((flow) => (
                <div key={flow.name} className="flex gap-3 p-4 rounded-xl" style={{ background: 'white', border: '1px solid #E4EAF2' }}>
                  <Zap size={16} className="text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white">{flow.name}</div>
                    <div className="text-xs text-slate-400">{flow.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="rounded-3xl p-12" style={{ background: 'linear-gradient(140deg,rgba(18,96,200,0.08),rgba(59,146,245,0.05))', border: '1px solid rgba(18,96,200,0.2)' }}>
            <h2 className="text-3xl font-black font-jakarta mb-4">Build Your <span className="gradient-text">Email Revenue Engine</span></h2>
            <p className="text-slate-400 mb-8">Free email marketing audit — discover untapped revenue in your subscriber list.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">Free Email Audit <ArrowRight size={14} /></Link>
              <a href="tel:+17253016081" className="btn-secondary"><Phone size={14} /> 725-301-6081</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
