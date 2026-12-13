import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
const root=new URL('.',import.meta.url).pathname;
const original=execFileSync('tar',['-xOzf',new URL('../MG001/new-source-before-migration.tar.gz',import.meta.url).pathname,'src/components/clone/pages/home/S01-D.astro'],{encoding:'utf8'});
const current=fs.readFileSync('src/components/clone/pages/home/S01-D.astro','utf8');
const render=s=>s.slice(s.indexOf('    const renderSceneD'),s.indexOf("    hero.addEventListener('hero:frame'"));
const normalized=render(current)
 .replace("toLocaleString(isEn ? 'en-US' : 'id-ID',","toLocaleString('id-ID',")
 .replace("${sceneD.dataset.done ?? (isEn ? 'done' : 'selesai')}","${isEn ? 'done' : 'selesai'}")
 .replace("status0.textContent = approved ? (sceneD.dataset.approved ?? 'Approved ✓') : (sceneD.dataset.review ?? (isEn ? 'Needs Review' : 'Butuh Review'));", "status0.textContent = approved ? 'Approved ✓' : isEn ? 'Needs Review' : 'Butuh Review';");
assert.equal(normalized,render(original),'Timing, cursor, progress, chart or layout code changed');
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const results=[];
try{
 for(const viewport of [{width:1440,height:1000},{width:390,height:844},{width:844,height:390}]){
  const page=await browser.newPage({viewport});
  await page.goto('http://127.0.0.1:4329/',{waitUntil:'networkidle'});
  const scene=page.locator('[data-hero-scene-d]');
  const text=await scene.textContent();
  assert.ok(text.includes('SPP & Keuangan'));
  assert.ok(text.includes('Angka contoh'));
  assert.ok(!/Kaff|Reach|Engagement|Reels|TikTok|campaign|followers/i.test(text));
  const states=[];
  for(const frame of [240,270,290,315]){
   await page.evaluate(frame=>{const h=document.querySelector('[data-hero-section]');scrollTo({top:h.offsetTop+frame/449*(h.offsetHeight-innerHeight),behavior:'instant'});},frame);
   await page.waitForTimeout(850);
   const actual=Number(await page.locator('[data-hero-section]').getAttribute('data-hero-frame'));
   assert.ok(Math.abs(actual-frame)<2);
   const values=await scene.locator('[data-d-kpi-val]').allTextContents();
   const status=await scene.locator('[data-d-status-0]').innerText();
   if(frame>=290){assert.deepEqual(values,['54,25','142','90,4%','0']);assert.equal(status,'Terverifikasi ✓');}
   else assert.equal(status,'Perlu verifikasi');
   states.push({frame,actual,values,status});
   await page.screenshot({path:root+`scene-d-${viewport.width}-${frame}.png`});
  }
  results.push({viewport,states});
  await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',results,animation:'Render timing/layout/cursor/chart/progress identical after normalizing two localized status expressions. Only KPI configuration and labels adapted.',claims:'Old SPP demo values, explicitly labelled as example; no real client revenue claims.'},null,2));
 console.log('Scene D ID PASS: source SPP demo, 12 checkpoints, correct counters/status; original timing/cursor/chart/progress.');
}finally{await browser.close();}
