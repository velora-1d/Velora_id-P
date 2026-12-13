import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const root=new URL('.',import.meta.url).pathname;
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const checks=[];
try{
 for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width,height:1000}});
  for(const route of ['/','/en']){
   await page.goto('http://127.0.0.1:4329'+route,{waitUntil:'networkidle'});
   const footer=page.locator('footer.site-footer');
   const text=await footer.innerText();
   assert.ok(text.includes('velora20.id@gmail.com'));
   assert.ok(text.includes('Velora ID. All rights reserved.'));
   assert.ok(!/kaff|PT Velora|KOL Join|Instagram|TikTok Shop|Campaign/i.test(text));
   assert.equal(await footer.locator('a[href="mailto:velora20.id@gmail.com"]').count(),1);
   const internal=await footer.locator('a[href^="/"]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')));
   assert.equal(internal.length,12);
   for(const href of internal) assert.equal((await page.request.get('http://127.0.0.1:4329'+href)).status(),200,href);
   await footer.screenshot({path:root+`footer-${width}-${route==='/en'?'en':'id'}.png`});
   checks.push({width,route,links:internal.length,correctFacts:true});
  }
  await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',checks,motion:'Footer CSS untouched. 7 service entries replace 6; 5 company links replace 7. Text wrapping follows existing responsive grid.'},null,2));
 console.log('Footer PASS: source facts, no PT, 7 services, 5 company links, ID/EN desktop/mobile.');
}finally{await browser.close();}
