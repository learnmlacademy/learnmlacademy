import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {migrateProjectParagraphs} from '../scripts/project-paragraph-corrections.mjs';
import {comparePageContent} from '../scripts/preservation-engine.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const manifest=read('quality/content-preservation/manifest.json');
const corrections=read('quality/content-preservation/project-paragraph-corrections.json');
test('only the listed project paragraphs migrate, with all other baseline requirements retained',()=>{
 assert.equal(Object.keys(corrections).length,11);
 assert.equal(Object.values(corrections).flat().length,43);
 for(const [route,rows] of Object.entries(corrections)){
   assert.ok(route==='/'||route==='/projects'||route.startsWith('/projects/'));
   const base=manifest.pages[route], revised=migrateProjectParagraphs(base,route,corrections);
   assert.equal(revised.paragraphs.length,base.paragraphs.length);
   assert.deepEqual({...revised,paragraphs:base.paragraphs},base);
   for(const {from,to} of rows){
     assert.ok(base.paragraphs.some(p=>p.text===from&&p.count===1));
     assert.ok(revised.paragraphs.some(p=>p.text===to&&p.count===1));
     assert.ok(!revised.paragraphs.some(p=>p.text===from));
   }
   const synthetic={...revised,normalizedText:''};
   assert.equal(comparePageContent(synthetic,revised,route).length,0);
   const missing={...synthetic,paragraphs:synthetic.paragraphs.filter(p=>p.text!==rows[0].to)};
   assert.ok(comparePageContent(missing,revised,route).some(v=>v.includes('paragraph')));
 }
 assert.equal(migrateProjectParagraphs(manifest.pages['/learn/knn'],'/learn/knn',corrections),manifest.pages['/learn/knn']);
 assert.throws(()=>migrateProjectParagraphs({paragraphs:[]},'/',corrections));
});
