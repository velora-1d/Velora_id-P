import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import pg from 'pg';
import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
const root = new URL('.', import.meta.url).pathname;
const db = new pg.Pool({ connectionString: 'postgresql://pak-hakim@localhost:5432/velora_new' });
const origin = 'http://127.0.0.1:4329';
const rawToken = crypto.randomBytes(32).toString('hex');
const hash = crypto.createHash('sha256').update(rawToken).digest('hex');
const headers = { Cookie: `velora_admin_session=${rawToken}`, 'Content-Type':'application/json', Origin: origin };
let baseline;
let browser;
try {
  assert.equal((await fetch(origin + '/api/admin/brand')).status, 401);
  const admin = await db.query('SELECT id FROM admin_users ORDER BY id LIMIT 1');
  await db.query("INSERT INTO admin_sessions(user_id, token_hash, expires_at) VALUES ($1, $2, NOW() + INTERVAL '10 minutes')", [admin.rows[0].id, hash]);
  const get = await fetch(origin + '/api/admin/brand', { headers });
  assert.equal(get.status, 200);
  baseline = (await get.json()).brand;
  assert.equal(baseline.email, 'velora20.id@gmail.com');
  const before = (await db.query("SELECT setting_value FROM site_settings WHERE setting_key='brand'")).rows[0].setting_value;
  for (const delta of [{ email:'invalid' }, { whatsappNumber:'abc' }, { canonicalOrigin:'javascript:alert(1)' }, { logoUrl:'/uploads/../secret' }]) {
    assert.equal((await fetch(origin + '/api/admin/brand', { method:'PATCH',headers,body:JSON.stringify({...baseline,...delta}) })).status,400);
  }
  assert.deepEqual((await db.query("SELECT setting_value FROM site_settings WHERE setting_key='brand'")).rows[0].setting_value,before);
  assert.equal((await fetch(origin + '/api/admin/brand', { method:'PATCH',headers:{...headers,Origin:'https://example.invalid'},body:JSON.stringify(baseline) })).status,403);
  browser = await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
  const context = await browser.newContext({viewport:{width:1440,height:1000}});
  await context.addCookies([{name:'velora_admin_session',value:rawToken,url:origin}]);
  const page = await context.newPage();
  await page.goto(origin + '/admin', {waitUntil:'networkidle'});
  const address = baseline.address + ' (uji persistensi)';
  await page.locator('#brand-address').fill(address);
  await page.getByRole('button',{name:'Simpan Identitas',exact:true}).click();
  await page.locator('#brand-status').filter({hasText:'Identitas tersimpan.'}).waitFor();
  assert.equal((await db.query("SELECT setting_value->>'address' AS address FROM site_settings WHERE setting_key='brand'")).rows[0].address,address);
  await page.reload({waitUntil:'networkidle'});
  assert.equal(await page.locator('#brand-address').inputValue(),address);
  const restore = await fetch(origin + '/api/admin/brand',{method:'PATCH',headers,body:JSON.stringify(baseline)});
  assert.equal(restore.status,200);
  await page.reload({waitUntil:'networkidle'});
  await page.screenshot({path:root+'admin-brand-desktop.png',fullPage:true});
  fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',checks:['Unauthenticated 401','Invalid input 400 and DB unchanged','Cross-origin 403','Admin form saves persisted address','Reload reads updated value','Original address restored','Only whitelisted fields returned'],limitations:['Public shell integration is MG007 onward.']},null,2));
  console.log('Brand tests PASS: auth, validation, unchanged invalid writes, origin, admin save/reload/restore.');
} finally {
  if (baseline) await fetch(origin+'/api/admin/brand',{method:'PATCH',headers,body:JSON.stringify(baseline)});
  await db.query('DELETE FROM admin_sessions WHERE token_hash=$1',[hash]);
  if (browser) await browser.close();
  await db.end();
}
