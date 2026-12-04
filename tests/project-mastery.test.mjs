import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {test} from 'node:test';
const root=new URL('../',import.meta.url);
const source=readFileSync(new URL('src/data/projectMastery.ts',root),'utf8').trim();
const prefix='export const projectMastery = ',suffix=' as const;';
assert.ok(source.startsWith(prefix)&&source.endsWith(suffix));
const labs=JSON.parse(source.slice(prefix.length,-suffix.length));
const manifest=JSON.parse(readFileSync(new URL('public/project-starters/manifest.json',root),'utf8'));
test('every project has mastery activities, interview answers and existing evidence',()=>{
 assert.deepEqual(Object.keys(labs).sort(),manifest.map(p=>p.project).sort());
 for(const [id,lab] of Object.entries(labs)){
   assert.equal(lab.assignments.length,2,id);
   assert.equal(lab.interviews.length,3,id);
   assert.equal(lab.deploy.length,3,id);
   for(const entry of lab.assignments)assert.ok(entry.length===3&&entry.every(t=>typeof t==='string'&&t.trim().length>0),id);
   for(const entry of lab.interviews)assert.ok(entry.length===2&&entry.every(t=>typeof t==='string'&&t.trim().length>0),id);
   assert.ok(lab.deploy.every(t=>typeof t==='string'&&t.trim().length>0),id);
   assert.ok(/^[a-z0-9-]+\/[a-zA-Z0-9_-]+\.png$/.test(lab.evidence[0]),id);
   assert.ok(statSync(new URL('public/project-handbooks/'+lab.evidence[0],root)).size>0,id);
   assert.ok(lab.evidence[1].includes('Existing genuine'),id);
 }
});
