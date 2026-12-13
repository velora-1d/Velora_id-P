import type { APIRoute } from 'astro';
import { getAdminFromCookies } from '../../../lib/auth/session';
import { dbQuery } from '../../../lib/db/pool';

type ModuleKind = 'services' | 'portfolio' | 'blog' | 'testimonials' | 'faqs';

const ALLOWED_MODULES = new Set<ModuleKind>(['services', 'portfolio', 'blog', 'testimonials', 'faqs']);

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 120);
}

export const GET: APIRoute = async ({ url, cookies }) => {
  const admin = await getAdminFromCookies(cookies);
  if (!admin) return jsonResponse({ error: 'Unauthorized' }, 401);

  const mod = (url.searchParams.get('module') || '') as ModuleKind;
  if (!ALLOWED_MODULES.has(mod)) {
    return jsonResponse({ error: 'Module tidak valid.' }, 400);
  }

  const tableMap: Record<ModuleKind, string> = {
    services: 'SELECT * FROM services ORDER BY sort_order ASC, id ASC',
    portfolio: 'SELECT * FROM portfolio_projects ORDER BY sort_order ASC, id ASC',
    blog: 'SELECT * FROM blog_posts ORDER BY created_at DESC, id DESC',
    testimonials: 'SELECT * FROM testimonials ORDER BY sort_order ASC, id ASC',
    faqs: 'SELECT * FROM faqs ORDER BY sort_order ASC, id ASC',
  };

  const res = await dbQuery(tableMap[mod]);
  return jsonResponse({ items: res.rows });
};

export const POST: APIRoute = async ({ request, cookies }) => {
  const admin = await getAdminFromCookies(cookies);
  if (!admin) return jsonResponse({ error: 'Unauthorized' }, 401);

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const mod = String(body.module || '') as ModuleKind;
    if (!ALLOWED_MODULES.has(mod)) {
      return jsonResponse({ error: 'Module tidak valid.' }, 400);
    }

    if (mod === 'services') {
      const title = String(body.title || '').trim();
      const categoryId = String(body.category_id || 'mid').trim();
      const categoryName = String(body.category_name || 'Company Profile & Web App').trim();
      const description = String(body.description || '').trim();
      const priceLabel = String(body.price_label || '').trim();
      if (!title) return jsonResponse({ error: 'Judul layanan wajib diisi.' }, 400);
      const res = await dbQuery(
        `INSERT INTO services (category_id, category_name, title, description, price_label, sort_order, published)
         VALUES ($1, $2, $3, $4, $5, $6, TRUE) RETURNING *`,
        [categoryId, categoryName, title, description, priceLabel, Number(body.sort_order || 99)],
      );
      return jsonResponse({ ok: true, item: res.rows[0] }, 201);
    }

    if (mod === 'portfolio') {
      const title = String(body.title || '').trim();
      const category = String(body.category || 'SaaS & Web App').trim();
      const client = String(body.client || '').trim();
      const description = String(body.description || '').trim();
      const tech = String(body.tech || '').trim();
      const imageUrl = String(body.image_url || '/uploads/velora/portfolio/santrix-platform.jpg').trim();
      const slug = slugify(String(body.slug || title));
      if (!title || !slug) return jsonResponse({ error: 'Judul proyek wajib diisi.' }, 400);
      const res = await dbQuery(
        `INSERT INTO portfolio_projects (slug, title, category, client, description, tech, image_url, sort_order, published)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, TRUE) RETURNING *`,
        [slug, title, category, client, description, tech, imageUrl, Number(body.sort_order || 99)],
      );
      return jsonResponse({ ok: true, item: res.rows[0] }, 201);
    }

    if (mod === 'blog') {
      const title = String(body.title || '').trim();
      const category = String(body.category || 'Teknologi & Cloud').trim();
      const excerpt = String(body.excerpt || '').trim();
      const content = String(body.content || excerpt).trim();
      const imageUrl = String(body.image_url || '/uploads/velora/blog/blog-digital-trends.jpg').trim();
      const slug = slugify(String(body.slug || title));
      if (!title || !slug) return jsonResponse({ error: 'Judul artikel wajib diisi.' }, 400);
      const res = await dbQuery(
        `INSERT INTO blog_posts (title, slug, excerpt, content, image_url, category, author, read_time, published)
         VALUES ($1, $2, $3, $4, $5, $6, 'Tim Engineer Velora', '5 menit', TRUE) RETURNING *`,
        [title, slug, excerpt, content, imageUrl, category],
      );
      return jsonResponse({ ok: true, item: res.rows[0] }, 201);
    }

    if (mod === 'testimonials') {
      const name = String(body.name || '').trim();
      const role = String(body.role || '').trim();
      const company = String(body.company || '').trim();
      const content = String(body.content || '').trim();
      const avatarUrl = String(body.avatar_url || '/uploads/velora/testimonials/avatar-andi-wijaya.jpg').trim();
      if (!name || !content) return jsonResponse({ error: 'Nama dan isi testimoni wajib diisi.' }, 400);
      const res = await dbQuery(
        `INSERT INTO testimonials (name, role, company, content, rating, avatar_url, sort_order, published)
         VALUES ($1, $2, $3, $4, 5, $5, 99, TRUE) RETURNING *`,
        [name, role, company, content, avatarUrl],
      );
      return jsonResponse({ ok: true, item: res.rows[0] }, 201);
    }

    const question = String(body.question || '').trim();
    const answer = String(body.answer || '').trim();
    if (!question || !answer) return jsonResponse({ error: 'Pertanyaan dan jawaban wajib diisi.' }, 400);
    const res = await dbQuery(
      `INSERT INTO faqs (question, answer, sort_order, published)
       VALUES ($1, $2, $3, TRUE) RETURNING *`,
      [question, answer, Number(body.sort_order || 99)],
    );
    return jsonResponse({ ok: true, item: res.rows[0] }, 201);
  } catch (err) {
    return jsonResponse({ error: err instanceof Error ? err.message : 'Gagal menyimpan data.' }, 500);
  }
};

export const DELETE: APIRoute = async ({ request, cookies }) => {
  const admin = await getAdminFromCookies(cookies);
  if (!admin) return jsonResponse({ error: 'Unauthorized' }, 401);

  try {
    const body = (await request.json()) as { module?: unknown; id?: unknown };
    const mod = String(body.module || '') as ModuleKind;
    const id = Number(body.id);
    if (!ALLOWED_MODULES.has(mod) || !Number.isInteger(id) || id <= 0) {
      return jsonResponse({ error: 'Parameter tidak valid.' }, 400);
    }

    const deleteMap: Record<ModuleKind, string> = {
      services: 'DELETE FROM services WHERE id = $1',
      portfolio: 'DELETE FROM portfolio_projects WHERE id = $1',
      blog: 'DELETE FROM blog_posts WHERE id = $1',
      testimonials: 'DELETE FROM testimonials WHERE id = $1',
      faqs: 'DELETE FROM faqs WHERE id = $1',
    };
    await dbQuery(deleteMap[mod], [id]);
    return jsonResponse({ ok: true });
  } catch {
    return jsonResponse({ error: 'Gagal menghapus data.' }, 500);
  }
};
