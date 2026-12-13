import type { APIRoute } from 'astro';
import { dbQuery } from '../../lib/db/pool';

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const company = typeof body.company === 'string' ? body.company.trim() : '';
    const serviceInterest = typeof body.service_interest === 'string' ? body.service_interest.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: 'Nama, email, dan pesan wajib diisi.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const res = await dbQuery<{ id: number }>(
      `INSERT INTO contact_messages (name, email, phone, company, service_interest, message)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [name, email, phone, company, serviceInterest, message],
    );

    return new Response(JSON.stringify({ ok: true, id: res.rows[0].id }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[api/contact]', err);
    return new Response(JSON.stringify({ error: 'Gagal mengirim pesan.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
