import { validateHeroContent } from '../../../../src/lib/velora/hero-validation.ts';
import assert from 'node:assert/strict';
import pg from 'pg';
import crypto from 'node:crypto';
import fs from 'node:fs';
const root=new URL('.',import.meta.url).pathname;
const db=new pg.Pool({connectionString:'postgresql://pak-hakim@localhost:5432/velora_new'});
const token=crypto.randomBytes(32).toString('hex');
const hash=crypto.createHash('sha256').update(token).digest('hex');
const headers={Cookie:`velora_admin_session=${token}`,'Content-Type':'application/json'};
try{
 const user=await db.query('SELECT id FROM admin_users ORDER BY id LIMIT 1');
 await db.query("INSERT INTO admin_sessions(user_id,token_hash,expires_at) VALUES($1,$2,NOW()+INTERVAL '10 minutes')",[user.rows[0].id,hash]);
 const before=(await db.query("SELECT * FROM page_sections WHERE menu_key='home' AND section_key='S01-hero'")).rows[0];
 validateHeroContent(before.content_json);
 const changes=[['target0','NaN'],['target0','-1'],['target0','1000000000000'],['decimals0','3'],['decimals0','0.5'],['headingAccent',[]],['subtitle','']];
 for(const [key,value] of changes){
  const body=structuredClone(before);
  body.content_json.id.sceneD[key]=value;
  assert.throws(()=>validateHeroContent(body.content_json));
  const response=await fetch('http://127.0.0.1:4329/api/admin/sections',{method:'PATCH',headers,body:JSON.stringify(body)});
  assert.equal(response.status,400,`${key} accepted invalid input`);
 }
 const invalidImage=structuredClone(before);
 invalidImage.content_json.id.sceneC.image0='/uploads/../private';
 assert.throws(()=>validateHeroContent(invalidImage.content_json));
 assert.equal((await fetch('http://127.0.0.1:4329/api/admin/sections',{method:'PATCH',headers,body:JSON.stringify(invalidImage)})).status,400);
 assert.deepEqual((await db.query('SELECT * FROM page_sections WHERE id=$1',[before.id])).rows[0],before);
 fs.writeFileSync(root+'validation-result.json',JSON.stringify({status:'PASS',cases:changes.length+1,invalidStatus:400,dbUnchanged:true,validExistingHeroAccepted:true},null,2));
 console.log('Hero boundary validation PASS: valid source data; 8 invalid cases rejected 400; DB unchanged.');
}finally{await db.query('DELETE FROM admin_sessions WHERE token_hash=$1',[hash]);await db.end();}
