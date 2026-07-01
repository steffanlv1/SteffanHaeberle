import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import type { Session } from '@supabase/supabase-js';

import Layout from './components/Layout';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Portfolio from './pages/Portfolio';
import Testimonials from './pages/Testimonials';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';

import SEO from './pages/SEO';
import LocalSEO from './pages/LocalSEO';
import GEO from './pages/GEO';
import AI from './pages/AI';
import VibeCoding from './pages/VibeCoding';
import DigitalMarketing from './pages/DigitalMarketing';
import Coding from './pages/Coding';
import ContentMarketing from './pages/ContentMarketing';
import PPC from './pages/PPC';
import SocialMedia from './pages/SocialMedia';
import AffiliateMarketing from './pages/AffiliateMarketing';
import MobileMarketing from './pages/MobileMarketing';
import EmailMarketing from './pages/EmailMarketing';
import Analytics from './pages/Analytics';
import GoogleSuite from './pages/GoogleSuite';

import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';

function AdminGuard({ children, session }: { children: React.ReactNode; session: Session | null }) {
  if (!session) return <Navigate to="/admin" replace />;
  return <>{children}</>;
}

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthChecked(true);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, []);

  if (!authChecked) return null;

  return (
    <BrowserRouter>
      <Routes>
        {/* Admin routes — no Layout wrapper */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/*" element={
          <AdminGuard session={session}>
            <AdminDashboard />
          </AdminGuard>
        } />

        {/* Public routes — wrapped in Layout */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/portfolio" element={<Layout><Portfolio /></Layout>} />
        <Route path="/testimonials" element={<Layout><Testimonials /></Layout>} />
        <Route path="/blog" element={<Layout><Blog /></Layout>} />
        <Route path="/blog/:slug" element={<Layout><BlogPost /></Layout>} />
        <Route path="/terms" element={<Layout><Terms /></Layout>} />
        <Route path="/privacy" element={<Layout><Privacy /></Layout>} />

        {/* Service Pages */}
        <Route path="/seo" element={<Layout><SEO /></Layout>} />
        <Route path="/seo/local-seo" element={<Layout><LocalSEO /></Layout>} />
        <Route path="/seo/geo" element={<Layout><GEO /></Layout>} />
        <Route path="/ai" element={<Layout><AI /></Layout>} />
        <Route path="/ai/vibe-coding" element={<Layout><VibeCoding /></Layout>} />
        <Route path="/digital-marketing" element={<Layout><DigitalMarketing /></Layout>} />
        <Route path="/coding" element={<Layout><Coding /></Layout>} />
        <Route path="/content-marketing" element={<Layout><ContentMarketing /></Layout>} />
        <Route path="/ppc" element={<Layout><PPC /></Layout>} />
        <Route path="/social-media" element={<Layout><SocialMedia /></Layout>} />
        <Route path="/affiliate-marketing" element={<Layout><AffiliateMarketing /></Layout>} />
        <Route path="/mobile-marketing" element={<Layout><MobileMarketing /></Layout>} />
        <Route path="/email-marketing" element={<Layout><EmailMarketing /></Layout>} />
        <Route path="/analytics" element={<Layout><Analytics /></Layout>} />
        <Route path="/google-suite" element={<Layout><GoogleSuite /></Layout>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
