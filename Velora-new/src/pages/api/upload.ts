import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import type { APIRoute } from 'astro';
import { dbQuery } from '../../lib/db/pool';
import { getAdminFromCookies } from '../../lib/auth/session';
import { isSupabaseS3Configured, uploadToSupabaseS3 } from '../../lib/storage/supabase-s3';

const ALLOWED_IMAGE_MIME = new Map<string, string>([
  ['image/jpeg', '.jpg'],
  ['image/png', '.png'],
  ['image/webp', '.webp'],
  ['image/gif', '.gif'],
  ['image/svg+xml', '.svg'],
]);

const ALLOWED_VIDEO_MIME = new Map<string, string>([
  ['video/mp4', '.mp4'],
  ['video/webm', '.webm'],
  ['video/quicktime', '.mov'],
]);

const MAX_UPLOAD_BYTES = 50 * 1024 * 1024; // 50 MB

export const GET: APIRoute = async ({ cookies }) => {
  const admin = await getAdminFromCookies(cookies);
  if (!admin) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const res = await dbQuery(
    `SELECT id, filename, original_name, mime_type, media_kind, size_bytes, public_url, alt_text, created_at
     FROM media_assets
     ORDER BY created_at DESC`,
  );

  return new Response(JSON.stringify({ items: res.rows }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request, cookies }) => {
  const admin = await getAdminFromCookies(cookies);
  if (!admin) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const altTextRaw = formData.get('alt_text');
    const altText = typeof altTextRaw === 'string' ? altTextRaw.trim() : '';

    if (!(file instanceof File) || file.size === 0) {
      return new Response(JSON.stringify({ error: 'File gambar atau video wajib dipilih.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return new Response(JSON.stringify({ error: 'Ukuran file maksimal 50 MB.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const isImage = ALLOWED_IMAGE_MIME.has(file.type);
    const isVideo = ALLOWED_VIDEO_MIME.has(file.type);
    if (!isImage && !isVideo) {
      return new Response(
        JSON.stringify({ error: 'Format file tidak didukung. Gunakan gambar (JPG/PNG/WebP/GIF/SVG) atau video (MP4/WebM/MOV).' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const mediaKind = isImage ? 'image' : 'video';
    const ext = ALLOWED_IMAGE_MIME.get(file.type) ?? ALLOWED_VIDEO_MIME.get(file.type) ?? '';
    const safeName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());

    let storagePath: string;
    let publicUrl: string;

    if (isSupabaseS3Configured()) {
      const uploaded = await uploadToSupabaseS3(`media/user/${safeName}`, bytes, file.type);
      storagePath = uploaded.storagePath;
      publicUrl = uploaded.publicUrl;
    } else {
      const uploadDir = path.resolve(process.cwd(), 'public/uploads/media/user');
      await fs.mkdir(uploadDir, { recursive: true });
      const destPath = path.join(uploadDir, safeName);
      await fs.writeFile(destPath, bytes);
      storagePath = destPath;
      publicUrl = `/uploads/media/user/${safeName}`;
    }

    const inserted = await dbQuery(
      `INSERT INTO media_assets (filename, original_name, mime_type, media_kind, size_bytes, storage_path, public_url, alt_text)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, filename, original_name, mime_type, media_kind, size_bytes, public_url, alt_text, created_at`,
      [safeName, file.name, file.type, mediaKind, file.size, storagePath, publicUrl, altText],
    );

    return new Response(JSON.stringify({ ok: true, item: inserted.rows[0] }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('[api/upload]', err);
    return new Response(JSON.stringify({ error: 'Gagal memproses upload media.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
