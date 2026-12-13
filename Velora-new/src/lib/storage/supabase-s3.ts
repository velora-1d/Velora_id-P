import crypto from 'node:crypto';

interface S3Config {
  endpoint: string;
  bucket: string;
  accessKeyId: string;
  secretAccessKey: string;
  publicBaseUrl: string;
  region: string;
}

function readS3Config(): S3Config | null {
  const endpoint = (process.env.SUPABASE_S3_ENDPOINT ?? '').trim().replace(/\/+$/, '');
  const bucket = (process.env.SUPABASE_STORAGE_BUCKET ?? '').trim();
  const accessKeyId = (process.env.SUPABASE_S3_ACCESS_KEY_ID ?? '').trim();
  const secretAccessKey = (process.env.SUPABASE_S3_SECRET_ACCESS_KEY ?? '').trim();
  const publicBaseUrl = (process.env.SUPABASE_STORAGE_PUBLIC_URL ?? '').trim().replace(/\/+$/, '');
  const region = (process.env.SUPABASE_S3_REGION ?? 'us-east-1').trim();

  if (!endpoint || !bucket || !accessKeyId || !secretAccessKey || !publicBaseUrl) {
    return null;
  }
  return { endpoint, bucket, accessKeyId, secretAccessKey, publicBaseUrl, region };
}

function sha256Hex(data: Buffer | string): string {
  return crypto.createHash('sha256').update(data).digest('hex');
}

function hmacSha256(key: Buffer | string, data: string): Buffer {
  return crypto.createHmac('sha256', key).update(data).digest();
}

export function isSupabaseS3Configured(): boolean {
  return readS3Config() !== null;
}

/**
 * Upload a buffer to Supabase S3-compatible storage using AWS SigV4.
 */
export async function uploadToSupabaseS3(
  objectKey: string,
  bytes: Buffer,
  contentType: string,
): Promise<{ storagePath: string; publicUrl: string }> {
  const cfg = readS3Config();
  if (!cfg) {
    throw new Error('Konfigurasi Supabase S3 belum lengkap di environment.');
  }

  const cleanKey = objectKey.replace(/^\/+/, '');
  const targetUrl = new URL(`${cfg.endpoint}/${cfg.bucket}/${cleanKey}`);
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const payloadHash = sha256Hex(bytes);

  const canonicalHeaders = [
    `content-type:${contentType}`,
    `host:${targetUrl.host}`,
    `x-amz-content-sha256:${payloadHash}`,
    `x-amz-date:${amzDate}`,
    '',
  ].join('\n');
  const signedHeaders = 'content-type;host;x-amz-content-sha256;x-amz-date';

  const canonicalRequest = [
    'PUT',
    targetUrl.pathname,
    '',
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n');

  const credentialScope = `${dateStamp}/${cfg.region}/s3/aws4_request`;
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, credentialScope, sha256Hex(canonicalRequest)].join('\n');

  const kDate = hmacSha256(`AWS4${cfg.secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, cfg.region);
  const kService = hmacSha256(kRegion, 's3');
  const kSigning = hmacSha256(kService, 'aws4_request');
  const signature = hmacSha256(kSigning, stringToSign).toString('hex');

  const authorization = `AWS4-HMAC-SHA256 Credential=${cfg.accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const res = await fetch(targetUrl.toString(), {
    method: 'PUT',
    headers: {
      'content-type': contentType,
      'x-amz-date': amzDate,
      'x-amz-content-sha256': payloadHash,
      Authorization: authorization,
    },
    body: new Uint8Array(bytes),
  });

  if (!res.ok) {
    const errBody = await res.text().catch(() => '');
    throw new Error(`Upload Supabase S3 gagal (HTTP ${res.status}): ${errBody.slice(0, 200)}`);
  }

  return {
    storagePath: `s3://${cfg.bucket}/${cleanKey}`,
    publicUrl: `${cfg.publicBaseUrl}/${cleanKey}`,
  };
}
