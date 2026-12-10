import test from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';

const root = process.cwd();

test('SEO schema dateModified matches sitemap lastmod and respects topic overrides', () => {
  const output = execSync('npx tsx tests/run-seo-schema-checks.ts', { cwd: root, encoding: 'utf8' });
  assert(output.includes('ALL SEO SCHEMA CONSISTENCY CHECKS PASS'), 'SEO schema consistency checks must pass');
});


test('Lesson header and About metadata do not invent freshness or contradict prerendered metadata', async () => {
  const { readFile } = await import('node:fs/promises');
  const header = await readFile('src/components/lesson/LessonHeader.tsx', 'utf8');
  assert.match(header, /getTopicDateModified\(topicId\)/);
  assert.doesNotMatch(header, /Updated March 2026|Updated October 2026|readTimeMinutes\s*=\s*10/);
  assert.match(header, /recordedDate \? `Recorded revision:/);
  assert.match(header, /typeof readTimeMinutes === 'number'/);
  assert.match(header, /Published by/);
  const about = await readFile('src/pages/AboutPage.tsx', 'utf8');
  const prerender = await readFile('scripts/prerender.mjs', 'utf8');
  const title = about.match(/document\.title = '([^']+)'/)?.[1];
  const description = about.match(/const desc = '([^']+)'/)?.[1];
  assert(title && description);
  const aboutBlock = prerender.slice(prerender.indexOf("['/about',"), prerender.indexOf("['/blog',"));
  assert(aboutBlock.includes(title));
  assert(aboutBlock.includes(description));
  assert.doesNotMatch(about, /133 hands-on tutorials/);
});
