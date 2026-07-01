import { useEffect, useState } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, Star, Briefcase, LogOut, MessageSquare, Menu, Plus, Edit2, Trash2, Eye, EyeOff, ChevronRight, Layout } from 'lucide-react';
import { supabase, type BlogPost, type Testimonial, type PortfolioItem, type ContactMessage, type PageSection } from '../lib/supabase';

function Sidebar({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const navigate = useNavigate();
  const location = useLocation();
  const links = [
    { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/admin/blog', icon: FileText, label: 'Blog Posts' },
    { href: '/admin/testimonials', icon: Star, label: 'Testimonials' },
    { href: '/admin/portfolio', icon: Briefcase, label: 'Portfolio' },
    { href: '/admin/pages', icon: Layout, label: 'Page Content' },
    { href: '/admin/messages', icon: MessageSquare, label: 'Messages' },
  ];
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin');
  };
  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed left-0 top-0 h-full z-50 flex flex-col transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        style={{ width: 220, background: '#0d1117', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/[0.06]">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm text-[#050810]"
            style={{ background: 'linear-gradient(135deg,#F59E0B,#FBBF24)' }}>SH</div>
          <div className="text-sm font-bold text-white">Admin Panel</div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {links.map(({ href, icon: Icon, label }) => (
            <Link key={href} to={href} onClick={() => setOpen(false)}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 ${
                location.pathname === href ? 'text-amber-400 bg-amber-500/10' : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
              }`}>
              <Icon size={16} /> {label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-white/[0.06]">
          <Link to="/" target="_blank" className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-500 hover:text-slate-300 transition-colors mb-1">
            <Eye size={14} /> View Site
          </Link>
          <button onClick={handleLogout} className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-red-400 hover:text-red-300 hover:bg-red-500/[0.06] transition-all w-full">
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}

function DashboardHome() {
  const [counts, setCounts] = useState({ posts: 0, testimonials: 0, portfolio: 0, messages: 0 });
  useEffect(() => {
    Promise.all([
      supabase.from('blog_posts').select('id', { count: 'exact', head: true }),
      supabase.from('testimonials').select('id', { count: 'exact', head: true }),
      supabase.from('portfolio_items').select('id', { count: 'exact', head: true }),
      supabase.from('contact_messages').select('id', { count: 'exact', head: true }).eq('read', false),
    ]).then(([posts, tests, portfolio, msgs]) => {
      setCounts({ posts: posts.count ?? 0, testimonials: tests.count ?? 0, portfolio: portfolio.count ?? 0, messages: msgs.count ?? 0 });
    });
  }, []);
  return (
    <div>
      <h1 className="text-2xl font-black font-jakarta text-white mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Blog Posts', value: counts.posts, href: '/admin/blog', color: '#F59E0B' },
          { label: 'Testimonials', value: counts.testimonials, href: '/admin/testimonials', color: '#f59e0b' },
          { label: 'Portfolio Items', value: counts.portfolio, href: '/admin/portfolio', color: '#10b981' },
          { label: 'Unread Messages', value: counts.messages, href: '/admin/messages', color: '#f43f5e' },
        ].map((item) => (
          <Link key={item.label} to={item.href} className="p-5 rounded-2xl flex flex-col gap-2 transition-all hover:scale-[1.01]"
            style={{ background: 'rgba(13,17,23,0.8)', border: `1px solid ${item.color}22` }}>
            <div className="text-3xl font-black font-jakarta" style={{ color: item.color }}>{item.value}</div>
            <div className="text-xs text-slate-500">{item.label}</div>
          </Link>
        ))}
      </div>
      <div className="p-6 rounded-2xl" style={{ background: 'rgba(13,17,23,0.8)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <h2 className="text-base font-bold text-white mb-4">Quick Links</h2>
        <div className="grid sm:grid-cols-2 gap-2">
          {[
            { label: 'Write New Blog Post', href: '/admin/blog' },
            { label: 'Add Testimonial', href: '/admin/testimonials' },
            { label: 'Add Portfolio Item', href: '/admin/portfolio' },
            { label: 'Edit Page Content', href: '/admin/pages' },
            { label: 'View Messages', href: '/admin/messages' },
          ].map((link) => (
            <Link key={link.label} to={link.href} className="flex items-center gap-2 p-3 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-white/[0.04] transition-all">
              <ChevronRight size={14} className="text-amber-400" /> {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function BlogAdmin() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [form, setForm] = useState({ title: '', slug: '', excerpt: '', content: '', category: 'SEO', image_url: '', published: false, featured: false });
  const [saving, setSaving] = useState(false);

  const load = () => supabase.from('blog_posts').select('*').order('created_at', { ascending: false }).then(({ data }) => { if (data) setPosts(data); });
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm({ title: '', slug: '', excerpt: '', content: '', category: 'SEO', image_url: '', published: false, featured: false }); setShowForm(true); };
  const openEdit = (p: BlogPost) => { setEditing(p); setForm({ title: p.title, slug: p.slug, excerpt: p.excerpt ?? '', content: p.content ?? '', category: p.category, image_url: p.image_url ?? '', published: p.published, featured: p.featured }); setShowForm(true); };

  const handleSave = async () => {
    setSaving(true);
    if (editing) {
      await supabase.from('blog_posts').update({ ...form, updated_at: new Date().toISOString() }).eq('id', editing.id);
    } else {
      await supabase.from('blog_posts').insert([{ ...form, author: 'Steffan Haeberle' }]);
    }
    setSaving(false); setShowForm(false); load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this post?')) return;
    await supabase.from('blog_posts').delete().eq('id', id);
    load();
  };

  const togglePublished = async (post: BlogPost) => {
    await supabase.from('blog_posts').update({ published: !post.published }).eq('id', post.id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black font-jakarta text-white">Blog Posts</h1>
        <button onClick={openNew} className="btn-primary text-sm px-4 py-2"><Plus size={14} /> New Post</button>
      </div>
      {showForm && (
        <div className="rounded-2xl p-6 mb-6" style={{ background: 'rgba(13,17,23,0.9)', border: '1px solid rgba(245,158,11,0.2)' }}>
          <h2 className="text-base font-bold text-white mb-4">{editing ? 'Edit Post' : 'New Blog Post'}</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            {([['title','Title *','text'],['slug','Slug *','text'],['excerpt','Excerpt','text'],['image_url','Image URL','url']] as const).map(([k, l, t]) => (
              <div key={k}>
                <label className="block text-xs text-slate-400 mb-1">{l}</label>
                <input type={t} value={(form as any)[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl text-sm text-white outline-none"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }} />
              </div>
            ))}
          </div>
          <div className="mb-4">
            <label className="block text-xs text-slate-400 mb-1">Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="px-3 py-2.5 rounded-xl text-sm text-white outline-none"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}>
              {['SEO','Local SEO','GEO','PPC','Content Marketing','Social Media','Analytics','AI Marketing'].map((c) => <option key={c} value={c} className="bg-[#0d1117]">{c}</option>)}
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-xs text-slate-400 mb-1">Content (HTML)</label>
            <textarea rows={8} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl text-sm text-white outline-none resize-y font-mono"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }} />
          </div>
          <div className="flex gap-4 mb-4">
            <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer">
              <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="accent-amber-400" />
              Published
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="accent-amber-400" />
              Featured
            </label>
          </div>
          <div className="flex gap-3">
            <button onClick={handleSave} disabled={saving} className="btn-primary text-sm px-4 py-2 disabled:opacity-50">{saving ? 'Saving...' : 'Save Post'}</button>
            <button onClick={() => setShowForm(false)} className="btn-secondary text-sm px-4 py-2">Cancel</button>
          </div>
        </div>
      )}
      <div className="space-y-2">
        {posts.map((post) => (
          <div key={post.id} className="flex items-center gap-3 p-4 rounded-xl" style={{ background: 'rgba(13,17,23,0.6)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white truncate">{post.title}</div>
              <div className="text-xs text-slate-500">{post.category} · {new Date(post.created_at).toLocaleDateString()}</div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-lg ${post.published ? 'text-emerald-400 bg-emerald-400/10' : 'text-slate-500 bg-white/[0.04]'}`}>{post.published ? 'Published' : 'Draft'}</span>
            <div className="flex items-center gap-1">
              <button onClick={() => togglePublished(post)} className="p-1.5 rounded-lg text-slate-500 hover:text-amber-400 hover:bg-amber-400/10 transition-all"><EyeOff size={14} /></button>
              <button onClick={() => openEdit(post)} className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/[0.06] transition-all"><Edit2 size={14} /></button>
              <button onClick={() => handleDelete(post.id)} className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-all"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TestimonialsAdmin() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [form, setForm] = useState({ name: '', company: '', role: '', content: '', rating: 5, image_url: '', published: true });
  const [saving, setSaving] = useState(false);

  const load = () => supabase.from('testimonials').select('*').order('created_at', { ascending: false }).then(({ data }) => { if (data) setItems(data); });
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm({ name: '', company: '', role: '', content: '', rating: 5, image_url: '', published: true }); setShowForm(true); };
  const openEdit = (t: Testimonial) => { setEditing(t); setForm({ name: t.name, company: t.company ?? '', role: t.role ?? '', content: t.content, rating: t.rating, image_url: t.image_url ?? '', published: t.published }); setShowForm(true); };

  const handleSave = async () => {
    setSaving(true);
    if (editing) { await supabase.from('testimonials').update(form).eq('id', editing.id); }
    else { await supabase.from('testimonials').insert([form]); }
    setSaving(false); setShowForm(false); load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this testimonial?')) return;
    await supabase.from('testimonials').delete().eq('id', id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black font-jakarta text-white">Testimonials</h1>
        <button onClick={openNew} className="btn-primary text-sm px-4 py-2"><Plus size={14} /> New Testimonial</button>
      </div>
      {showForm && (
        <div className="rounded-2xl p-6 mb-6" style={{ background: 'rgba(13,17,23,0.9)', border: '1px solid rgba(245,158,11,0.2)' }}>
          <h2 className="text-base font-bold text-white mb-4">{editing ? 'Edit Testimonial' : 'New Testimonial'}</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            {([['name','Name *'],['company','Company'],['role','Role'],['image_url','Photo URL']] as const).map(([k,l]) => (
              <div key={k}>
                <label className="block text-xs text-slate-400 mb-1">{l}</label>
                <input value={(form as any)[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl text-sm text-white outline-none"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }} />
              </div>
            ))}
          </div>
          <div className="mb-4">
            <label className="block text-xs text-slate-400 mb-1">Review *</label>
            <textarea rows={4} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl text-sm text-white outline-none resize-none"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }} />
          </div>
          <div className="flex gap-4 mb-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Rating</label>
              <select value={form.rating} onChange={(e) => setForm({ ...form, rating: +e.target.value })}
                className="px-3 py-2 rounded-xl text-sm text-white outline-none"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}>
                {[5,4,3,2,1].map((r) => <option key={r} value={r} className="bg-[#0d1117]">{r} Stars</option>)}
              </select>
            </div>
            <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer mt-5">
              <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="accent-amber-400" /> Published
            </label>
          </div>
          <div className="flex gap-3">
            <button onClick={handleSave} disabled={saving} className="btn-primary text-sm px-4 py-2 disabled:opacity-50">{saving ? 'Saving...' : 'Save'}</button>
            <button onClick={() => setShowForm(false)} className="btn-secondary text-sm px-4 py-2">Cancel</button>
          </div>
        </div>
      )}
      <div className="space-y-2">
        {items.map((t) => (
          <div key={t.id} className="flex items-start gap-3 p-4 rounded-xl" style={{ background: 'rgba(13,17,23,0.6)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-sm font-semibold text-white">{t.name}</span>
                {t.company && <span className="text-xs text-slate-500">· {t.company}</span>}
              </div>
              <p className="text-xs text-slate-500 line-clamp-1">{t.content}</p>
            </div>
            <span className={`text-xs px-2 py-1 rounded-lg flex-shrink-0 ${t.published ? 'text-emerald-400 bg-emerald-400/10' : 'text-slate-500 bg-white/[0.04]'}`}>{t.published ? 'Visible' : 'Hidden'}</span>
            <div className="flex items-center gap-1 flex-shrink-0">
              <button onClick={() => openEdit(t)} className="p-1.5 rounded-lg text-slate-500 hover:text-white transition-all"><Edit2 size={14} /></button>
              <button onClick={() => handleDelete(t.id)} className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 transition-all"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PortfolioAdmin() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<PortfolioItem | null>(null);
  const [form, setForm] = useState({ title: '', description: '', category: 'SEO', client: '', results: '', image_url: '', url: '', published: true });
  const [saving, setSaving] = useState(false);

  const load = () => supabase.from('portfolio_items').select('*').order('created_at', { ascending: false }).then(({ data }) => { if (data) setItems(data); });
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm({ title: '', description: '', category: 'SEO', client: '', results: '', image_url: '', url: '', published: true }); setShowForm(true); };
  const openEdit = (i: PortfolioItem) => { setEditing(i); setForm({ title: i.title, description: i.description ?? '', category: i.category ?? 'SEO', client: i.client ?? '', results: i.results ?? '', image_url: i.image_url ?? '', url: i.url ?? '', published: i.published }); setShowForm(true); };

  const handleSave = async () => {
    setSaving(true);
    if (editing) { await supabase.from('portfolio_items').update(form).eq('id', editing.id); }
    else { await supabase.from('portfolio_items').insert([form]); }
    setSaving(false); setShowForm(false); load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this item?')) return;
    await supabase.from('portfolio_items').delete().eq('id', id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black font-jakarta text-white">Portfolio</h1>
        <button onClick={openNew} className="btn-primary text-sm px-4 py-2"><Plus size={14} /> New Item</button>
      </div>
      {showForm && (
        <div className="rounded-2xl p-6 mb-6" style={{ background: 'rgba(13,17,23,0.9)', border: '1px solid rgba(245,158,11,0.2)' }}>
          <h2 className="text-base font-bold text-white mb-4">{editing ? 'Edit Item' : 'New Portfolio Item'}</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            {([['title','Title *'],['client','Client'],['image_url','Image URL'],['url','Live URL']] as const).map(([k,l]) => (
              <div key={k}>
                <label className="block text-xs text-slate-400 mb-1">{l}</label>
                <input value={(form as any)[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl text-sm text-white outline-none"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }} />
              </div>
            ))}
          </div>
          <div className="mb-4">
            <label className="block text-xs text-slate-400 mb-1">Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="px-3 py-2.5 rounded-xl text-sm text-white outline-none"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}>
              {['SEO','Local SEO','Technical SEO','PPC','GEO / AI SEO','Content Marketing'].map((c) => <option key={c} value={c} className="bg-[#0d1117]">{c}</option>)}
            </select>
          </div>
          {[['description','Description'],['results','Results']] .map(([k,l]) => (
            <div key={k} className="mb-4">
              <label className="block text-xs text-slate-400 mb-1">{l}</label>
              <textarea rows={3} value={(form as any)[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl text-sm text-white outline-none resize-none"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }} />
            </div>
          ))}
          <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer mb-4">
            <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="accent-amber-400" /> Published
          </label>
          <div className="flex gap-3">
            <button onClick={handleSave} disabled={saving} className="btn-primary text-sm px-4 py-2 disabled:opacity-50">{saving ? 'Saving...' : 'Save'}</button>
            <button onClick={() => setShowForm(false)} className="btn-secondary text-sm px-4 py-2">Cancel</button>
          </div>
        </div>
      )}
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-3 p-4 rounded-xl" style={{ background: 'rgba(13,17,23,0.6)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white truncate">{item.title}</div>
              <div className="text-xs text-slate-500">{item.category} {item.client ? `· ${item.client}` : ''}</div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => openEdit(item)} className="p-1.5 rounded-lg text-slate-500 hover:text-white transition-all"><Edit2 size={14} /></button>
              <button onClick={() => handleDelete(item.id)} className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 transition-all"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MessagesAdmin() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const load = () => supabase.from('contact_messages').select('*').order('created_at', { ascending: false }).then(({ data }) => { if (data) setMessages(data); });
  useEffect(() => { load(); }, []);

  const markRead = async (msg: ContactMessage) => {
    await supabase.from('contact_messages').update({ read: true }).eq('id', msg.id);
    setSelected({ ...msg, read: true });
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    await supabase.from('contact_messages').delete().eq('id', id);
    setSelected(null); load();
  };

  return (
    <div>
      <h1 className="text-2xl font-black font-jakarta text-white mb-6">Contact Messages</h1>
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="space-y-2">
          {messages.length === 0 ? <p className="text-slate-500 text-sm">No messages yet.</p> : messages.map((msg) => (
            <button key={msg.id} onClick={() => { setSelected(msg); if (!msg.read) markRead(msg); }}
              className={`w-full text-left p-4 rounded-xl transition-all ${selected?.id === msg.id ? 'border-cyan-400/40' : 'border-white/[0.06]'}`}
              style={{ background: 'rgba(13,17,23,0.6)', border: `1px solid ${selected?.id === msg.id ? 'rgba(245,158,11,0.4)' : 'rgba(255,255,255,0.06)'}` }}>
              <div className="flex items-center gap-2 mb-1">
                {!msg.read && <div className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />}
                <span className="text-sm font-semibold text-white truncate">{msg.name}</span>
              </div>
              <div className="text-xs text-slate-500 truncate">{msg.subject || msg.message.slice(0,60)}...</div>
              <div className="text-xs text-slate-600 mt-1">{new Date(msg.created_at).toLocaleDateString()}</div>
            </button>
          ))}
        </div>
        {selected && (
          <div className="p-5 rounded-2xl" style={{ background: 'rgba(13,17,23,0.8)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-white">{selected.name}</h3>
                <a href={`mailto:${selected.email}`} className="text-xs text-amber-400 hover:underline">{selected.email}</a>
                {selected.phone && <div className="text-xs text-slate-500 mt-0.5">{selected.phone}</div>}
                {selected.company && <div className="text-xs text-slate-500">{selected.company}</div>}
              </div>
              <button onClick={() => handleDelete(selected.id)} className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 transition-all"><Trash2 size={14} /></button>
            </div>
            {selected.service && <div className="text-xs text-amber-400 mb-3">Service: {selected.service}</div>}
            <p className="text-sm text-slate-400 leading-relaxed whitespace-pre-wrap">{selected.message}</p>
            <div className="mt-4 pt-4 border-t border-white/[0.06] flex gap-3">
              <a href={`mailto:${selected.email}`} className="btn-primary text-xs px-3 py-2">Reply via Email</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function PageContentAdmin() {
  const PAGE_LIST = [
    { key: 'home', label: 'Home' },
    { key: 'about', label: 'About' },
    { key: 'contact', label: 'Contact' },
    { key: 'seo', label: 'SEO' },
    { key: 'local-seo', label: 'Local SEO' },
    { key: 'geo', label: 'GEO / AI Search' },
    { key: 'ppc', label: 'PPC' },
    { key: 'ai', label: 'AI Marketing' },
    { key: 'analytics', label: 'Analytics' },
    { key: 'coding', label: 'Web Dev / Coding' },
    { key: 'social-media', label: 'Social Media' },
    { key: 'email-marketing', label: 'Email Marketing' },
    { key: 'digital-marketing', label: 'Digital Marketing' },
    { key: 'content-marketing', label: 'Content Marketing' },
    { key: 'mobile-marketing', label: 'Mobile Marketing' },
    { key: 'affiliate-marketing', label: 'Affiliate Marketing' },
    { key: 'google-suite', label: 'Google Suite' },
    { key: 'vibe-coding', label: 'Vibe Coding' },
  ];

  const emptyForm = { page: 'home', section: '', title: '', content: '', extra: '' };
  const [activePage, setActivePage] = useState('home');
  const [sections, setSections] = useState<PageSection[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<PageSection | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [extraError, setExtraError] = useState('');

  const load = () =>
    supabase.from('page_sections').select('*').eq('page', activePage).order('section')
      .then(({ data }) => { if (data) setSections(data); });

  useEffect(() => { load(); }, [activePage]);

  const openNew = () => {
    setEditing(null);
    setForm({ ...emptyForm, page: activePage });
    setExtraError('');
    setShowForm(true);
  };

  const openEdit = (s: PageSection) => {
    setEditing(s);
    setForm({ page: s.page, section: s.section, title: s.title ?? '', content: s.content ?? '', extra: s.extra ? JSON.stringify(s.extra, null, 2) : '' });
    setExtraError('');
    setShowForm(true);
  };

  const handleSave = async () => {
    let extraParsed: Record<string, unknown> | null = null;
    if (form.extra.trim()) {
      try { extraParsed = JSON.parse(form.extra); } catch { setExtraError('Extra must be valid JSON.'); return; }
    }
    setSaving(true);
    const payload = { page: form.page, section: form.section.trim(), title: form.title || null, content: form.content || null, extra: extraParsed, updated_at: new Date().toISOString() };
    if (editing) {
      await supabase.from('page_sections').update(payload).eq('id', editing.id);
    } else {
      await supabase.from('page_sections').insert([payload]);
    }
    setSaving(false); setShowForm(false); load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this section?')) return;
    await supabase.from('page_sections').delete().eq('id', id);
    if (editing?.id === id) setShowForm(false);
    load();
  };

  const inputCls = 'w-full px-3 py-2.5 rounded-xl text-sm text-white outline-none';
  const inputStyle = { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black font-jakarta text-white">Page Content</h1>
        <button onClick={openNew} className="btn-primary text-sm px-4 py-2"><Plus size={14} /> New Section</button>
      </div>

      {/* Page picker */}
      <div className="flex flex-wrap gap-2 mb-6">
        {PAGE_LIST.map(({ key, label }) => (
          <button key={key} onClick={() => { setActivePage(key); setShowForm(false); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${activePage === key ? 'text-amber-400 bg-amber-500/10 border border-amber-500/20' : 'text-slate-400 hover:text-white border border-white/[0.06] hover:border-white/[0.12]'}`}>
            {label}
          </button>
        ))}
      </div>

      {/* Edit form */}
      {showForm && (
        <div className="rounded-2xl p-6 mb-6" style={{ background: 'rgba(13,17,23,0.9)', border: '1px solid rgba(245,158,11,0.2)' }}>
          <h2 className="text-base font-bold text-white mb-4">{editing ? 'Edit Section' : 'New Section'}</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Page</label>
              <select value={form.page} onChange={(e) => setForm({ ...form, page: e.target.value })}
                className={inputCls} style={inputStyle}>
                {PAGE_LIST.map(({ key, label }) => <option key={key} value={key} className="bg-[#0d1117]">{label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Section Key *</label>
              <input value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value })}
                placeholder="e.g. hero, bio, cta" className={inputCls} style={inputStyle} />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-xs text-slate-400 mb-1">Title / Headline</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
              className={inputCls} style={inputStyle} />
          </div>
          <div className="mb-4">
            <label className="block text-xs text-slate-400 mb-1">Content (plain text or HTML)</label>
            <textarea rows={5} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })}
              className={`${inputCls} resize-y`} style={inputStyle} />
          </div>
          <div className="mb-4">
            <label className="block text-xs text-slate-400 mb-1">Extra (JSON — for sub-headlines, CTAs, badges, etc.)</label>
            <textarea rows={4} value={form.extra} onChange={(e) => { setForm({ ...form, extra: e.target.value }); setExtraError(''); }}
              className={`${inputCls} resize-y font-mono text-xs`} style={inputStyle}
              placeholder={'{\n  "badge": "Las Vegas · Henderson",\n  "cta": "Get Free Audit"\n}'} />
            {extraError && <p className="text-xs text-red-400 mt-1">{extraError}</p>}
          </div>
          <div className="flex gap-3">
            <button onClick={handleSave} disabled={saving || !form.section.trim()} className="btn-primary text-sm px-4 py-2 disabled:opacity-50">{saving ? 'Saving...' : 'Save Section'}</button>
            <button onClick={() => setShowForm(false)} className="btn-secondary text-sm px-4 py-2">Cancel</button>
          </div>
        </div>
      )}

      {/* Sections list */}
      {sections.length === 0 ? (
        <div className="text-center py-12 rounded-2xl text-slate-500 text-sm" style={{ border: '1px dashed rgba(255,255,255,0.08)' }}>
          No sections for this page yet. Click "New Section" to add one.
        </div>
      ) : (
        <div className="space-y-2">
          {sections.map((s) => (
            <div key={s.id} className="rounded-xl overflow-hidden" style={{ background: 'rgba(13,17,23,0.6)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-start gap-3 p-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400">{s.section}</span>
                    {s.title && <span className="text-sm font-semibold text-white truncate">{s.title}</span>}
                  </div>
                  {s.content && <p className="text-xs text-slate-500 line-clamp-2">{s.content.replace(/<[^>]+>/g, '')}</p>}
                  {s.extra && <p className="text-xs text-slate-600 mt-1 font-mono line-clamp-1">{JSON.stringify(s.extra)}</p>}
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button onClick={() => openEdit(s)} className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/[0.06] transition-all"><Edit2 size={14} /></button>
                  <button onClick={() => handleDelete(s.id)} className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-all"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="min-h-screen flex" style={{ background: '#050810' }}>
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      <div className="flex-1 lg:ml-[220px] flex flex-col min-h-screen">
        <header className="flex items-center gap-4 px-4 sm:px-6 py-4 border-b border-white/[0.06]" style={{ background: '#0d1117' }}>
          <button className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu size={18} />
          </button>
          <span className="text-sm text-slate-400">steffanhaeberle.com</span>
        </header>
        <main className="flex-1 p-4 sm:p-6">
          <Routes>
            <Route path="dashboard" element={<DashboardHome />} />
            <Route path="blog" element={<BlogAdmin />} />
            <Route path="testimonials" element={<TestimonialsAdmin />} />
            <Route path="portfolio" element={<PortfolioAdmin />} />
            <Route path="pages" element={<PageContentAdmin />} />
            <Route path="messages" element={<MessagesAdmin />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
