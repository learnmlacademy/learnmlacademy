import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

// Match the exact approved Git blob, not merely a route or file name.
// Any subsequent edit to a pinned file revokes this temporary exception.
export function gitBlobSha(bytes) {
  return createHash('sha1').update(Buffer.from('blob ' + bytes.length + '\0')).update(bytes).digest('hex');
}

export async function approvedCorrectionRoutes({ root = process.cwd(), approval } = {}) {
  if (!approval) {
    approval = JSON.parse(await fs.readFile(path.join(root, 'quality/content-preservation/approved-lesson-corrections.json'), 'utf8'));
  }
  const matches = async (file, sha) => {
    try { return gitBlobSha(await fs.readFile(path.join(root, file))) === sha; }
    catch { return false; }
  };
  const approved = new Set();
  if (!(await Promise.all(Object.entries(approval.shared).map(([file, sha]) => matches(file, sha)))).every(Boolean)) return approved;
  for (const [route, item] of Object.entries(approval.routes)) {
    if (await matches(item.path, item.blob)) approved.add(route);
  }
  return approved;
}

// Retain minimum structural and quiz protections even for approved corrections.
// Exact prose/code/quiz-content matching is deferred only for the pinned revision.
export function verifyApprovedCorrection(current, baseline, quizzes, route) {
  const violations = [];
  for (const field of ['headings', 'paragraphs', 'listItems', 'codeBlocks', 'tables', 'formulas', 'figures']) {
    const count = rows => (rows || []).reduce((sum, row) => sum + (typeof row === 'object' && row?.count ? row.count : 1), 0);
    if (count(current[field]) < count(baseline[field])) violations.push(route + ': approved correction reduced ' + field + ' count');
  }
  for (const [field, label] of [['exactCharCount', 'exact'], ['normalizedCharCount', 'normalized']]) {
    if (!(current[field] >= baseline[field] * 0.95)) violations.push(route + ': approved correction lost more than 5% of ' + label + ' authored characters');
  }
  for (const old of baseline.quizzes || []) {
    const updated = quizzes.find(q => q.id === old.id);
    if (!updated || updated.options.length < old.options.length || !Number.isInteger(updated.correctAnswerIndex) || updated.correctAnswerIndex < 0 || updated.correctAnswerIndex >= updated.options.length || !updated.question.trim() || !updated.explanation.trim()) {
      violations.push(route + ': approved correction removed or invalidated quiz ' + old.id);
    }
  }
  return violations;
}
