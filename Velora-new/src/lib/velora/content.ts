import { dbQuery } from '../db/pool';

export interface VeloraService {
  id: number;
  category_id: string;
  category_name: string;
  category_description: string;
  category_gradient: string;
  icon_name: string;
  title: string;
  description: string;
  price_label: string;
  features_json: string[];
  sort_order: number;
  published: boolean;
}

export interface VeloraPortfolio {
  id: number;
  slug: string;
  title: string;
  category: string;
  client: string;
  description: string;
  challenge: string;
  solution: string;
  tech: string;
  image_url: string;
  icon: string;
  sort_order: number;
  published: boolean;
}

export interface VeloraBlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  image_url: string;
  category: string;
  author: string;
  read_time: string;
  published: boolean;
  created_at: string;
}

export interface VeloraTestimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar_url: string;
  sort_order: number;
  published: boolean;
}

export interface VeloraFaq {
  id: number;
  question: string;
  answer: string;
  sort_order: number;
  published: boolean;
}

export interface VeloraFeaturedProduct {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image_url: string;
  highlights_json: string[];
  sort_order: number;
}

export interface VeloraWorkflowStep {
  id: number;
  step_number: string;
  title: string;
  description: string;
  icon_name: string;
  sort_order: number;
}

export interface VeloraAbout {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  image_url: string;
  stats_json: Array<{ value: string; label: string }>;
  pillars_json: string[];
}

export interface VeloraFounder {
  name: string;
  title: string;
  quote: string;
  photo_url: string;
  bio_paragraphs_json: string[];
  social_links_json: Record<string, string>;
  stats_json: Array<{ value: string; label: string }>;
}

export interface VeloraLegalitas {
  company_name: string;
  legal_form: string;
  nib: string;
  address: string;
  city: string;
  details_json: Record<string, string>;
}

export async function getVeloraPublicBundle() {
  const [
    servicesRes,
    featuredRes,
    portfolioRes,
    testimonialsRes,
    blogRes,
    faqsRes,
    workflowRes,
    aboutRes,
    founderRes,
    legalitasRes,
  ] = await Promise.all([
    dbQuery<VeloraService>('SELECT * FROM services WHERE published = TRUE ORDER BY sort_order ASC, id ASC'),
    dbQuery<VeloraFeaturedProduct>('SELECT * FROM featured_products WHERE published = TRUE ORDER BY sort_order ASC, id ASC'),
    dbQuery<VeloraPortfolio>('SELECT * FROM portfolio_projects WHERE published = TRUE ORDER BY sort_order ASC, id ASC'),
    dbQuery<VeloraTestimonial>('SELECT * FROM testimonials WHERE published = TRUE ORDER BY sort_order ASC, id ASC'),
    dbQuery<VeloraBlogPost>('SELECT * FROM blog_posts WHERE published = TRUE ORDER BY created_at DESC, id DESC'),
    dbQuery<VeloraFaq>('SELECT * FROM faqs WHERE published = TRUE ORDER BY sort_order ASC, id ASC'),
    dbQuery<VeloraWorkflowStep>('SELECT * FROM workflow_steps WHERE published = TRUE ORDER BY sort_order ASC, id ASC'),
    dbQuery<VeloraAbout>("SELECT * FROM about_content WHERE key = 'main' LIMIT 1"),
    dbQuery<VeloraFounder>("SELECT * FROM founder WHERE key = 'main' LIMIT 1"),
    dbQuery<VeloraLegalitas>("SELECT * FROM legalitas WHERE key = 'main' LIMIT 1"),
  ]);

  return {
    services: servicesRes.rows,
    featuredProducts: featuredRes.rows,
    portfolio: portfolioRes.rows,
    testimonials: testimonialsRes.rows,
    blogPosts: blogRes.rows,
    faqs: faqsRes.rows,
    workflow: workflowRes.rows,
    about: aboutRes.rows[0] ?? null,
    founder: founderRes.rows[0] ?? null,
    legalitas: legalitasRes.rows[0] ?? null,
  };
}
