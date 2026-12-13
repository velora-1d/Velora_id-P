import type { APIRoute } from 'astro';
import { dbQuery } from '../../lib/db/pool';

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const fullName = typeof body.full_name === 'string' ? body.full_name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const whatsapp = typeof body.whatsapp === 'string' ? body.whatsapp.trim() : '';
    const platform = typeof body.platform === 'string' ? body.platform.trim() : 'instagram';
    const handle = typeof body.handle === 'string' ? body.handle.trim() : '';
    const followersCount = Number.isFinite(Number(body.followers_count))
      ? Math.max(0, Math.round(Number(body.followers_count)))
      : 0;
    const niche = typeof body.niche === 'string' ? body.niche.trim() : '';

    if (!fullName || !email || !whatsapp || !handle) {
      return new Response(
        JSON.stringify({ error: 'Nama lengkap, email, WhatsApp, dan username/handle wajib diisi.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const res = await dbQuery<{ id: number }>(
      `INSERT INTO kol_registrations (full_name, email, whatsapp, platform, handle, followers_count, niche)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [fullName, email, whatsapp, platform, handle, followersCount, niche],
    );

    return new Response(
      JSON.stringify({
        ok: true,
        id: res.rows[0].id,
        redirect: `/kol-join/success?id=${res.rows[0].id}`,
      }),
      { status: 201, headers: { 'Content-Type': 'application/json' } },
    );
  } catch (err) {
    console.error('[api/kol-join]', err);
    return new Response(JSON.stringify({ error: 'Gagal menyimpan pendaftaran KOL.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
