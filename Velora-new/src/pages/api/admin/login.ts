import type { APIRoute } from 'astro';
import { dbQuery } from '../../../lib/db/pool';
import { verifyPassword } from '../../../lib/auth/password';
import { createAdminSession } from '../../../lib/auth/session';

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const body = (await request.json()) as { email?: unknown; password?: unknown };
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!email || !password) {
      return new Response(JSON.stringify({ error: 'Email dan password wajib diisi.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const res = await dbQuery<{
      id: number;
      email: string;
      password_hash: string;
      full_name: string;
      role: string;
    }>('SELECT id, email, password_hash, full_name, role FROM admin_users WHERE email = $1 LIMIT 1', [
      email,
    ]);

    const user = res.rows[0];
    if (!user || !verifyPassword(password, user.password_hash)) {
      return new Response(JSON.stringify({ error: 'Email atau password salah.' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    await createAdminSession(user.id, cookies);

    return new Response(
      JSON.stringify({
        ok: true,
        user: { id: user.id, email: user.email, full_name: user.full_name, role: user.role },
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch (err) {
    console.error('[api/admin/login]', err);
    return new Response(JSON.stringify({ error: 'Terjadi kesalahan server.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
