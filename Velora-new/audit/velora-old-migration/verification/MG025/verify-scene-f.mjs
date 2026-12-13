import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
const root=new URL('.',import.meta.url).pathname;
const original=execFileSync('tar',['-xOzf',new URL('../MG001/new-source-before-migration.tar.gz',import.meta.url).pathname,'src/components/clone/pages/home/S01-F.astro'],{encoding:'utf8'});
const current=fs.readFileSync('src/components/clone/pages/home/S01-F.astro','utf8');
const script=s=>s.slice(s.indexOf('<script>'));
assert.equal(script(current).replace("        if (sceneF.dataset.branded === 'true') ctaWrap.inert = btnsIn <= 0.5;\n",''),script(original));
const particles=s=>s.slice(s.indexOf('const particles ='),s.indexOf('\n---',s.indexOf('const particles =')));
assert.equal(particles(current),particles(original));
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const results=[];
try{
 for(const viewport of [{width:1440,height:1000},{width:390,height:844},{width:844,height:390}]){
  const page=await browser.newPage({viewport});
  await page.goto('http://127.0.0.1:4329/en',{waitUntil:'networkidle'});
  const scene=page.locator('[data-hero-scene-f]');
  assert.equal(await scene.locator('[data-f-confetti]').count(),46);
  assert.ok(!(await scene.textContent()).includes('campaign'));
  const links=scene.locator('.hero-f-btn');
  assert.equal(await links.first().getAttribute('href'),'https://wa.me/6285117776596');
  assert.equal(await scene.locator('[data-f-logo] img').getAttribute('alt'),'Velora ID');
  const states=[];
  for(const frame of [390,410,430,449]){
   await page.evaluate(frame=>{const h=document.querySelector('[data-hero-section]');scrollTo({top:h.offsetTop+frame/449*(h.offsetHeight-innerHeight),behavior:'instant'});},frame);
   await page.waitForTimeout(850);
   const actual=Number(await page.locator('[data-hero-section]').getAttribute('data-hero-frame'));
   assert.ok(Math.abs(actual-frame)<2);
   const inert=await scene.locator('[data-f-cta]').evaluate(n=>n.inert);
   assert.equal(inert,frame<449);
   const focused=await links.first().evaluate(n=>{n.focus();return document.activeElement===n;});
   assert.equal(focused,!inert);
   states.push({frame,actual,inert,score:await scene.locator('[data-f-score]').textContent()});
   await page.screenshot({path:root+`scene-f-${viewport.width}-${frame}.png`});
  }
  const wordmark=await scene.locator('[data-f-logo]').boundingBox();
  assert.ok(wordmark.height<wordmark.width/2,'Logo no longer has a wordmark proportion');
  results.push({viewport,states});
  await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',results,animation:'Original progress, check, 46-particle physics, CTA timing unchanged. Only native inert gate added for keyboard parity with pointer gate.',brand:'Approved WhatsApp/logo, blue-orange palette, old IT consultation intent. No external dispatch.'},null,2));
 console.log('Scene F EN PASS: approved logo/contact, 46 particles, original animation, keyboard/pointer gate, 12 checkpoints.');
}finally{await browser.close();}
