import { dbQuery } from '../db/pool';

export const DEFAULT_BRAND = {
  name: 'Velora ID',
  logoUrl: '/uploads/velora/logo.webp',
  email: 'velora20.id@gmail.com',
  whatsappNumber: '6285117776596',
  canonicalOrigin: 'https://www.ve-lora.my.id',
  address: 'Pasirjambu, Kabupaten Bandung, Jawa Barat',
};
export type BrandSettings = typeof DEFAULT_BRAND;

export function validateBrand(input: unknown): BrandSettings {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Data brand harus berupa objek.');
  const record = input as Record<string, unknown>;
  const values = {} as BrandSettings;
  for (const key of Object.keys(DEFAULT_BRAND) as Array<keyof BrandSettings>) {
    const value = record[key];
    if (typeof value !== 'string' || !value.trim() || value.length > 500) throw new Error(`Field ${key} wajib berupa teks, maksimal 500 karakter.`);
    values[key] = value.trim();
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) throw new Error('Alamat email tidak valid.');
  if (!/^62\d{8,13}$/.test(values.whatsappNumber)) throw new Error('WhatsApp wajib format internasional 62 tanpa tanda +.');
  let origin: URL;
  try { origin = new URL(values.canonicalOrigin); } catch { throw new Error('Domain harus URL HTTPS yang valid.'); }
  if (origin.protocol !== 'https:' || origin.username || origin.password || origin.pathname !== '/' || origin.search || origin.hash) throw new Error('Domain harus origin HTTPS tanpa path atau kredensial.');
  values.canonicalOrigin = origin.origin;
  if (!/^\/uploads\/[a-zA-Z0-9_./-]+$/.test(values.logoUrl) || values.logoUrl.includes('..')) throw new Error('Logo harus berasal dari media /uploads/.');
  return values;
}

export async function getBrandSettings(): Promise<BrandSettings> {
  const result = await dbQuery<{ setting_value: Record<string, unknown> }>("SELECT setting_value FROM site_settings WHERE setting_key = 'brand'");
  return validateBrand({ ...DEFAULT_BRAND, ...result.rows[0]?.setting_value });
}

export async function saveBrandSettings(input: unknown): Promise<BrandSettings> {
  const brand = validateBrand(input);
  await dbQuery(
    `INSERT INTO site_settings (setting_key, setting_value) VALUES ('brand', $1::jsonb)
     ON CONFLICT (setting_key) DO UPDATE SET setting_value = site_settings.setting_value || EXCLUDED.setting_value, updated_at = NOW()`,
    [JSON.stringify(brand)],
  );
  return brand;
}

export function brandWhatsAppUrl(brand: BrandSettings, message = ''): string {
  return `https://wa.me/${brand.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}
