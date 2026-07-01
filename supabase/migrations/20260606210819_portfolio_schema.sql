
/*
# Steffan Haeberle Portfolio — Full Schema

## Summary
Creates all tables needed for the portfolio CMS, including blog posts,
testimonials, portfolio items, and editable page content sections.
This is a single-admin application so all tables use `TO anon, authenticated`
RLS policies allowing full read access and authenticated-only write access.

## Tables
1. `blog_posts` — Blog articles with title, slug, content, category, SEO fields, publish status
2. `testimonials` — Client testimonials with name, company, role, rating, publish status
3. `portfolio_items` — Work samples/case studies with category, results, publish status
4. `page_sections` — Editable content blocks keyed by page + section name
5. `contact_messages` — Inbound contact form submissions

## Security
- RLS enabled on all tables
- Public can SELECT published rows (blog_posts, testimonials, portfolio_items)
- Public can SELECT all page_sections
- Only authenticated users can INSERT/UPDATE/DELETE anything
- contact_messages: anon can INSERT (form submission), only authenticated can SELECT/DELETE
*/

-- ─── BLOG POSTS ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text,
  content text,
  category text DEFAULT 'SEO',
  image_url text,
  author text DEFAULT 'Steffan Haeberle',
  meta_title text,
  meta_description text,
  published boolean NOT NULL DEFAULT false,
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_published_posts" ON blog_posts;
CREATE POLICY "public_select_published_posts" ON blog_posts FOR SELECT
  TO anon, authenticated USING (published = true OR auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "admin_insert_posts" ON blog_posts;
CREATE POLICY "admin_insert_posts" ON blog_posts FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_posts" ON blog_posts;
CREATE POLICY "admin_update_posts" ON blog_posts FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_posts" ON blog_posts;
CREATE POLICY "admin_delete_posts" ON blog_posts FOR DELETE
  TO authenticated USING (true);

-- ─── TESTIMONIALS ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  company text,
  role text,
  content text NOT NULL,
  rating integer DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  image_url text,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_testimonials" ON testimonials;
CREATE POLICY "public_select_testimonials" ON testimonials FOR SELECT
  TO anon, authenticated USING (published = true OR auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "admin_insert_testimonials" ON testimonials;
CREATE POLICY "admin_insert_testimonials" ON testimonials FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_testimonials" ON testimonials;
CREATE POLICY "admin_update_testimonials" ON testimonials FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_testimonials" ON testimonials;
CREATE POLICY "admin_delete_testimonials" ON testimonials FOR DELETE
  TO authenticated USING (true);

-- ─── PORTFOLIO ITEMS ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS portfolio_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  category text,
  image_url text,
  url text,
  results text,
  client text,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE portfolio_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_portfolio" ON portfolio_items;
CREATE POLICY "public_select_portfolio" ON portfolio_items FOR SELECT
  TO anon, authenticated USING (published = true OR auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "admin_insert_portfolio" ON portfolio_items;
CREATE POLICY "admin_insert_portfolio" ON portfolio_items FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_portfolio" ON portfolio_items;
CREATE POLICY "admin_update_portfolio" ON portfolio_items FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_portfolio" ON portfolio_items;
CREATE POLICY "admin_delete_portfolio" ON portfolio_items FOR DELETE
  TO authenticated USING (true);

-- ─── PAGE SECTIONS ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS page_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page text NOT NULL,
  section text NOT NULL,
  title text,
  content text,
  extra jsonb,
  updated_at timestamptz DEFAULT now(),
  UNIQUE(page, section)
);

ALTER TABLE page_sections ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_sections" ON page_sections;
CREATE POLICY "public_select_sections" ON page_sections FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_sections" ON page_sections;
CREATE POLICY "admin_insert_sections" ON page_sections FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_sections" ON page_sections;
CREATE POLICY "admin_update_sections" ON page_sections FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_sections" ON page_sections;
CREATE POLICY "admin_delete_sections" ON page_sections FOR DELETE
  TO authenticated USING (true);

-- ─── CONTACT MESSAGES ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  service text,
  message text NOT NULL,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact" ON contact_messages;
CREATE POLICY "anon_insert_contact" ON contact_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_select_contact" ON contact_messages;
CREATE POLICY "admin_select_contact" ON contact_messages FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "admin_update_contact" ON contact_messages;
CREATE POLICY "admin_update_contact" ON contact_messages FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_contact" ON contact_messages;
CREATE POLICY "admin_delete_contact" ON contact_messages FOR DELETE
  TO authenticated USING (true);

-- ─── SEED DATA — TESTIMONIALS ─────────────────────────────────────────────
INSERT INTO testimonials (name, company, role, content, rating, published) VALUES
  ('Michael Torres', 'AdHive Media', 'CEO', 'Steffan completely transformed our online presence. Within 6 months our organic traffic increased by 340% and we were ranking #1 in the Google Map Pack for our most competitive keywords in Las Vegas. Truly exceptional SEO expertise.', 5, true),
  ('Jennifer Walsh', 'Virtue Recovery Centers', 'Marketing Director', 'Working with Steffan was a game-changer for our multi-location treatment centers. He developed a comprehensive SEO strategy across 8 locations that drove measurable increases in admissions. His local SEO knowledge is unmatched.', 5, true),
  ('Robert Chen', 'Overnight Prints', 'VP of Digital', 'Steffan managed our PPC campaigns and achieved a 4.2x ROAS while simultaneously building our organic rankings. His ability to integrate paid and organic strategies produced results we had never seen before.', 5, true),
  ('Amanda Stevens', 'Rackwise', 'CMO', 'The technical SEO audit Steffan performed revealed critical issues that had been suppressing our rankings for years. After implementing his recommendations, we saw a 210% increase in organic conversions within 90 days.', 5, true),
  ('David Mercer', 'Eric Roy Law Firm', 'Managing Partner', 'Steffan helped us dominate the Las Vegas personal injury search landscape. We went from page 3 to the top 3 positions for our target keywords. His understanding of competitive legal SEO is remarkable.', 5, true),
  ('Lisa Fontaine', 'Spearmint Rhino LV', 'Marketing Manager', 'Steffan navigated the complex advertising restrictions in our industry with creativity and expertise. Our local SEO presence grew dramatically and we saw a significant lift in foot traffic attributable to his work.', 5, true)
ON CONFLICT DO NOTHING;

-- ─── SEED DATA — PORTFOLIO ITEMS ─────────────────────────────────────────
INSERT INTO portfolio_items (title, description, category, client, results, published) VALUES
  ('340% Organic Traffic Growth', 'Comprehensive SEO strategy including technical audit, content architecture, and local SEO for a Las Vegas media agency — resulting in top-3 rankings for 47 competitive keywords.', 'SEO', 'AdHive Media', '340% traffic increase, 47 page-1 rankings, 280% increase in leads', true),
  ('Multi-Location Healthcare SEO', '8-location SEO strategy for addiction treatment centers across Nevada, Texas, and Arizona. Built location-specific content hubs and Google Business Profile optimization.', 'Local SEO', 'Virtue Recovery Centers', '8 locations ranking in Map Pack, 195% increase in organic inquiries', true),
  ('Legal Services Domination', 'Competitive SEO campaign targeting high-value personal injury keywords in the Las Vegas market, including structured data implementation and E-E-A-T content strategy.', 'SEO', 'Eric Roy Law Firm', '#1-3 positions for 12 target keywords, 430% increase in organic calls', true),
  ('E-Commerce PPC Optimization', 'Restructured Google Ads and Meta Ads campaigns for a national printing company, implementing advanced bidding strategies and audience segmentation.', 'PPC', 'Overnight Prints', '4.2x ROAS, 38% reduction in cost-per-acquisition', true),
  ('Enterprise Technical SEO', 'Full technical SEO overhaul including Core Web Vitals optimization, crawl efficiency improvements, and international SEO implementation for a SaaS data center company.', 'Technical SEO', 'Rackwise', '210% increase in organic conversions, 67% improvement in Core Web Vitals scores', true),
  ('GEO Content Strategy', 'Generative Engine Optimization strategy ensuring brand visibility in AI-generated search responses across ChatGPT, Perplexity, and Google AI Overviews.', 'GEO / AI SEO', 'AdHive Media', 'Brand cited in 73% of relevant AI responses, 89% increase in brand search volume', true)
ON CONFLICT DO NOTHING;

-- ─── SEED DATA — BLOG POSTS ──────────────────────────────────────────────
INSERT INTO blog_posts (title, slug, excerpt, content, category, published, featured, meta_title, meta_description) VALUES
  (
    'How to Rank #1 in Las Vegas: A Complete SEO Guide for 2025',
    'rank-1-las-vegas-seo-guide-2025',
    'Las Vegas is one of the most competitive SEO markets in the United States. Learn the exact strategies used to dominate local search in Sin City.',
    '<h2>Why Las Vegas SEO Is Different</h2><p>Las Vegas is a unique beast in the SEO world. With thousands of businesses competing for the attention of both locals and 42 million annual tourists, ranking on page one requires a multi-layered strategy that goes far beyond basic optimization.</p><p>In nearly 20 years of SEO work in this market, I have seen what works and what does not. This guide covers the exact playbook I use to achieve top rankings for clients across Las Vegas, Henderson, and Summerlin.</p><h2>1. Dominate the Google Map Pack</h2><p>For local businesses in Las Vegas, the 3-Pack is the holy grail. Studies show that Map Pack results receive over 44% of all clicks for local search queries. Here is how to get there...</p><h2>2. Build Las Vegas-Specific Content Hubs</h2><p>Google rewards websites that demonstrate genuine local expertise. Creating neighborhood-specific pages for Las Vegas, Henderson, Summerlin, North Las Vegas, and Boulder City signals deep local relevance...</p><h2>3. Technical SEO Fundamentals</h2><p>A technically sound website is the foundation of any successful SEO campaign. Core Web Vitals, mobile optimization, and structured data are non-negotiable in 2025...</p>',
    'SEO',
    true,
    true,
    'Las Vegas SEO Guide 2025 | Rank #1 in Las Vegas',
    'Learn how to rank #1 in Las Vegas with proven SEO strategies from a 20-year industry veteran. Local SEO, technical SEO, and content strategies that work.'
  ),
  (
    'GEO: The New Frontier of Search Optimization',
    'geo-generative-engine-optimization-guide',
    'Generative Engine Optimization (GEO) is transforming how brands appear in AI-powered search. Discover how to optimize your content for ChatGPT, Perplexity, and Google AI Overviews.',
    '<h2>What Is Generative Engine Optimization?</h2><p>Generative Engine Optimization (GEO) is the practice of optimizing digital content to appear prominently in AI-generated responses from tools like ChatGPT, Google AI Overviews, Perplexity AI, and other large language model-powered search experiences.</p><p>As AI reshapes how people find information, GEO has become as critical as traditional SEO for brand visibility...</p><h2>Key GEO Strategies for 2025</h2><p>1. <strong>Authority Building:</strong> LLMs favor highly-cited, authoritative sources. Building links from .edu and .gov domains, getting cited in Wikipedia, and earning coverage in tier-1 publications signals trustworthiness to AI systems...</p><p>2. <strong>Structured Data & Schema Markup:</strong> Rich structured data helps AI systems understand your content context and extract accurate information about your brand...</p>',
    'GEO',
    true,
    true,
    'GEO Guide: Generative Engine Optimization for AI Search',
    'Complete guide to Generative Engine Optimization (GEO). Learn how to make your brand visible in ChatGPT, Perplexity AI, and Google AI Overviews.'
  ),
  (
    'Local SEO in Henderson NV: How to Dominate Your Market',
    'local-seo-henderson-nevada-guide',
    'Henderson is one of the fastest-growing cities in Nevada. Here is how to capture local search traffic and beat your competitors in this booming market.',
    '<h2>Henderson Nevada Local SEO Opportunities</h2><p>Henderson, Nevada has grown into a city of over 350,000 residents and represents a massive opportunity for businesses that get local SEO right. With a high-income demographic and strong consumer spending, ranking for Henderson keywords can be extremely lucrative...</p><h2>Henderson vs. Las Vegas SEO Strategy</h2><p>Many businesses make the mistake of treating Henderson as just a suburb of Las Vegas. In reality, Henderson has its own distinct search ecosystem with unique keyword opportunities and competition levels...</p>',
    'Local SEO',
    true,
    false,
    'Local SEO Henderson NV | Dominate Henderson Nevada Search',
    'Master local SEO in Henderson Nevada with proven strategies. Rank in Google Map Pack, dominate local search results, and grow your Henderson business.'
  )
ON CONFLICT (slug) DO NOTHING;
