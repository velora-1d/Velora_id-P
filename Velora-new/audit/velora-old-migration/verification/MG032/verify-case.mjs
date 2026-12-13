import { chromium } from '../../../../node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { validateHeroContent } from '../../../../src/lib/velora/hero-validation.ts';
const root=new URL('.',import.meta.url).pathname;
const copy=JSON.parse(fs.readFileSync(root+'content.json')).content;
assert.throws(()=>validateHeroContent({id:{case1:{href:'javascript:alert(1)'}}}));
assert.throws(()=>validateHeroContent({id:{case1:{href:'//example.invalid'}}}));
validateHeroContent({id:{case1:copy}});
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const results=[];
try{
 for(const viewport of [{width:1440,height:1000},{width:390,height:844},{width:844,height:390}]){
  const page=await browser.newPage({viewport});
  await page.goto('http://127.0.0.1:4329/',{waitUntil:'networkidle'});
  const cards=page.locator('.s03-case-card');assert.equal(await cards.count(),3);
  const card=cards.nth(0);
  await card.evaluate(n=>scrollTo(0,n.getBoundingClientRect().top+scrollY-140));
  await page.waitForTimeout(500);
  assert.equal(await card.locator('h3').innerText(),copy.title);
  assert.equal(await card.locator('.s03-case-tag').textContent(),copy.tag);
  assert.equal(await card.locator('.s03-case-metric').innerText(),copy.metric);
  assert.equal(await card.locator('.s03-case-desc').innerText(),copy.desc);
  assert.equal(await card.locator('img').getAttribute('src'),copy.image0);
  assert.ok(await card.locator('img').evaluate(n=>n.complete&&n.naturalWidth>0));
  assert.equal(await card.locator('a').getAttribute('href'),copy.href);
  assert.ok(!(await card.innerText()).includes('10M'));
  const detail=await page.context().newPage();
  const response=await detail.goto('http://127.0.0.1:4329'+copy.href,{waitUntil:'networkidle'});
  assert.equal(response.status(),200);assert.ok(detail.url().endsWith(copy.href));
  assert.equal(await detail.locator('h1').first().innerText(),copy.alt0);
  await detail.close();
  await card.screenshot({path:root+`case-1-${viewport.width}.png`});
  assert.equal(await cards.nth(1).locator('h3').innerText(),'Parfumlaundry');
  assert.equal(await cards.nth(2).locator('h3').innerText(),'Wings Group');
  results.push({viewport,title:copy.title,detail:copy.href,correctRecord:true});await page.close();
 }
 fs.writeFileSync(root+'RESULT.json',JSON.stringify({status:'PASS',results,source:'JBR old portfolio category, cover and feature summary; title shortened from source title. No performance metrics invented.',linkSafety:'Only internal page paths accepted; javascript and protocol-relative rejected.',scope:'Only first case migrated; next two remain pending their serial tasks.'},null,2));
 console.log('Case 1 ID PASS: source JBR fields/image, correct detail record, safe internal link, 3 viewports.');
}finally{await browser.close();}
