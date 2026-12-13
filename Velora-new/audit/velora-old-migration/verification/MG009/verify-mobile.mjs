import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const root=new URL('.',import.meta.url).pathname;
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const checks=[];
try{
 for(const width of [390,320]){
  const page=await browser.newPage({viewport:{width,height:844}});
  for(const route of ['/','/en']){
   await page.goto('http://127.0.0.1:4329'+route,{waitUntil:'networkidle'});
   const toggle=page.locator('[data-mobile-toggle]');
   await toggle.click();
   assert.equal(await toggle.getAttribute('aria-expanded'),'true');
   const panel=page.locator('[data-mobile-panel]');
   assert.equal(await panel.locator('a[href*="/layanan/"],a[href*="/services/"]').count(),7);
   assert.equal(await panel.locator('a[href$="/kol-join"]').count(),0);
   const bounds=await panel.boundingBox();
   assert.ok(bounds.x>=0&&bounds.x+bounds.width<=width+1);
   const sizes=await panel.locator('.site-mobile-link').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().height));
   assert.ok(sizes.every(h=>h>=44));
   await page.screenshot({path:root+`menu-${width}-${route==='/en'?'en':'id'}.png`});
   await page.keyboard.press('Escape');
   assert.equal(await toggle.getAttribute('aria-expanded'),'false');
   assert.equal(await toggle.evaluate(n=>n===document.activeElement),true);
   await toggle.click();
   await panel.locator('.site-mobile-link').first().click();
   await page.waitForLoadState('networkidle');
   assert.equal(await toggle.getAttribute('aria-expanded'),'false');
   checks.push({width,route,touchTargets:true,escapeFocus:true,closeOnNavigation:true});
  }
  await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',checks,motion:'Panel CSS, transition and event handlers preserved.'},null,2));
 console.log('Mobile PASS: ID/EN, 320/390px, links, touch targets, Escape focus and navigation close.');
}finally{await browser.close();}
