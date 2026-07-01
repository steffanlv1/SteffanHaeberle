import { Link } from 'react-router-dom';
import { ArrowRight, Share2, Zap, Target, CheckCircle, Phone, Users, TrendingUp, Camera, Heart } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const socialServices = [
  { title: 'Social Media Strategy', desc: 'Content pillars, audience research, platform selection, and posting calendars that align with your business goals.' },
  { title: 'Content Creation & Design', desc: 'Original graphics, videos, captions, and stories optimized for each platform. Professional production quality.' },
  { title: 'Community Management', desc: '24/7 community engagement, comment moderation, message responses, and relationship building with your audience.' },
  { title: 'Paid Social Advertising', desc: 'Meta, TikTok, LinkedIn, and YouTube advertising campaigns optimized for reach, engagement, and conversions.' },
  { title: 'Influencer Partnerships', desc: 'Identify and partner with Las Vegas influencers and micro-influencers aligned with your brand.' },
  { title: 'Social Listening & Analytics', desc: 'Monitor brand mentions, track sentiment, analyze competitor activity, and measure campaign performance.' },
  { title: 'Video Production', desc: 'TikTok, Reels, Shorts, and long-form YouTube videos designed to go viral and drive engagement.' },
  { title: 'Crisis Management', desc: 'Rapid response protocols, strategic messaging, and reputation management for social media issues.' },
];

const platforms = [
  { name: 'Facebook', audience: 'Broad demographic reach, 45%+ age 35+', gradient: 'linear-gradient(135deg,#1877f2,#1665d8)', icon: Users },
  { name: 'Instagram', audience: 'Visual storytelling, 18-44 demographic', gradient: 'linear-gradient(135deg,#f58529,#dd2a7b,#8134af)', icon: Camera },
  { name: 'TikTok', audience: 'Gen Z & younger millennials, viral potential', gradient: 'linear-gradient(135deg,#010101,#69c9d0)', icon: TrendingUp },
  { name: 'LinkedIn', audience: 'B2B professionals, thought leadership', gradient: 'linear-gradient(135deg,#0a66c2,#004182)', icon: CheckCircle },
  { name: 'X / Twitter', audience: 'News, real-time conversations, trending topics', gradient: 'linear-gradient(135deg,#1c1c1c,#404040)', icon: Share2 },
  { name: 'YouTube', audience: 'Long-form video, 18-65+ broad appeal', gradient: 'linear-gradient(135deg,#ff0000,#cc0000)', icon: Heart },
];

export default function SocialMedia() {
  const h = usePageSection('social-media', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'Grows Your Business.';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Social Media That';
  const heroDesc = h?.content ?? 'Dominate social media across all platforms. We build engaged communities, create viral content, and turn followers into paying customers in Las Vegas.';
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: 540 }}>
        <img
          src="https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=1920&h=900&dpr=1"
          alt="Social media marketing"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(5,8,16,0.92) 0%, rgba(5,8,16,0.75) 50%, rgba(5,8,16,0.6) 100%)' }} />
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 50% at 20% 50%, rgba(249,115,22,0.12) 0%, transparent 70%)' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6"
              style={{ background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)', color: '#fb923c' }}>
              <Share2 size={12} /> Social Media Marketing
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6" style={{ color: 'white' }}>
              {heroPlain}<br />
              <span style={{ background: 'linear-gradient(120deg,#fb923c,#f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{heroGrad}</span>
            </h1>
            <p className="text-xl max-w-2xl mb-8 leading-relaxed" style={{ color: 'rgba(255,255,255,0.85)' }}>
              {heroDesc}
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="/contact" className="btn-primary">Start Social Strategy <ArrowRight size={14} /></Link>
              <Link to="/digital-marketing" className="btn-secondary">Marketing Strategy</Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl">
              {[
                { v: '500K+', l: 'Followers Grown' },
                { v: '12M+', l: 'Total Engagements' },
                { v: '340%', l: 'Engagement Growth' },
                { v: '2.4M', l: 'Impressions/Month' },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl p-4 text-center"
                  style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(249,115,22,0.2)', backdropFilter: 'blur(8px)' }}>
                  <div className="text-2xl font-black font-jakarta" style={{ background: 'linear-gradient(120deg,#fb923c,#f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.v}</div>
                  <div className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Platforms — brand colored cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto" style={{ color: '#f97316', borderColor: 'rgba(249,115,22,0.25)', background: 'rgba(249,115,22,0.06)' }}>Multi-Platform Strategy</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">We Master Every Platform</h2>
            <p className="text-slate-400 max-w-xl mx-auto">Each platform has unique algorithms, audiences, and content styles. We optimize for each one.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {platforms.map((platform) => (
              <div key={platform.name} className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="h-2" style={{ background: platform.gradient }} />
                <div className="p-6" style={{ background: 'white' }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: platform.gradient }}>
                      <platform.icon size={18} style={{ color: 'white' }} />
                    </div>
                    <h3 className="text-base font-bold" style={{ color: 'var(--text-h)' }}>{platform.name}</h3>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{platform.audience}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12" style={{ background: 'rgba(249,115,22,0.02)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto" style={{ color: '#f97316', borderColor: 'rgba(249,115,22,0.25)', background: 'rgba(249,115,22,0.06)' }}>Complete Social</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">Social Media Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {socialServices.map((svc) => (
              <div key={svc.title} className="service-card" style={{ borderColor: 'rgba(249,115,22,0.12)' }}>
                <CheckCircle size={18} className="mb-3" style={{ color: '#fb923c' }} />
                <h3 className="text-sm font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategy + LV reasons */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="section-label" style={{ color: '#f97316', borderColor: 'rgba(249,115,22,0.25)', background: 'rgba(249,115,22,0.06)' }}>Strategic Approach</div>
              <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-6">Social Media That Works</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>Posting random content doesn't build followings or drive business results. We develop comprehensive social strategies aligned with your goals.</p>
                <p>We analyze your audience, competitive landscape, and platform dynamics. Then we create content pillars, posting calendars, and engagement strategies designed to build community and drive conversions.</p>
                <p>From hashtag research to influencer partnerships to paid amplification — we handle every aspect of social media marketing.</p>
              </div>
              <div className="mt-8 space-y-2.5">
                {[
                  'Audience research and personas',
                  'Content calendar and strategy',
                  'Daily community management',
                  'Performance tracking and analytics',
                  'Influencer partnerships',
                  'Paid social campaigns',
                  'Crisis response protocols',
                ].map((point, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: 'rgba(249,115,22,0.04)', border: '1px solid rgba(249,115,22,0.1)' }}>
                    <CheckCircle size={15} style={{ color: '#fb923c', flexShrink: 0 }} />
                    <span className="text-sm text-slate-300">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-jakarta text-white mb-6">Why Las Vegas Social Works</h3>
              {[
                { title: 'Event Marketing', desc: 'Leverage Las Vegas events, conventions, and entertainment happenings for real-time social engagement.' },
                { title: 'Tourist Audience', desc: 'Reach 42M annual visitors planning trips and looking for recommendations on social platforms.' },
                { title: 'Local Community', desc: 'Build relationships with 2.2M Las Vegas residents who engage with local brands on social media.' },
                { title: 'Influencer Scene', desc: 'Las Vegas has vibrant influencer community across entertainment, lifestyle, and hospitality.' },
              ].map((item, i) => (
                <div key={item.title} className="p-5 rounded-xl flex gap-4"
                  style={{ background: 'white', border: '1px solid rgba(249,115,22,0.15)' }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-sm font-black"
                    style={{ background: 'linear-gradient(135deg,#fb923c,#f472b6)', color: 'white' }}>{i + 1}</div>
                  <div>
                    <h4 className="font-semibold text-sm mb-1" style={{ color: 'var(--text-h)' }}>{item.title}</h4>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-12" style={{ background: 'rgba(249,115,22,0.02)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto" style={{ color: '#f97316', borderColor: 'rgba(249,115,22,0.25)', background: 'rgba(249,115,22,0.06)' }}>Results Measurement</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">We Track What Matters</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { metric: 'Follower Growth', desc: 'Track monthly growth rate and audience quality.' },
              { metric: 'Engagement Rate', desc: 'Likes, comments, shares as percentage of followers.' },
              { metric: 'Reach & Impressions', desc: 'How many people see your content and how often.' },
              { metric: 'Click-Through Rate', desc: 'Traffic driven to your website from social profiles.' },
              { metric: 'Conversion Rate', desc: 'Social traffic that converts to leads or customers.' },
              { metric: 'Sentiment & Mentions', desc: 'Brand perception, positive vs negative mentions.' },
              { metric: 'Competitor Comparison', desc: 'How you perform against competitors on social.' },
              { metric: 'Content Performance', desc: 'Which content types, topics, and times perform best.' },
            ].map((item) => (
              <div key={item.metric} className="flex items-start gap-4 p-4 rounded-xl"
                style={{ background: 'rgba(249,115,22,0.04)', border: '1px solid rgba(249,115,22,0.1)' }}>
                <TrendingUp size={18} style={{ color: '#fb923c', marginTop: 2, flexShrink: 0 }} />
                <div>
                  <h4 className="font-semibold text-white text-sm mb-1">{item.metric}</h4>
                  <p className="text-xs text-slate-400">{item.desc}</p>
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
            style={{ background: 'linear-gradient(135deg, rgba(249,115,22,0.08), rgba(244,114,182,0.06))', border: '1px solid rgba(249,115,22,0.2)' }}>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Grow Your Social <span style={{ background: 'linear-gradient(120deg,#fb923c,#f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Presence</span></h2>
            <p className="text-slate-400 mb-8">Schedule a free social media strategy session. We'll audit your current presence and show you the opportunities.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">Free Social Audit <ArrowRight size={14} /></Link>
              <a href="tel:+17253016081" className="btn-secondary"><Phone size={14} /> 725-301-6081</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
