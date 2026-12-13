import pg from 'pg';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const [lang, unit, field, route, selector, sectionKey = 'S01-hero'] = process.argv.slice(2);
if (!['id','en'].includes(lang)||![unit,field,route,selector].every(Boolean)) throw new Error('Usage: verify-section-cms lang unit field route selector');
const db=new pg.Pool({connectionString:process.env.DATABASE_URL??'postgresql://pak-hakim@localhost:5432/velora_new'});
const raw=crypto.randomBytes(32).toString('hex');
const hash=crypto.createHash('sha256').update(raw).digest('hex');
const origin='http://127.0.0.1:4329';
const headers={Cookie:`velora_admin_session=${raw}`,'Content-Type':'application/json',Origin:origin};
let before;
let browser;
let changed=false;
try{
 const admin=await db.query('SELECT id FROM admin_users ORDER BY id LIMIT 1');
 await db.query("INSERT INTO admin_sessions(user_id,token_hash,expires_at) VALUES($1,$2,NOW()+INTERVAL '10 minutes')",[admin.rows[0].id,hash]);
 before=(await db.query("SELECT * FROM page_sections WHERE menu_key='home' AND section_key=$1 ORDER BY id LIMIT 1",[sectionKey])).rows[0];
 assert.equal(typeof before.content_json[lang][unit][field],'string');
 browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 const context=await browser.newContext();
 await context.addCookies([{name:'velora_admin_session',value:raw,url:origin}]);
 const page=await context.newPage();
 await page.goto(origin+'/admin',{waitUntil:'networkidle'});
 const card=page.locator(`[data-section-id="${before.id}"]`);
 const json=JSON.parse(await card.locator('[data-sec-json]').inputValue());
 assert.deepEqual(json,before.content_json);
 const marker='Verifikasi CMS Velora';
 json[lang][unit][field]=marker;
 await card.locator('[data-sec-json]').fill(JSON.stringify(json,null,2));
 changed=true;
 await card.locator('[data-sec-save]').click();
 await card.locator('[data-sec-msg]').filter({hasText:/tersimpan|berhasil/i}).waitFor();
 changed=true;
 const publicPage=await context.newPage();
 await publicPage.goto(origin+route,{waitUntil:'networkidle'});
 assert.ok((await publicPage.locator(selector).textContent()).includes(marker));
 console.log(`CMS ${lang}/${unit}/${field}: admin edit -> persisted -> public SSR PASS; restoring original.`);
}finally{
 if(changed&&before){
  const saved=await fetch(origin+'/api/admin/sections',{method:'PATCH',headers,body:JSON.stringify(before)});
  assert.equal(saved.status,200,'Restore original section failed');
 }
 await db.query('DELETE FROM admin_sessions WHERE token_hash=$1',[hash]);
 if(browser)await browser.close();
 await db.end();
}
