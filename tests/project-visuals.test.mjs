import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {projectVisuals,calculateProjectVisual} from '../src/data/projectVisuals.mjs';
const manifest=JSON.parse(readFileSync(new URL('../public/project-starters/manifest.json',import.meta.url),'utf8'));
const expected={
 'titanic-survival':[1/(1+Math.exp(-1))],
 'house-price':[40000/3,Math.sqrt(600000000/3)],
 'credit-card-fraud':[1,1,1,3,.5,.5],
 'customer-segmentation':[2,1.5,8.5],
 'retail-forecasting':[150,100,120],
 'movie-recommender':[.58],
 'disaster-tweets':[1+Math.log(2),1+Math.log(11/3),(1+Math.log(2))*(1+Math.log(11/3))],
 'digit-recognizer':[-1,0],
 'ai-content-creator':[4.1],
 'pdf-rag':[6,3],
 'ai-research-assistant':[2,1],
 'model-to-production':[.7,1],
};
const equalNumbers=(actual,wanted)=>{
 assert.equal(actual.length,wanted.length);
 actual.forEach((v,i)=>wanted[i]===null?assert.equal(v,null):assert.ok(typeof v==='number'&&Math.abs(v-wanted[i])<1e-8, v+' != '+wanted[i]));
};
test('all portfolio projects have interactive calculations',()=>{
 assert.deepEqual(Object.keys(projectVisuals).sort(),manifest.map(p=>p.project).sort());
});
for(const [id,lab] of Object.entries(projectVisuals)){
 test(id+' defaults and bounded inputs',()=>{
   equalNumbers(calculateProjectVisual(id,lab.controls.map(c=>c.initial)).numbers,expected[id]);
   const ranges=lab.controls.map(c=>[c.min,c.initial,c.max]);
   function verify(index,inputs){
     if(index<ranges.length){for(const value of ranges[index])verify(index+1,[...inputs,value]);return;}
     const result=calculateProjectVisual(id,inputs);
     assert.ok(result.lines.length>0);
     assert.ok(result.numbers.every(v=>v===null||Number.isFinite(v)));
     for(const bar of result.bars){assert.ok(Number.isFinite(bar.value)&&bar.value>=0&&bar.value<=bar.max+1e-9);}
     if(result.chunks){assert.equal(result.chunks[0][0],1);assert.equal(result.chunks.at(-1)[1],20);result.chunks.slice(1).forEach((chunk,i)=>assert.equal(result.chunks[i][1]-chunk[0]+1,inputs[1]));}
   }
   verify(0,[]);
 });
}
test('meaningful edge cases',()=>{
 equalNumbers(calculateProjectVisual('credit-card-fraud',[.95]).numbers,[0,0,2,4,null,0]);
 equalNumbers(calculateProjectVisual('digit-recognizer',[4]).numbers,[2,2]);
 equalNumbers(calculateProjectVisual('retail-forecasting',[220]).numbers,[220,100,130]);
 equalNumbers(calculateProjectVisual('model-to-production',[55]).numbers,[.5,1]);
});
