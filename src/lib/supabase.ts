import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  category: string;
  image_url: string | null;
  author: string;
  meta_title: string | null;
  meta_description: string | null;
  published: boolean;
  featured: boolean;
  created_at: string;
  updated_at: string;
};

export type Testimonial = {
  id: string;
  name: string;
  company: string | null;
  role: string | null;
  content: string;
  rating: number;
  image_url: string | null;
  published: boolean;
  created_at: string;
};

export type PortfolioItem = {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  image_url: string | null;
  url: string | null;
  results: string | null;
  client: string | null;
  published: boolean;
  created_at: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string | null;
  message: string;
  read: boolean;
  created_at: string;
};

export type PageSection = {
  id: string;
  page: string;
  section: string;
  title: string | null;
  content: string | null;
  extra: Record<string, unknown> | null;
  updated_at: string;
};
