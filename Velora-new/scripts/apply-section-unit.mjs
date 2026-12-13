import fs from 'node:fs';
import pg from 'pg';
import { isDeepStrictEqual } from 'node:util';
const [menuKey, sectionKey, lang, unit, inputFile] = process.argv.slice(2);
if (![menuKey, sectionKey, unit].every(v => typeof v === 'string' && /^[a-zA-Z0-9-]+$/.test(v)) || !['id','en'].includes(lang) || !inputFile?.endsWith('.json')) throw new Error('Usage: apply-section-unit menu section id|en unit payload.json');
const input = JSON.parse(fs.readFileSync(inputFile, 'utf8'));
if (!input.content || !input.source) throw new Error('Payload needs source provenance and content.');
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL ?? 'postgresql://pak-hakim@localhost:5432/velora_new' });
try {
  const result = await db.query('SELECT id, section_title, content_json FROM page_sections WHERE menu_key=$1 AND section_key=$2 ORDER BY id', [menuKey,sectionKey]);
  if (result.rows.length !== 1) throw new Error('Expected exactly one source section.');
  const before = result.rows[0];
  const title = input.sectionTitle ?? before.section_title;
  if (typeof title !== 'string' || !title.trim() || title.length > 200) throw new Error('Section title invalid.');
  if (input.sectionTitle && before.section_title !== input.previousSectionTitle && before.section_title !== title) throw new Error('Section title changed; refusing to overwrite.');
  const localized = before.content_json[lang] ?? {};
  if (typeof localized !== 'object' || Array.isArray(localized)) throw new Error('Existing locale is not an object.');
  if (localized[unit] !== undefined && !isDeepStrictEqual(localized[unit], input.content) && !isDeepStrictEqual(localized[unit], input.previousContent)) throw new Error('Unit already exists; refusing to overwrite a possible manual edit.');
  const after = {...before.content_json, [lang]: {...localized,[unit]:input.content}};
  const updated = await db.query('UPDATE page_sections SET content_json=$1::jsonb, updated_at=NOW(), section_title=$4 WHERE id=$2 AND content_json=$3::jsonb AND section_title=$5 RETURNING id', [JSON.stringify(after),before.id,JSON.stringify(before.content_json),title,before.section_title]);
  if (updated.rowCount !== 1) throw new Error('Concurrent edit detected; nothing overwritten.');
  fs.writeFileSync(inputFile.replace(/\.json$/,'.applied.json'),JSON.stringify({status:'PASS',source:input.source,sectionId:before.id,menuKey,sectionKey,lang,unit,before:before.content_json,after},null,2));
  console.log(`Applied only ${menuKey}/${sectionKey}/${lang}/${unit}; unrelated section fields preserved.`);
} finally { await db.end(); }
