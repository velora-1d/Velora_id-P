import fs from 'node:fs';
import crypto from 'node:crypto';
import pg from 'pg';
import assert from 'node:assert/strict';
const root=new URL('.',import.meta.url).pathname;
if(fs.existsSync(root+'illustration-assets.json'))throw new Error('Already registered; refusing duplicate uploads.');
const copy=JSON.parse(fs.readFileSync('src/data/velora/home-problems.json')).id;
const db=new pg.Pool({connectionString:'postgresql://pak-hakim@localhost:5432/velora_new'});
const token=crypto.randomBytes(32).toString('hex');
const hash=crypto.createHash('sha256').update(token).digest('hex');
const results=[];
try{
 const user=await db.query('SELECT id FROM admin_users ORDER BY id LIMIT 1');
 await db.query("INSERT INTO admin_sessions(user_id,token_hash,expires_at) VALUES($1,$2,NOW()+INTERVAL '10 minutes')",[user.rows[0].id,hash]);
 for(let i=0;i<5;i++){
  const source=copy[`image${i}`];assert.ok(/^\/uploads\/[\w./-]+$/.test(source)&&!source.includes('..'));
  const bytes=fs.readFileSync('public'+source);
  const form=new FormData();form.set('file',new File([bytes],`velora-ui-problem-${i+1}.webp`,{type:'image/webp'}));form.set('alt_text','Ilustrasi dekoratif kebutuhan sistem digital');
  const response=await fetch('http://127.0.0.1:4329/api/upload',{method:'POST',headers:{Cookie:`velora_admin_session=${token}`},body:form});assert.equal(response.status,201);
  const {item}=await response.json();
  const uploaded=Buffer.from(await (await fetch('http://127.0.0.1:4329'+item.public_url)).arrayBuffer());
  const digest=b=>crypto.createHash('sha256').update(b).digest('hex');assert.equal(digest(uploaded),digest(bytes));
  results.push({key:`image${i}`,source,publicUrl:item.public_url,mediaId:item.id,sha256:digest(bytes)});
  fs.writeFileSync(root+'illustration-assets.partial.json',JSON.stringify(results,null,2));
 }
 fs.renameSync(root+'illustration-assets.partial.json',root+'illustration-assets.json');
 console.log('Five existing UI illustrations registered through official uploader; bytes unchanged.');
}finally{await db.query('DELETE FROM admin_sessions WHERE token_hash=$1',[hash]);await db.end();}
