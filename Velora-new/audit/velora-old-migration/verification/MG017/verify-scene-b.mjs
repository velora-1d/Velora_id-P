import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
const root=new URL('.',import.meta.url).pathname;
const before=execFileSync('tar',['-xOzf',new URL('../MG001/new-source-before-migration.tar.gz',import.meta.url).pathname,'src/components/clone/pages/home/S01-B.astro'],{encoding:'utf8'});
const current=fs.readFileSync('src/components/clone/pages/home/S01-B.astro','utf8');
assert.equal(current.slice(current.indexOf('<script>')),before.slice(before.indexOf('<script>')));
const content=JSON.parse(fs.readFileSync(root+'content.json')).content;
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const results=[];
try{
 for(const viewport of [{width:1440,height:1000},{width:390,height:844},{width:844,height:390}]){
  const page=await browser.newPage({viewport});
  await page.goto('http://127.0.0.1:4329/en',{waitUntil:'networkidle'});
  const scene=page.locator('[data-hero-scene-b]');
  const text=(await scene.textContent()).replaceAll('\u00a0',' ');
  for(const value of Object.values(content)) assert.ok(text.includes(value),value);
  assert.equal(await scene.locator('[data-b-w1]').count(),3);
  assert.equal(await scene.locator('[data-b-w2]').count(),2);
  const states=[];
  for(const frame of [80,100,125,145]){
   await page.evaluate(frame=>{const h=document.querySelector('[data-hero-section]');scrollTo({top:h.offsetTop+frame/449*(h.offsetHeight-innerHeight),behavior:'instant'});},frame);
   await page.waitForTimeout(850);
   const actual=Number(await page.locator('[data-hero-section]').getAttribute('data-hero-frame'));
   assert.ok(Math.abs(actual-frame)<2);
   states.push({frame,actual,opacity:await scene.evaluate(n=>n.style.opacity)});
   await page.screenshot({path:root+`scene-b-${viewport.width}-${frame}.png`});
  }
  results.push({viewport,states});
  await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',results,animationScriptUnchanged:true,content:'Editorial adaptation of old IT scope, not verbatim export.'},null,2));
 console.log('Scene B EN PASS: 3+2 staggered words, source-derived IT copy, original animation, 12 scroll checkpoints.');
}finally{await browser.close();}
