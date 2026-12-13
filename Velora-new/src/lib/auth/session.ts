import crypto from 'node:crypto';
import type { AstroCookies } from 'astro';
import { dbQuery } from '../db/pool';
import { hashSessionToken } from './password';

export const ADMIN_COOKIE_NAME = 'velora_admin_session';

export interface AdminUser {
  id: number;
  email: string;
  full_name: string;
  role: string;
}

export async function createAdminSession(userId: number, cookies: AstroCookies): Promise<void> {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7); // 7 days

  await dbQuery(
    'INSERT INTO admin_sessions (user_id, token_hash, expires_at) VALUES ($1, $2, $3)',
    [userId, tokenHash, expiresAt.toISOString()],
  );

  cookies.set(ADMIN_COOKIE_NAME, rawToken, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    expires: expiresAt,
  });
}

export async function getAdminFromCookies(cookies: AstroCookies): Promise<AdminUser | null> {
  const rawToken = cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  const tokenHash = hashSessionToken(rawToken);
  const res = await dbQuery<AdminUser>(
    `SELECT u.id, u.email, u.full_name, u.role
     FROM admin_sessions s
     JOIN admin_users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > NOW()
     LIMIT 1`,
    [tokenHash],
  );

  return res.rows[0] ?? null;
}

export async function destroyAdminSession(cookies: AstroCookies): Promise<void> {
  const rawToken = cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (rawToken) {
    const tokenHash = hashSessionToken(rawToken);
    await dbQuery('DELETE FROM admin_sessions WHERE token_hash = $1', [tokenHash]);
  }
  cookies.delete(ADMIN_COOKIE_NAME, { path: '/' });
}
