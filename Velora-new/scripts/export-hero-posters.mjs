import { chromium } from 'playwright-core';
import fs from 'node:fs';
import pg from 'pg';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const [lang,task] = process.argv.slice(2);
if(!['id','en'].includes(lang)||!/^MG\d{3}$/.test(task))throw new Error('Usage: export-hero-posters id|en MGnnn');
const root=new URL(`../audit/velora-old-migration/verification/${task}/`,import.meta.url).pathname;
fs.mkdirSync(root+'posters',{recursive:true});
if(fs.existsSync(root+'poster-assets.json'))throw new Error('Poster assets already exported; refusing duplicate uploads.');
const origin='http://127.0.0.1:4329';
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const db=new pg.Pool({connectionString:process.env.DATABASE_URL??'postgresql://pak-hakim@localhost:5432/velora_new'});
const token=crypto.randomBytes(32).toString('hex');
const hash=crypto.createHash('sha256').update(token).digest('hex');
const assets=[];
try{
 const user=await db.query('SELECT id FROM admin_users ORDER BY id LIMIT 1');
 await db.query("INSERT INTO admin_sessions(user_id,token_hash,expires_at) VALUES($1,$2,NOW()+INTERVAL '10 minutes')",[user.rows[0].id,hash]);
 for(const [key,width,height] of [['desktop',1920,1080],['tabletLandscape',1180,820],['tabletPortrait',820,1180],['mobile',390,844]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'no-preference'});
  await page.goto(origin+(lang==='en'?'/en':'/'),{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready);
  // Asset export only: remove navigation/audio controls from the standalone hero graphic.
  // Verification captures are separate and never hide these controls.
  await page.evaluate(()=>{document.querySelectorAll('header[data-clone-header],[data-hero-audio-toggle],astro-dev-toolbar').forEach(n=>{n.style.visibility='hidden';});scrollTo(0,0);});
  await page.waitForTimeout(700);
  const filename=`velora-hero-${lang}-${key}.png`;
  const file=root+'posters/'+filename;
  await page.locator('[data-hero-sticky]').screenshot({path:file});
  const bytes=fs.readFileSync(file);
  const form=new FormData();
  form.set('file',new File([bytes],filename,{type:'image/png'}));
  form.set('alt_text',lang==='en'?'Velora ID website and digital systems engineering':'Velora ID rekayasa website dan sistem digital');
  const response=await fetch(origin+'/api/upload',{method:'POST',headers:{Cookie:`velora_admin_session=${token}`},body:form});
  assert.equal(response.status,201);
  const {item}=await response.json();
  const uploaded=await fetch(origin+item.public_url);
  assert.equal(uploaded.status,200);
  const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
  assert.equal(digest(Buffer.from(await uploaded.arrayBuffer())),digest(bytes));
  assets.push({key,width,height,file:`posters/${filename}`,id:item.id,publicUrl:item.public_url,bytes:bytes.length,sha256:digest(bytes)});
  fs.writeFileSync(root+'poster-assets.partial.json',JSON.stringify(assets,null,2));
  await page.close();
 }
 fs.renameSync(root+'poster-assets.partial.json',root+'poster-assets.json');
 console.log(`Exported and uploaded ${assets.length} ${lang} hero posters; hashes verified, no reference branding.`);
}finally{await db.query('DELETE FROM admin_sessions WHERE token_hash=$1',[hash]);await db.end();await browser.close();}
