// Exact, one-to-one migrations for the user-approved beginner-first homepage.
// No page exclusions, baseline reset, lowered counts, or relaxed comparisons.
import { createHash } from 'node:crypto';
const hash = text => createHash('sha256').update(text).digest('hex');
const headings = [
  ['h1', 'What do you want to learn today?', 'Learn AI & Machine Learning, step by step.'],
  ['h2', 'Recommended for you', 'Featured tutorials'],
];
const paragraphs = [
  ['Search practical, beginner-friendly tutorials across Machine Learning, Deep Learning, Generative AI, LLMs, RAG, Agentic AI and production AI engineering. With worked equations, small reproducible numbers, and complete Python implementations.', 'New to AI? Start with the first lesson and follow the curriculum at your own pace. Learn with clear explanations, worked calculations, Python examples and practical projects.'],
  ['Full-fidelity handbooks with reproducible data pipelines, baseline comparisons, unit tests, Streamlit interfaces, and downloadable starter ZIPs. No mock data or half-finished code.', 'Full-fidelity handbooks with reproducible data pipelines, baseline comparisons, unit tests, Streamlit interfaces, and downloadable starter ZIPs. Individual handbooks explain their dataset and execution modes.'],
  ['Start with zero prerequisites. 167 verified tutorials, 12 full-stack projects, and 10 interview handbooks—free forever.', 'Start with the foundations. Explore 167 lessons, 12 project handbooks, and 10 free interview handbooks.'],
];
const listItems = [
  ['1. What Is Machine Learning?', '1. What is Machine Learning?'],
  ['2. Python for ML & Libraries', '2. Types of Machine Learning'],
  ['3. Linear Regression', '3. Supervised Learning'],
];
function replaceExactly(items, predicate, transform, label) {
  const indices = items.flatMap((item, index) => predicate(item) ? [index] : []);
  if (indices.length !== 1) throw new Error('Expected one homepage baseline entry: ' + label);
  const index = indices[0];
  if (typeof items[index] === 'object' && items[index].count !== 1) throw new Error('Unexpected homepage baseline multiplicity: ' + label);
  items[index] = transform(items[index]);
}
export function migrateHomepageCopy(baseline, route) {
  if (route !== '/') return baseline;
  const next = { ...baseline, headings: baseline.headings.map(h => ({ ...h })), paragraphs: baseline.paragraphs.map(p => ({ ...p })), listItems: [...baseline.listItems] };
  for (const [level, from, to] of headings) replaceExactly(next.headings, h => h.level === level && h.text === from, h => ({ ...h, text: to, hash: hash(to) }), from);
  for (const [from, to] of paragraphs) replaceExactly(next.paragraphs, p => p.text === from, p => ({ ...p, text: to, hash: hash(to) }), from);
  for (const [from, to] of listItems) replaceExactly(next.listItems, item => item === from, () => to, from);
  return next;
}
