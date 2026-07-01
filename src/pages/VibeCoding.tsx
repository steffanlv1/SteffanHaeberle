import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Code2, Zap, CheckCircle, Phone, Lightbulb, Bolt } from 'lucide-react';
import { usePageSection } from '../lib/usePageSection';

const vibeCodingServices = [
  { title: 'AI-Assisted Web Development', desc: 'Build custom web applications 3-5x faster using Claude, ChatGPT, and specialized coding AI that handles boilerplate, testing, and optimization.' },
  { title: 'Prompt Engineering', desc: 'Master the art of communicating with AI models. We craft precise prompts that generate production-ready code, architectures, and solutions.' },
  { title: 'Rapid MVP Development', desc: 'Go from idea to working prototype in days, not months. Vibe Coding lets you validate concepts quickly and scale winners.' },
  { title: 'No-Code/Low-Code with AI', desc: 'Combine Zapier, Make.com, Airtable, and AI to build complex automations without traditional coding bottlenecks.' },
  { title: 'Custom Integrations', desc: 'Use AI to rapidly build APIs, webhooks, and integrations connecting your business tools and data sources seamlessly.' },
  { title: 'AI Code Review & Optimization', desc: 'AI audits your codebase for performance, security, and maintainability — then auto-generates improvements and refactorings.' },
];

const vibeCodingBenefits = [
  { title: 'Speed', desc: '5x faster development cycles' },
  { title: 'Cost', desc: 'Build for a fraction of traditional dev costs' },
  { title: 'Flexibility', desc: 'Iterate and pivot quickly without rewriting' },
  { title: 'Quality', desc: 'AI catches bugs before they reach production' },
];

export default function VibeCoding() {
  const h = usePageSection('vibe-coding', 'hero');
  const heroGrad = (h?.extra as any)?.title_gradient ?? 'Development Evolved';
  const heroPlain = h?.title ? h.title.replace(heroGrad, '').trim() : 'Vibe Coding:';
  const heroDesc = h?.content ?? 'Stop coding alone. Vibe Coding pairs you with AI to build production-ready applications in a fraction of the traditional time. The future of web development is collaborative.';
  return (
    <>
      {/* Breadcrumb */}
      <section className="py-4 border-b border-slate-800" style={{ background: '#050810' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-sm text-slate-500">
            <Link to="/ai" className="hover:text-blue-500 transition-colors">AI & Machine Learning</Link>
            <span>/</span>
            <span className="text-slate-400">Vibe Coding</span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="page-hero grid-bg overflow-hidden">
        <div className="glow-dot w-[500px] h-[300px] top-0 left-1/4 -translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-label">
                <Sparkles size={12} /> AI-Assisted Development
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black font-jakarta mb-6">
                {heroPlain}<br /><span className="gradient-text">{heroGrad}</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mb-8 leading-relaxed">
                {heroDesc}
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link to="/contact" className="btn-primary">Start a Vibe Project <ArrowRight size={14} /></Link>
                <Link to="/ai" className="btn-secondary">Back to AI Services</Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
                {[
                  { v: '5x', l: 'Faster Development' },
                  { v: '65%', l: 'Cost Reduction' },
                  { v: '95%', l: 'Code Quality Score' },
                  { v: '3d', l: 'Average MVP Timeline' },
                ].map((s) => (
                  <div key={s.l} className="stat-card">
                    <div className="text-2xl font-black gradient-text font-jakarta">{s.v}</div>
                    <div className="text-xs text-slate-500 mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block relative pb-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '4/3' }}>
                <img
                  src="https://images.pexels.com/photos/5483077/pexels-photo-5483077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Developer working with AI coding assistant"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.2) 0%, rgba(59,146,245,0.12) 100%)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is Vibe Coding */}
      <section className="py-12" style={{ background: 'rgba(18,96,200,0.02)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="section-label">The Philosophy</div>
              <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-6">What is Vibe Coding?</h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p><strong className="text-slate-900">"Vibe Coding"</strong> is the emerging discipline of using artificial intelligence as a collaborative development partner. Instead of AI replacing developers, Vibe Coding amplifies human capability.</p>
                <p>You define the vision, requirements, and business logic. AI handles repetitive implementation, optimization, testing, and refinement. The result: faster delivery, higher quality, and lower costs.</p>
                <p>It's not about writing less code — it's about focusing your creativity on the problems that matter while AI handles the execution details.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-6 rounded-2xl" style={{ background: 'white', border: '1px solid rgba(18,96,200,0.15)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <Code2 size={18} className="text-blue-500" />
                  <h3 className="font-bold text-slate-900">AI Models We Use</h3>
                </div>
                <p className="text-sm text-slate-600">Claude 3.5, GPT-4o, specialized coding models, and fine-tuned AI agents trained on your codebase.</p>
              </div>
              <div className="p-6 rounded-2xl" style={{ background: 'white', border: '1px solid rgba(168,85,247,0.15)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <Bolt size={18} className="text-purple-400" />
                  <h3 className="font-bold text-slate-900">Your Role</h3>
                </div>
                <p className="text-sm text-slate-600">Strategy, architecture decisions, business logic, UX design, and quality gatekeeping. You stay in control.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Vibe Coding Services</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">What We Build</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {vibeCodingServices.map((svc) => (
              <div key={svc.title} className="service-card">
                <Sparkles size={18} className="text-purple-400 mb-3" />
                <h3 className="text-sm font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12" style={{ background: 'rgba(168,85,247,0.02)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Why Choose Vibe Coding</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">The Vibe Coding Advantage</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {vibeCodingBenefits.map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full"
                  style={{ background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)' }}>
                  <Zap size={20} className="text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-sm text-slate-400">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <div className="section-label mx-auto">Our Process</div>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">How Vibe Coding Works</h2>
          </div>
          <div className="space-y-6">
            {[
              { num: '1', title: 'Discovery & Architecture', desc: 'We work with you to define requirements, user flows, and technical architecture. AI assists in exploring design options and technical feasibility.' },
              { num: '2', title: 'Intelligent Development', desc: 'AI writes the majority of code following your specifications. We use advanced prompts, iterative refinement, and pair programming techniques.' },
              { num: '3', title: 'Review & Optimization', desc: 'Every component is reviewed for quality, performance, and security. AI identifies optimization opportunities; humans make final calls.' },
              { num: '4', title: 'Testing & Deployment', desc: 'AI generates test suites, documentation, and deployment scripts. We handle final QA and launch your application.' },
            ].map((step) => (
              <div key={step.num} className="flex gap-2 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-black"
                  style={{ background: 'linear-gradient(135deg, #1260C8, #3B92F5)', color: 'white' }}>
                  {step.num}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-12" style={{ background: 'rgba(18,96,200,0.02)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta">Perfect For</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-2">
            {[
              { icon: Lightbulb, title: 'MVP Validation', desc: 'Test your business idea quickly without massive upfront investment.' },
              { icon: Bolt, title: 'Rapid Scaling', desc: 'Build features and scale your application faster than traditional teams.' },
              { icon: Code2, title: 'Internal Tools', desc: 'Create custom business applications for your operations and team.' },
              { icon: CheckCircle, title: 'Legacy Modernization', desc: 'Rebuild outdated systems with modern architecture and zero disruption.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 p-6 rounded-2xl" style={{ background: 'white', border: '1px solid #E4EAF2' }}>
                <div className="flex-shrink-0">
                  <item.icon size={24} className="text-blue-500" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.desc}</p>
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
            style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.08), rgba(18,96,200,0.05))', border: '1px solid rgba(18,96,200,0.2)' }}>
            <h2 className="text-3xl sm:text-4xl font-black font-jakarta mb-4">Ready to Build With <span className="gradient-text">Vibe</span>?</h2>
            <p className="text-slate-600 mb-8">Let's discuss your project and see how Vibe Coding can help you ship faster.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">Start Your Vibe Project <ArrowRight size={14} /></Link>
              <a href="tel:+17253016081" className="btn-secondary"><Phone size={14} /> 725-301-6081</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
