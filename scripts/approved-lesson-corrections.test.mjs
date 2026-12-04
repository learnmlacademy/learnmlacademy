import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { approvedCorrectionRoutes, gitBlobSha, verifyApprovedCorrection } from './approved-lesson-corrections.mjs';

test('exception only applies to exact approved source and shared file content', async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'lesson-approval-'));
  try {
    const a = Buffer.from('corrected lesson'), s = Buffer.from('corrected quizzes');
    await fs.writeFile(path.join(root, 'lesson'), a);
    await fs.writeFile(path.join(root, 'quizzes'), s);
    const approval = { shared: { quizzes: gitBlobSha(s) }, routes: { '/learn/example': { path: 'lesson', blob: gitBlobSha(a) } } };
    assert.deepEqual([...await approvedCorrectionRoutes({ root, approval })], ['/learn/example']);
    await fs.writeFile(path.join(root, 'lesson'), 'unexpected edit');
    assert.equal((await approvedCorrectionRoutes({ root, approval })).size, 0);
    await fs.writeFile(path.join(root, 'lesson'), a);
    await fs.writeFile(path.join(root, 'quizzes'), 'unexpected quiz edit');
    assert.equal((await approvedCorrectionRoutes({ root, approval })).size, 0);
  } finally { await fs.rm(root, { recursive: true, force: true }); }
});

test('approved corrections still reject structural or quiz losses', () => {
  const baseline = { exactCharCount: 100, normalizedCharCount: 100, headings: [{text: 'Title'}], codeBlocks: [{}], quizzes: [{id: 1, options: ['a','b']}] };
  const quiz = [{id: 1, question: 'Corrected?', options: ['a','b'], correctAnswerIndex: 0, explanation: 'Reason.'}];
  assert.deepEqual(verifyApprovedCorrection(baseline, baseline, quiz, '/learn/example'), []);
  assert.ok(verifyApprovedCorrection({...baseline, codeBlocks: []}, baseline, [], '/learn/example').length >= 2);
});
