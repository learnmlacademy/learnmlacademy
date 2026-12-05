import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { migrateDigitEpochLoss } from '../scripts/digit-epoch-loss-revision.mjs';
const original = JSON.parse(await fs.readFile('quality/content-preservation/manifest.json','utf8'));
const route='/projects/digit-recognizer';
test('only the three exact code blocks and one ZIP change in the effective baseline', async () => {
  const next = await migrateDigitEpochLoss(original);
  assert.deepEqual(Object.keys(next.pages),Object.keys(original.pages));
  for (const key of Object.keys(original.pages)) if(key!==route) assert.equal(next.pages[key],original.pages[key]);
  const before=original.pages[route], after=next.pages[route];
  assert.deepEqual({...after,codeBlocks:before.codeBlocks},before);
  assert.deepEqual(after.codeBlocks.filter((b,i)=>b!==before.codeBlocks[i]).map(b=>b.index),[4,6,9]);
  assert.deepEqual(next.protectedAssets.projectStarterZips.filter((b,i)=>b!==original.protectedAssets.projectStarterZips[i]).map(b=>b.filename),['digit-recognizer.zip']);
  assert.equal(next.protectedAssets.interviewPdfs,original.protectedAssets.interviewPdfs);
  assert.equal(original.protectedAssets.projectStarterZips.find(b=>b.filename==='digit-recognizer.zip').size,7962);
});
test('a subsequent source edit is rejected rather than silently exempted', async () => {
  await assert.rejects(migrateDigitEpochLoss(original,async file=>(await fs.readFile(file,'utf8'))+'\n# unapproved'),/Unapproved Digit Recognizer source revision/);
});
test('a changed original code hash or archive hash is rejected', async () => {
  const bad = structuredClone(original);bad.pages[route].codeBlocks.find(b=>b.index===4).hash='invalid';
  await assert.rejects(migrateDigitEpochLoss(bad),/Unexpected original digit code block/);
  const badZip = structuredClone(original);badZip.protectedAssets.projectStarterZips.find(b=>b.filename==='digit-recognizer.zip').sha256='invalid';
  await assert.rejects(migrateDigitEpochLoss(badZip),/Unexpected original digit archive fingerprint/);
});
