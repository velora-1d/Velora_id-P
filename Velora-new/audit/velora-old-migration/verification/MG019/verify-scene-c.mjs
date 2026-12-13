import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
const root=new URL('.',import.meta.url).pathname;
const before=execFileSync('tar',['-xOzf',new URL('../MG001/new-source-before-migration.tar.gz',import.meta.url).pathname,'src/components/clone/pages/home/S01-C.astro'],{encoding:'utf8'});
const current=fs.readFileSync('src/components/clone/pages/home/S01-C.astro','utf8');
assert.equal(current.slice(current.indexOf('<script>')),before.slice(before.indexOf('<script>')));
const copy=JSON.parse(fs.readFileSync(root+'content.json')).content;
const media=JSON.parse(fs.readFileSync(new URL('../../media-manifest.json',import.meta.url)));
for(const [key,value] of Object.entries(copy)){
 if(!key.startsWith('image'))continue;
 const entry=media.find(m=>m.target.endsWith('public'+value));
 assert.ok(entry,value);
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync('public'+value)).digest('hex'),entry.sha256);
}
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const results=[];
try{
 for(const viewport of [{width:1440,height:1000},{width:390,height:844},{width:844,height:390}]){
  const page=await browser.newPage({viewport});
  await page.goto('http://127.0.0.1:4329/en',{waitUntil:'networkidle'});
  const scene=page.locator('[data-hero-scene-c]');
  const cards=scene.locator('[data-c-card]');
  assert.equal(await cards.count(),20);
  for(let i=0;i<20;i++){
   const image=cards.nth(i).locator('img');
   assert.equal(await image.getAttribute('src'),copy[`image${i}`]);
   assert.equal(await image.getAttribute('alt'),copy[`alt${i}`]);
   assert.ok(await image.evaluate(n=>n.complete&&n.naturalWidth>0));
  }
  const states=[];
  for(const frame of [150,175,200,225]){
   await page.evaluate(frame=>{const h=document.querySelector('[data-hero-section]');scrollTo({top:h.offsetTop+frame/449*(h.offsetHeight-innerHeight),behavior:'instant'});},frame);
   await page.waitForTimeout(850);
   const actual=Number(await page.locator('[data-hero-section]').getAttribute('data-hero-frame'));
   assert.ok(Math.abs(actual-frame)<2);
   states.push({frame,actual,opacity:await scene.evaluate(n=>n.style.opacity)});
   await page.screenshot({path:root+`scene-c-${viewport.width}-${frame}.png`});
  }
  results.push({viewport,states});
  await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',results,media:'20 panels; 18 original source images including secondary JBR. Source SHA256 matched.',animation:'Original script unchanged, retaining mixed portrait/square shapes and tunnel lifecycle.'},null,2));
 console.log('Scene C EN PASS: 20 loaded panels, original image hashes, unchanged tunnel animation, 12 scroll checkpoints.');
}finally{await browser.close();}
