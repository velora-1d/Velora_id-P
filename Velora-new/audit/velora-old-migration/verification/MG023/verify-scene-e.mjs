import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
const root=new URL('.',import.meta.url).pathname;
const original=execFileSync('tar',['-xOzf',new URL('../MG001/new-source-before-migration.tar.gz',import.meta.url).pathname,'src/components/clone/pages/home/S01-E.astro'],{encoding:'utf8'});
const current=fs.readFileSync('src/components/clone/pages/home/S01-E.astro','utf8');
const render=s=>s.slice(s.indexOf('    const renderSceneE'),s.indexOf("    hero.addEventListener('hero:frame'"));
assert.equal(render(current),render(original));
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const results=[];
try{
 for(const viewport of [{width:1440,height:1000},{width:390,height:844},{width:844,height:390}]){
  const page=await browser.newPage({viewport});
  await page.goto('http://127.0.0.1:4329/en',{waitUntil:'networkidle'});
  const scene=page.locator('[data-hero-scene-e]');
  const text=await scene.textContent();
  assert.ok(text.includes('17 selected projects'));
  assert.ok(!/Priscilla|Wings Group|Racika Falah|Revenue|Google Ads|Top Brand|Organic|300\+/.test(text));
  const images=await scene.locator('img').evaluateAll(nodes=>nodes.map(n=>({src:n.getAttribute('src'),alt:n.alt,loaded:n.complete&&n.naturalWidth>0})));
  assert.equal(images.length,48);
  assert.ok(images.every(i=>i.loaded&&i.src.startsWith('/uploads/velora/portfolio/')&&i.alt.startsWith('Project showcase:')));
  const states=[];
  for(const frame of [330,350,370,385]){
   await page.evaluate(frame=>{const h=document.querySelector('[data-hero-section]');scrollTo({top:h.offsetTop+frame/449*(h.offsetHeight-innerHeight),behavior:'instant'});},frame);
   await page.waitForTimeout(850);
   const actual=Number(await page.locator('[data-hero-section]').getAttribute('data-hero-frame'));
   assert.ok(Math.abs(actual-frame)<2);
   const values=await scene.locator('[data-e-val]').allTextContents();
   if(frame>=370)assert.deepEqual(values,['17','16','3']);
   states.push({frame,actual,values,strip1:await scene.locator('[data-e-strip-1]').evaluate(n=>n.style.transform),strip2:await scene.locator('[data-e-strip-2]').evaluate(n=>n.style.transform)});
   await page.screenshot({path:root+`scene-e-${viewport.width}-${frame}.png`});
  }
  results.push({viewport,states});
  await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',results,animation:'Original renderSceneE byte-identical; source counts replace ad performance metrics.',media:'Two duplicated 12-project tracks; covers presented as project showcase, not client logos or endorsements.'},null,2));
 console.log('Scene E EN PASS: 17/16/3 source counts, 48 showcase images, original counter/track animation, 12 checkpoints.');
}finally{await browser.close();}
