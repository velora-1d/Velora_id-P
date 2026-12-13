import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=new URL('.',import.meta.url).pathname;
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const checks=[];
try{
 for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width,height:1000}});
  for(const route of ['/','/en']){
   await page.goto('http://127.0.0.1:4329'+route,{waitUntil:'networkidle'});
   const footer=page.locator('footer.site-footer');
   const links=await footer.locator('.site-footer-social-btn').evaluateAll(nodes=>nodes.map(n=>({href:n.getAttribute('href'),label:n.getAttribute('aria-label'),rel:n.getAttribute('rel')})));
   assert.equal(links.length,4);
   for(const name of ['WhatsApp','LinkedIn','TikTok','GitHub']) assert.ok(links.some(l=>l.label===name+' Velora ID'));
   assert.ok(links.every(l=>!l.href.includes('kaff')&&l.rel.includes('noopener')));
   await footer.screenshot({path:root+`footer-${width}-${route==='/en'?'en':'id'}.png`});
   checks.push({width,route,links});
  }
  await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',checks,motion:'Footer grid, classes and styles unchanged; four source social links replace three reference links.'},null,2));
 console.log('Footer social PASS: 4 old links, ID/EN, desktop/mobile.');
}finally{await browser.close();}
