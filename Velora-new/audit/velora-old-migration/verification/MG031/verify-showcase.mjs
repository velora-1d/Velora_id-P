import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import pg from 'pg';
const root=new URL('.',import.meta.url).pathname;
const copy=JSON.parse(fs.readFileSync(root+'content.json')).content;
const paths=[...new Set(Object.entries(copy).filter(([key])=>key.startsWith('image')).map(([,value])=>value))];
const db=new pg.Pool({connectionString:'postgresql://pak-hakim@localhost:5432/velora_new'});
try{const result=await db.query('SELECT DISTINCT public_url FROM media_assets WHERE public_url=ANY($1::text[])',[paths]);assert.equal(result.rows.length,paths.length,'Showcase image missing media metadata');}finally{await db.end();}
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const results=[];
try{
 for(const viewport of [{width:1440,height:1000},{width:390,height:844},{width:844,height:390}]){
  const page=await browser.newPage({viewport,reducedMotion:'no-preference'});
  await page.goto('http://127.0.0.1:4329/en',{waitUntil:'networkidle'});
  await page.evaluate(()=>{const n=document.querySelector('.s03-marquee-box');scrollTo(0,n.getBoundingClientRect().top+scrollY-150);});
  await page.waitForTimeout(700);
  const box=page.locator('.s03-marquee-box');
  assert.equal(await box.locator('h2').innerText(),copy.heading);
  assert.ok(!(await box.innerText()).match(/Kaff|Dipercaya|BUMN|FMCG|Trusted|healthcare/i));
  const tracks=box.locator('.marquee-track');assert.equal(await tracks.count(),2);
  assert.equal(await box.locator('img').count(),76);
  for(let row=0;row<2;row++){
   const images=tracks.nth(row).locator('img');assert.equal(await images.count(),38);
   for(let i=0;i<38;i++){
    const index=row*19+i%19;
    assert.equal(await images.nth(i).getAttribute('src'),copy[`image${index}`]);
    assert.equal(await images.nth(i).getAttribute('alt'),i<19?copy[`alt${index}`]:'');
   }
  }
  for(const path of paths)assert.equal((await page.request.get('http://127.0.0.1:4329'+path)).status(),200);
  const before=await tracks.evaluateAll(nodes=>nodes.map(n=>({transform:getComputedStyle(n).transform,duration:getComputedStyle(n).animationDuration,direction:getComputedStyle(n).animationDirection})));
  await page.waitForTimeout(350);
  const after=await tracks.evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n).transform));
  assert.ok(before.every((s,i)=>s.duration==='70s'&&s.transform!==after[i]));
  assert.equal(before[1].direction,'reverse');
  await box.screenshot({path:root+`s03-track-${viewport.width}.png`});
  results.push({viewport,before,after});await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',results,media:{uniqueRegisteredImages:paths.length,slots:76,source:'Old project covers, duplicate tracks retained; showcase labels replace endorsement claims.'},scope:'Logo/showcase track only; case cards remain subsequent tasks.'},null,2));
 console.log('S03 track EN PASS: 76 slots, 18 registered source images, 70s/reverse animation, 3 viewports.');
}finally{await browser.close();}
