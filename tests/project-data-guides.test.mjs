import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
const root=new URL('../',import.meta.url);
const source=readFileSync(new URL('src/data/projectDataGuides.ts',root),'utf8').trim();
const prefix='export const projectDataGuides = ',suffix=' as const;';
assert.ok(source.startsWith(prefix)&&source.endsWith(suffix));
const guides=JSON.parse(source.slice(prefix.length,-suffix.length));
const manifest=JSON.parse(readFileSync(new URL('public/project-starters/manifest.json',root),'utf8'));
test('all 12 projects have data dictionaries and execution walkthroughs',()=>{
 assert.deepEqual(Object.keys(guides).sort(),manifest.map(p=>p.project).sort());
 for(const [id,g] of Object.entries(guides)){
   assert.ok(g.source.length>25&&g.example.length>25,id);
   assert.ok(g.fields.length>=4&&g.functions.length>=5&&g.checkpoints.length>=4,id);
   assert.equal(new Set(g.fields.map(f=>f.name)).size,g.fields.length,id);
   for(const f of g.fields) for(const key of ['name','type','meaning']) assert.ok(f[key].trim(),id+' '+key);
   for(const f of g.functions) for(const key of ['name','input','operation','output']) assert.ok(f[key].trim(),id+' '+key);
   for(const c of g.checkpoints) assert.ok(c.length===3&&c.every(s=>s.trim()),id);
 }
 assert.equal(Object.values(guides).reduce((s,g)=>s+g.fields.length,0),93);
 assert.equal(Object.values(guides).reduce((s,g)=>s+g.functions.length,0),71);
 assert.equal(Object.values(guides).reduce((s,g)=>s+g.checkpoints.length,0),48);
});
