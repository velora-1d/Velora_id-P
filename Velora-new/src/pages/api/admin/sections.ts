import type { APIRoute } from 'astro';
import { dbQuery } from '../../../lib/db/pool';
import { getAdminFromCookies } from '../../../lib/auth/session';
import { validateHeroContent } from '../../../lib/velora/hero-validation';

export const GET: APIRoute = async ({ url, cookies }) => {
  const admin = await getAdminFromCookies(cookies);
  if (!admin) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const menuKey = url.searchParams.get('menu_key')?.trim() ?? '';
  const res = menuKey
    ? await dbQuery(
        `SELECT ps.*, ma.public_url AS media_url, ma.media_kind AS media_kind, ma.original_name AS media_name
         FROM page_sections ps
         LEFT JOIN media_assets ma ON ma.id = ps.media_asset_id
         WHERE ps.menu_key = $1
         ORDER BY ps.sort_order ASC, ps.id ASC`,
        [menuKey],
      )
    : await dbQuery(
        `SELECT ps.*, ma.public_url AS media_url, ma.media_kind AS media_kind, ma.original_name AS media_name
         FROM page_sections ps
         LEFT JOIN media_assets ma ON ma.id = ps.media_asset_id
         ORDER BY ps.menu_key ASC, ps.sort_order ASC, ps.id ASC`,
      );

  return new Response(JSON.stringify({ items: res.rows }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const PATCH: APIRoute = async ({ request, cookies }) => {
  const admin = await getAdminFromCookies(cookies);
  if (!admin) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = (await request.json()) as {
      id?: unknown;
      section_title?: unknown;
      sort_order?: unknown;
      is_visible?: unknown;
      content_json?: unknown;
      media_asset_id?: unknown;
    };

    const id = Number(body.id);
    if (!Number.isInteger(id) || id <= 0) {
      return new Response(JSON.stringify({ error: 'ID section tidak valid.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const sectionTitle = typeof body.section_title === 'string' ? body.section_title.trim() : '';
    const sortOrder = Number.isFinite(Number(body.sort_order)) ? Number(body.sort_order) : 0;
    const isVisible = Boolean(body.is_visible);
    if (body.content_json !== undefined && (!body.content_json || typeof body.content_json !== 'object' || Array.isArray(body.content_json))) {
      return new Response(JSON.stringify({ error: 'Konten section harus berupa objek JSON.' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }
    const contentJson = (body.content_json ?? {}) as Record<string, unknown>;
    try { validateHeroContent(contentJson); } catch (error) {
      return new Response(JSON.stringify({ error: error instanceof Error ? error.message : 'Konten hero tidak valid.' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }
    const mediaAssetId =
      body.media_asset_id === null || body.media_asset_id === '' || body.media_asset_id === undefined
        ? null
        : Number(body.media_asset_id);

    if (!sectionTitle) {
      return new Response(JSON.stringify({ error: 'Judul section wajib diisi.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const updated = await dbQuery(
      `UPDATE page_sections
       SET section_title = $1,
           sort_order = $2,
           is_visible = $3,
           content_json = $4::jsonb,
           media_asset_id = $5,
           updated_at = NOW()
       WHERE id = $6
       RETURNING *`,
      [sectionTitle, sortOrder, isVisible, JSON.stringify(contentJson), mediaAssetId, id],
    );

    if (updated.rowCount === 0) {
      return new Response(JSON.stringify({ error: 'Section tidak ditemukan.' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ ok: true, item: updated.rows[0] }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[api/admin/sections PATCH]', err);
    return new Response(JSON.stringify({ error: 'Gagal memperbarui section.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
