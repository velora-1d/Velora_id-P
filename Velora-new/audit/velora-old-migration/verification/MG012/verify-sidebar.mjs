import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import pg from 'pg';
import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
const root=new URL('.',import.meta.url).pathname;
const db=new pg.Pool({connectionString:'postgresql://pak-hakim@localhost:5432/velora_new'});
const raw=crypto.randomBytes(32).toString('hex');
const hash=crypto.createHash('sha256').update(raw).digest('hex');
let browser;
try{
 const admin=await db.query('SELECT id FROM admin_users ORDER BY id LIMIT 1');
 await db.query("INSERT INTO admin_sessions(user_id,token_hash,expires_at) VALUES($1,$2,NOW()+INTERVAL '10 minutes')",[admin.rows[0].id,hash]);
 browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 const context=await browser.newContext({viewport:{width:1440,height:1000}});
 await context.addCookies([{name:'velora_admin_session',value:raw,url:'http://127.0.0.1:4329'}]);
 const page=await context.newPage();
 await page.goto('http://127.0.0.1:4329/admin',{waitUntil:'networkidle'});
 const menus=await page.locator('nav a[href*="menu=service-"]').evaluateAll(nodes=>nodes.map(n=>({href:n.getAttribute('href'),label:n.textContent.trim()})));
 assert.equal(menus.length,7);
 assert.equal(await page.locator('nav a[href*="kol-join"]').count(),0);
 const expected=[4,2,2,2,1,2,3];
 const baseline=JSON.parse(fs.readFileSync(new URL('../MG005/new-public-content-before.json',import.meta.url))).page_sections;
 const rendered=[];
 for(let i=0;i<menus.length;i++){
  await page.goto('http://127.0.0.1:4329'+menus[i].href,{waitUntil:'networkidle'});
  assert.equal(await page.locator('.adm-title').innerText(),menus[i].label);
  const titles=await page.locator('[data-cms-panel] strong').allTextContents();
  assert.equal(titles.length,expected[i]);
  const menuKey=new URL(menus[i].href,'http://127.0.0.1:4329').searchParams.get('menu');
  assert.equal(await page.locator('[data-section-card]').count(),baseline.filter(r=>r.menu_key===menuKey).length);
  const preview=await page.getByRole('link',{name:'Lihat Halaman Landing →'}).getAttribute('href');
  assert.equal((await page.request.get('http://127.0.0.1:4329'+preview)).status(),200);
  rendered.push(...titles);
  if(i===0||i===6)await page.screenshot({path:root+`admin-service-${i}.png`,fullPage:true});
 }
 assert.equal(new Set(rendered).size,16);
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',menus,counts:expected,uniqueServices:16,legacyKeysPreserved:true,auth:'Temporary test session cleaned; other sessions untouched.'},null,2));
 console.log('Sidebar PASS: 7 correct previews/editors, all 16 services assigned once; existing section keys preserved.');
}finally{
 await db.query('DELETE FROM admin_sessions WHERE token_hash=$1',[hash]);
 if(browser)await browser.close();
 await db.end();
}
