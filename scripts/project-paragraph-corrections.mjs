// Narrow, documented paragraph migrations for corrected project catalogue and prerequisite copy.
// All other baseline comparisons remain unchanged. Never drop a paragraph or approve a route.
import { createHash } from 'node:crypto';

export function migrateProjectParagraphs(baseline, route, corrections) {
  const replacements = corrections[route];
  if (!replacements) return baseline;
  const paragraphs = baseline.paragraphs.map(p=>({...p}));
  for (const {from,to} of replacements) {
    if (!from || !to || from===to) throw new Error('Invalid paragraph correction: '+route);
    const indices=paragraphs.flatMap((p,i)=>p.text===from?[i]:[]);
    if(indices.length!==1 || paragraphs[indices[0]].count!==1) {
      throw new Error('Expected exactly one original paragraph for '+route+': '+from);
    }
    if(paragraphs.some(p=>p.text===to))throw new Error('Duplicate corrected baseline paragraph: '+route);
    paragraphs[indices[0]]={...paragraphs[indices[0]],text:to,hash:createHash('sha256').update(to).digest('hex')};
  }
  return {...baseline,paragraphs};
}
