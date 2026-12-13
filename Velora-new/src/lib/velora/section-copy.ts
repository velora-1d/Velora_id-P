import { dbQuery } from '../db/pool';
import type { Lang } from '../../data/clone/shell';

// Read flat text fields only; each component supplies its own schema through defaults.
export async function getSectionText<T extends Record<string, string>>(
  menuKey: string, sectionKey: string, unit: string, lang: Lang, defaults: T,
): Promise<T> {
  const result = await dbQuery<{ content_json: Record<string, unknown> }>(
    'SELECT content_json FROM page_sections WHERE menu_key = $1 AND section_key = $2 ORDER BY id LIMIT 1',
    [menuKey, sectionKey],
  );
  const content = result.rows[0]?.content_json ?? {};
  const localized = content[lang];
  if (!localized || typeof localized !== 'object' || Array.isArray(localized)) return { ...defaults };
  const record = (localized as Record<string, unknown>)[unit];
  if (!record || typeof record !== 'object' || Array.isArray(record)) return { ...defaults };
  const copy = { ...defaults };
  for (const key of Object.keys(defaults) as Array<keyof T>) {
    const value = (record as Record<string, unknown>)[String(key)];
    if (value === undefined) continue;
    if (typeof value !== 'string' || (!value.trim() && defaults[key] !== '') || value.length > 1000) {
      console.warn(`[section-copy] ${menuKey}/${sectionKey}/${lang}/${unit}/${String(key)}: teks tidak valid.`);
      continue;
    }
    if (/^(image\d+|posterDesktop|posterTabletLandscape|posterTabletPortrait|posterMobile)$/.test(String(key)) && (!/^\/uploads\/[a-zA-Z0-9_./-]+$/.test(value) || value.includes('..'))) {
      console.warn(`[section-copy] ${menuKey}/${sectionKey}/${unit}: media harus dari /uploads/.`);
      continue;
    }
    if (String(key) === 'href' && !/^\/(?!\/)[a-zA-Z0-9/_-]*$/.test(value)) {
      console.warn(`[section-copy] ${menuKey}/${sectionKey}/${unit}: tautan harus path internal.`);
      continue;
    }
    copy[key] = value as T[keyof T];
  }
  return copy;
}
