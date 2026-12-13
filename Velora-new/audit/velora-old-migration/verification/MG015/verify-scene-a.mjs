import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
const root=new URL('.',import.meta.url).pathname;
const before=execFileSync('tar',['-xOzf',new URL('../MG001/new-source-before-migration.tar.gz',import.meta.url).pathname,'src/components/clone/pages/home/S01-A.astro'],{encoding:'utf8'});
const current=fs.readFileSync('src/components/clone/pages/home/S01-A.astro','utf8');
assert.equal(current.slice(current.indexOf('<script>')),before.slice(before.indexOf('<script>')),'Animation source changed');
const content=JSON.parse(fs.readFileSync(root+'content.json')).content;
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const results=[];
try{
 for(const viewport of [{width:1440,height:1000},{width:390,height:844},{width:844,height:390}]){
  const page=await browser.newPage({viewport});
  await page.goto('http://127.0.0.1:4329/en',{waitUntil:'networkidle'});
  const scene=page.locator('[data-hero-scene-a]');
  const text=await scene.textContent();
  for(const value of Object.values(content)) assert.ok(text.includes(value),value);
  assert.ok(!text.includes('99.9%'));
  assert.equal(await scene.locator('[data-tile]').count(),7);
  const states=[];
  for(const frame of [0,28,56,72]){
   await page.evaluate(frame=>{const h=document.querySelector('[data-hero-section]');scrollTo({top:h.offsetTop+frame/449*(h.offsetHeight-innerHeight),behavior:'instant'});},frame);
   await page.waitForTimeout(850);
   const actual=Number(await page.locator('[data-hero-section]').getAttribute('data-hero-frame'));
   assert.ok(Math.abs(actual-frame)<2,`Frame ${frame} got ${actual}`);
   const transform=await scene.locator('[data-tile="0"]').evaluate(n=>n.style.transform);
   states.push({frame,actual,transform});
   await page.screenshot({path:root+`scene-a-${viewport.width}-${frame}.png`});
  }
  results.push({viewport,states});
  await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',results,animationScriptUnchanged:true,sourceClaims:'Stats carried from old fallback, not independently verified; unsupported 99.9% SLA removed. CMS localized content persisted; EN labels translated; ID data retained.'},null,2));
 console.log('Scene A EN PASS: source content, 7 tiles, original animation code, 3 viewports × 4 actual scroll checkpoints.');
}finally{await browser.close();}
