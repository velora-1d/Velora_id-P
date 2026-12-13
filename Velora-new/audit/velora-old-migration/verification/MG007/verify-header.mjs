import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const root = new URL('.',import.meta.url).pathname;
const baseline = JSON.parse(fs.readFileSync(new URL('../MG001/browser-baseline.json',import.meta.url)));
const browser = await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const checks=[];
try {
 for(const viewport of [{width:1440,height:1000},{width:390,height:844}]) {
  const page=await browser.newPage({viewport});
  for(const route of ['/','/en']) {
   await page.goto('http://127.0.0.1:4329'+route,{waitUntil:'networkidle'});
   await page.evaluate(()=>document.fonts.ready);
   await page.waitForTimeout(650);
   const header=page.locator('[data-clone-header]');
   const box=await header.boundingBox();
   const before=baseline.records.find(r=>r.route===route&&r.viewport.width===viewport.width).metrics.header;
   for(const field of ['x','y','width','height']) assert.ok(Math.abs(box[field]-before[field])<1,`${route} ${viewport.width} ${field}`);
   assert.equal(await header.locator('.site-logo-img').getAttribute('alt'),'Velora ID');
   assert.ok((await header.locator('.site-wa-btn').getAttribute('href')).startsWith('https://wa.me/6285117776596'));
   await header.screenshot({path:root+`header-${viewport.width}-${route==='/en'?'en':'id'}.png`});
   checks.push({route,viewport,geometryMatches:true});
  }
  await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',checks,motion:'Header CSS and client interaction code unchanged.',detector:'Impeccable launcher unavailable (permission denied); no detector pass claimed.'},null,2));
 console.log('Header ID/EN desktop/mobile: baseline geometry and brand bindings PASS.');
}finally{await browser.close();}
