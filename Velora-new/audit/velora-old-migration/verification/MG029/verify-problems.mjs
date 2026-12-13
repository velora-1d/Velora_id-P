import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const root=new URL('.',import.meta.url).pathname;
const copy=JSON.parse(fs.readFileSync(root+'content.json')).content;
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const results=[];
try{
 for(const viewport of [{width:1440,height:1000},{width:390,height:844},{width:844,height:390}]){
  const page=await browser.newPage({viewport});
  await page.goto('http://127.0.0.1:4329/en',{waitUntil:'networkidle'});
  await page.evaluate(()=>document.querySelector('.s02-section').scrollIntoView({block:'start',behavior:'instant'}));
  await page.waitForTimeout(700);
  const section=page.locator('.s02-section');
  const cards=section.locator('.s02-card');
  assert.equal(await cards.count(),5);
  assert.ok((await section.textContent()).includes(copy.accent));
  assert.ok(!/Instagram|TikTok|15 juta|social media|content pillar/.test(await section.textContent()));
  const rows=[];
  for(let i=0;i<5;i++){
   const card=cards.nth(i);
   assert.equal(await card.locator('h3').innerText(),copy[`title${i}`]);
   assert.equal(await card.locator('p').innerText(),copy[`desc${i}`]);
   assert.equal(await card.locator('img').getAttribute('src'),copy[`image${i}`]);
   assert.ok(await card.locator('img').evaluate(n=>n.complete&&n.naturalWidth>0));
   assert.equal(await card.locator('img').evaluate(n=>getComputedStyle(n).filter),'grayscale(1)');
   rows.push({class:await card.getAttribute('class'),box:await card.boundingBox()});
  }
  assert.equal(await section.locator('.s02-bars').count(),1);
  assert.equal(await section.locator('.s02-bar').count(),5);
  if(viewport.width===1440){assert.equal(rows[0].box.y,rows[1].box.y);assert.equal(rows[1].box.y,rows[2].box.y);assert.ok(rows[3].box.width>rows[4].box.width*1.8);}
  else if(viewport.width===390)assert.ok(rows[1].box.y>rows[0].box.y);
  await section.screenshot({path:root+`s02-${viewport.width}.png`});
  results.push({viewport,cards:rows});
  await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',results,source:'Editorial adaptation of old service scope; no unsupported costs/performance claims.',design:'Five-card grid/spans, glass, imagery shapes and static bars retained. Existing illustrations shown neutrally to remove purple; original media files untouched. No new animation.'},null,2));
 console.log('S02 EN PASS: 5 IT problem cards, original grid/spans/static bars, neutral illustrations, 3 viewports.');
}finally{await browser.close();}
