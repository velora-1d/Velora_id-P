import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
const root=new URL('.',import.meta.url).pathname;
const assets=JSON.parse(fs.readFileSync(root+'poster-assets.json'));
const copy=JSON.parse(fs.readFileSync(root+'content.json')).content;
const original=execFileSync('tar',['-xOzf',new URL('../MG001/new-source-before-migration.tar.gz',import.meta.url).pathname,'src/components/clone/pages/home/S01-audio.astro'],{encoding:'utf8'});
const current=fs.readFileSync('src/components/clone/pages/home/S01-audio.astro','utf8');
assert.equal(current.slice(current.indexOf('<script>')),original.slice(original.indexOf('<script>')));
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const results=[];
try{
 for(const motion of ['no-preference','reduce'])for(const asset of assets){
  const viewport={width:asset.width,height:asset.height};
  const page=await browser.newPage({viewport,reducedMotion:motion});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4329/en',{waitUntil:'networkidle'});
  await page.waitForTimeout(700);
  assert.equal(await page.locator('#hero-title').textContent(),copy.srTitle);
  const poster=page.locator('.hero-poster');
  assert.equal(await poster.getAttribute('alt'),copy.posterAlt);
  assert.ok((await poster.evaluate(n=>n.currentSrc)).endsWith(asset.publicUrl));
  assert.ok(await poster.evaluate(n=>n.complete&&n.naturalWidth>0));
  assert.equal(await page.locator('.hero-picture').evaluate(n=>getComputedStyle(n).opacity),motion==='reduce'?'1':'0');
  const sound=page.locator('[data-hero-audio-toggle]');
  assert.equal(await sound.isVisible(),motion!=='reduce');
  if(motion==='reduce'){
   const displays=await page.locator('[data-hero-stage] > div').evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n).display));
   assert.ok(displays.every(d=>d==='none'));
  }else{
   assert.ok((await sound.boundingBox()).height>=44);
   assert.equal(await sound.getAttribute('aria-pressed'),'false');
   await sound.click();assert.equal(await sound.getAttribute('aria-pressed'),'true');
   assert.equal(await sound.getAttribute('aria-label'),copy.labelActive);
   await sound.click();assert.equal(await sound.getAttribute('aria-pressed'),'false');
  }
  await page.screenshot({path:root+`hero-${asset.key}-${motion}.png`});
  await page.evaluate(()=>{const h=document.querySelector('[data-hero-section]');scrollTo(0,(h.offsetHeight-innerHeight)/2);});
  await page.waitForTimeout(700);
  assert.equal(await page.locator('[data-clone-header]').evaluate(n=>n.inert),true);
  if(motion==='reduce')assert.equal(await page.locator('.hero-picture').evaluate(n=>getComputedStyle(n).opacity),'1');
  await page.evaluate(()=>{window.dispatchEvent(new Event('resize'));scrollTo(0,0);});
  await page.waitForTimeout(700);
  assert.equal(await page.locator('[data-clone-header]').evaluate(n=>n.inert),false);
  assert.deepEqual(errors,[]);
  results.push({viewport,motion,poster:asset.publicUrl,correctResponsiveSource:true,noPageErrors:true});
  await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',results,audio:'Original nonverbal synthesis/cues unchanged. Opt-in/mute UI tested; not audibly reviewed.',poster:'Four official uploads; responsive sources/static reduced-motion verified. Asset exports omit navigation/audio; QA screenshots include actual UI.',keyboard:'Pinned hidden header inert; visible header restored. CTA gate tested in MG024/25.',resize:'Four ratios and resize-event lifecycle checked; no physical window resize claimed.'},null,2));
 console.log('Hero EN accessibility PASS: 4 ratios × 2 motion modes, text/alt, audio, header inert, no pageerrors.');
}finally{await browser.close();}
