import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=new URL('.',import.meta.url).pathname;
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const results=[];
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 for(const route of ['/','/en']){
  await page.goto('http://127.0.0.1:4329'+route,{waitUntil:'networkidle'});
  const button=page.locator('.site-nav-trigger');
  await button.hover();
  const links=page.locator('.site-dropdown-link');
  assert.equal(await links.count(),7);
  const entries=await links.evaluateAll(nodes=>nodes.map(n=>({href:n.getAttribute('href'),label:n.textContent.trim(),icons:n.querySelectorAll('svg').length})));
  assert.ok(entries.every(e=>e.icons===1));
  assert.ok(entries.every(e=>!/(Instagram|TikTok|Agency|Campaign|KOL)/i.test(e.label)));
  for(const entry of entries){
   const response=await page.request.get('http://127.0.0.1:4329'+entry.href);
   assert.equal(response.status(),200,entry.href);
  }
  await button.focus();
  assert.equal(await page.locator('.site-dropdown-panel').isVisible(),true);
  await page.screenshot({path:root+(route==='/en'?'en':'id')+'-dropdown.png'});
  results.push({route,entries});
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',results,limitation:'Service destinations bridge current new template; body rebranding remains M3. Desktop/mobile content are verified separately. Header CSS/motion unchanged.'},null,2));
 console.log('Dropdown PASS: 7 IT entries per language, 14 destinations HTTP 200, icons, hover/focus.');
}finally{await browser.close();}
