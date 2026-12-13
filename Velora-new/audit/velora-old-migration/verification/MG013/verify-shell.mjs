import fs from 'node:fs';
import assert from 'node:assert/strict';
import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
const root=new URL('.',import.meta.url).pathname;
const routes=['/','/en','/portfolio','/en/portfolio','/blog','/en/blog','/tentang-kami','/en/about-us','/kontak','/en/contact','/ai-campaign-builder','/en/ai-campaign-builder'];
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const results=[];
try{
 for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width,height:1000}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  for(const route of routes){
   const response=await page.goto('http://127.0.0.1:4329'+route,{waitUntil:'networkidle'});
   assert.equal(response.status(),200,route);
   assert.equal(await page.locator('.site-logo-img').getAttribute('alt'),'Velora ID');
   const footer=await page.locator('footer.site-footer').innerText();
   assert.ok(footer.includes('velora20.id@gmail.com'));
   assert.ok(!/kaff|PT Velora|KOL Join/.test(footer));
   assert.equal(await page.locator('.site-dropdown-link').count(),7);
   assert.equal(await page.locator('header a[href$="/kol-join"]').count(),0);
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
   results.push({route,width,status:response.status(),overflow});
   if(route==='/'||route==='/en'){
    await page.evaluate(()=>scrollTo(0,0));
    await page.screenshot({path:root+`shell-${width}-${route==='/en'?'en':'id'}.png`,fullPage:true});
   }
  }
  assert.deepEqual(errors,[]);
  await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',results,scope:'Shared shell only; body migration still pending. Service bridges retain current new template pending M3.',detector:'Impeccable launcher permission denied; automatic detector not available.'},null,2));
 console.log('Shell gate PASS: 24 representative route/viewport renders, correct facts, 7 services, no browser errors.');
}finally{await browser.close();}
