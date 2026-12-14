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
  const metadata = await readFile('src/utils/pageMetadata.ts', 'utf8');
  const prerender = await readFile('scripts/prerender.mjs', 'utf8');
  const client = await readFile('src/utils/clientSeo.ts', 'utf8');
  assert.match(prerender, /pageMetadata\.ts/);
  assert.match(client, /getPages\(path\)/);
  assert.doesNotMatch(about, /document\.title|document\.head/);
  const aboutBlock = metadata.slice(metadata.indexOf("['/about',"), metadata.indexOf("['/blog',"));
  assert(aboutBlock.includes('About LearnMLAcademy: AI & Machine Learning Education'));
  assert(aboutBlock.includes('Learn about LearnMLAcademy and its beginner-first approach'));
  assert.doesNotMatch(about, /133 hands-on tutorials/);
});
