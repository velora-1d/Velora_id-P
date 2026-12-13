import type { APIRoute } from 'astro';
import { getAdminFromCookies } from '../../../lib/auth/session';
import { getBrandSettings, saveBrandSettings, validateBrand } from '../../../lib/velora/brand';

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
});
export const GET: APIRoute = async ({ cookies }) => {
  if (!await getAdminFromCookies(cookies)) return json({ error: 'Unauthorized' }, 401);
  return json({ brand: await getBrandSettings() });
};
export const PATCH: APIRoute = async ({ cookies, request, url }) => {
  if (!await getAdminFromCookies(cookies)) return json({ error: 'Unauthorized' }, 401);
  if (request.headers.get('origin') && request.headers.get('origin') !== url.origin) return json({ error: 'Origin tidak diizinkan.' }, 403);
  let body: unknown;
  try { body = await request.json(); } catch { return json({ error: 'JSON tidak valid.' }, 400); }
  let brand;
  try { brand = validateBrand(body); } catch (error) {
    return json({ error: error instanceof Error ? error.message : 'Data brand tidak valid.' }, 400);
  }
  try { return json({ ok: true, brand: await saveBrandSettings(brand) }); } catch (error) {
    console.error('[admin/brand] Penyimpanan pengaturan brand gagal.', error instanceof Error ? error.name : 'UnknownError');
    return json({ error: 'Pengaturan gagal disimpan. Coba kembali.' }, 500);
  }
};
