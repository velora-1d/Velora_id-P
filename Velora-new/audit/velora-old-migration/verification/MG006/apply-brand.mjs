import fs from 'node:fs';
import pg from 'pg';
const db = new pg.Pool({ connectionString: 'postgresql://pak-hakim@localhost:5432/velora_new' });
try {
  const baseline = JSON.parse(fs.readFileSync(new URL('../MG005/new-public-content-before.json', import.meta.url))).site_settings.find(r => r.setting_key === 'brand').setting_value;
  const approved = JSON.parse(fs.readFileSync(new URL('../MG002/brand-decisions.json', import.meta.url))).approved;
  const result = await db.query(`UPDATE site_settings SET setting_value = (setting_value - 'legalName') || $1::jsonb, updated_at = NOW() WHERE setting_key = 'brand' AND setting_value = $2::jsonb RETURNING setting_key`, [JSON.stringify(approved), JSON.stringify(baseline)]);
  if (result.rowCount !== 1) throw new Error('Brand changed since snapshot; refusing overwrite.');
  console.log('Approved brand delta persisted; unrelated fields preserved; unverified PT label removed.');
} finally { await db.end(); }
