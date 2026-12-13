import type { APIRoute } from 'astro';
import { destroyAdminSession } from '../../../lib/auth/session';

export const POST: APIRoute = async ({ cookies }) => {
  await destroyAdminSession(cookies);
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
