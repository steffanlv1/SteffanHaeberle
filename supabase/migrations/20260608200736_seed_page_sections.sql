INSERT INTO page_sections (page, section, title, content, extra) VALUES
  -- HOME
  ('home', 'hero',
   'Dominate Las Vegas Search Results.',
   'Nearly 20 years of SEO expertise. From local Map Pack domination to AI-powered search — I help Las Vegas businesses rank higher, convert more, and grow faster.',
   '{"badge": "Las Vegas · Henderson · Summerlin", "title_gradient": "Search Results.", "cta_primary": "Get Free SEO Audit", "cta_secondary": "View Case Studies", "trust_line": "Dozens of businesses served across Nevada"}'),

  -- ABOUT
  ('about', 'hero',
   'Nearly 20 Years. One Obsession.',
   'I am Steffan Haeberle — a Las Vegas-based SEO expert, digital marketer, and AI enthusiast who has spent nearly two decades helping businesses dominate their markets online.',
   '{"title_gradient": "One Obsession.", "cta": "Work With Me"}'),

  ('about', 'bio',
   'My Story',
   'I started in SEO in 2005 during the Wild West era of search. Over nearly 20 years I have survived every major Google algorithm update — Panda, Penguin, Hummingbird, BERT, and the AI era — emerging each time with a sharper, more effective methodology.',
   NULL),

  -- CONTACT
  ('contact', 'hero',
   'Let''s Grow Your Business.',
   'Ready to dominate Las Vegas search results? Schedule a free consultation and let''s build your custom strategy.',
   '{"badge": "Free Consultation · No Obligation"}'),

  -- SEO
  ('seo', 'hero',
   'Las Vegas SEO Expert.',
   'Dominate organic search in one of the most competitive markets in America. Nearly 20 years of proven results ranking businesses #1 in Las Vegas, Henderson, and Summerlin.',
   '{"badge": "Las Vegas SEO Services", "title_gradient": "SEO Expert."}'),

  -- LOCAL SEO
  ('local-seo', 'hero',
   'Local SEO & Google Map Pack.',
   'Rank in the Google 3-Pack and capture high-intent local customers who are ready to buy. Specialized in Nevada market domination.',
   '{"badge": "Local SEO Services", "title_gradient": "Map Pack."}'),

  -- GEO
  ('geo', 'hero',
   'GEO: Generative Engine Optimization.',
   'Optimize your brand for ChatGPT, Perplexity AI, and Google AI Overviews. Ensure your business is cited when AI answers your customers'' questions.',
   '{"badge": "GEO / AI Search Services", "title_gradient": "Generative Engine Optimization."}'),

  -- PPC
  ('ppc', 'hero',
   'PPC Advertising That Converts.',
   'Data-driven paid campaigns on Google Ads, Meta, and beyond. Proven 4x+ ROAS results for Las Vegas businesses.',
   '{"badge": "PPC & Paid Advertising", "title_gradient": "That Converts."}'),

  -- AI
  ('ai', 'hero',
   'AI-Powered Marketing Strategy.',
   'Leverage artificial intelligence and machine learning to accelerate your marketing outcomes exponentially. Stay ahead of competitors still doing things manually.',
   '{"badge": "AI & Marketing Automation", "title_gradient": "Marketing Strategy."}'),

  -- ANALYTICS
  ('analytics', 'hero',
   'Analytics & Data Intelligence.',
   'Turn raw data into actionable insights that fuel growth decisions. From GA4 to custom dashboards — know exactly what is working and why.',
   '{"badge": "Analytics & Reporting", "title_gradient": "Data Intelligence."}'),

  -- CODING
  ('coding', 'hero',
   'Web Development & Technical SEO.',
   'Lightning-fast, SEO-optimised websites engineered for conversions. Built on modern frameworks with Core Web Vitals at the forefront.',
   '{"badge": "Web Development", "title_gradient": "Technical SEO."}'),

  -- SOCIAL MEDIA
  ('social-media', 'hero',
   'Social Media Marketing.',
   'Build authority and engagement across all major social platforms. Strategic content, community management, and paid social campaigns.',
   '{"badge": "Social Media Services", "title_gradient": "Social Media Marketing."}'),

  -- EMAIL MARKETING
  ('email-marketing', 'hero',
   'Email Marketing That Drives Revenue.',
   'High-converting email sequences that nurture leads, re-engage customers, and drive measurable revenue at scale.',
   '{"badge": "Email Marketing Services", "title_gradient": "That Drives Revenue."}'),

  -- DIGITAL MARKETING
  ('digital-marketing', 'hero',
   'Full-Funnel Digital Marketing.',
   'Comprehensive digital marketing strategies built to convert across every touchpoint — from awareness to purchase to retention.',
   '{"badge": "Digital Marketing Services", "title_gradient": "Digital Marketing."}'),

  -- CONTENT MARKETING
  ('content-marketing', 'hero',
   'Content Marketing & SEO Strategy.',
   'Strategic content that ranks, converts, and builds authority. Every piece of content engineered to serve both search engines and human readers.',
   '{"badge": "Content Marketing Services", "title_gradient": "SEO Strategy."}'),

  -- MOBILE MARKETING
  ('mobile-marketing', 'hero',
   'Mobile-First Marketing.',
   'Mobile-first strategies for the platform where your audience lives. SMS, push notifications, app store optimization, and mobile UX.',
   '{"badge": "Mobile Marketing Services", "title_gradient": "Mobile-First Marketing."}'),

  -- AFFILIATE MARKETING
  ('affiliate-marketing', 'hero',
   'Affiliate Marketing Programs.',
   'Build and scale high-performing affiliate programs and partnerships. Turn your best customers and partners into a revenue-generating channel.',
   '{"badge": "Affiliate Marketing Services", "title_gradient": "Affiliate Programs."}'),

  -- GOOGLE SUITE
  ('google-suite', 'hero',
   'Google Suite & Workspace.',
   'Expert setup, migration, and management of Google Workspace for Las Vegas businesses. From Gmail to Drive to Analytics.',
   '{"badge": "Google Suite Services", "title_gradient": "Google Suite."}'),

  -- VIBE CODING
  ('vibe-coding', 'hero',
   'Vibe Coding with AI.',
   'Ship software faster using AI-assisted development. Leverage GitHub Copilot, Claude, and modern AI tools to build production-ready code at unprecedented speed.',
   '{"badge": "AI-Assisted Development", "title_gradient": "with AI."}')

ON CONFLICT (page, section) DO UPDATE
  SET title = EXCLUDED.title,
      content = EXCLUDED.content,
      extra = EXCLUDED.extra,
      updated_at = now();
