import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getLearningResourceSchema, getTopicDateModified, seoData } from '../src/utils/seo.ts';
import { TOPIC_MODIFICATION_DATES as previousDates } from '../src/utils/seoData.ts';
import { TOPIC_MODIFICATION_DATES, BLOG_MODIFICATION_DATES, PROJECT_MODIFICATION_DATES } from '../src/utils/revisionDates.ts';
import { curriculum } from '../src/data/curriculum.ts';
import { blogPosts } from '../src/data/blog.ts';

const allTopics = curriculum.flatMap(category => category.subtopics);
assert.equal(allTopics.length, 167, 'Must have 167 curriculum topics');
assert.equal(Object.keys(previousDates).length, 49);
for (const [id, date] of Object.entries(previousDates)) {
  assert(getTopicDateModified(id)! > date, 'Preserve the newer interactive lab revision for ' + id);
}
assert.equal(Object.keys(TOPIC_MODIFICATION_DATES).length, 145);
assert.equal(getTopicDateModified('rag'), '2026-12-08');
assert.equal(getTopicDateModified('linear-regression'), '2026-12-16');
for (const id of ['apriori', 'interview-preparation-strategy', 'scikit-learn-essentials']) {
  assert.equal(getTopicDateModified(id), '2026-12-15');
}
assert.equal(getTopicDateModified('project-sales-forecasting'), undefined, 'Topics without verified edit dates must not inherit a fallback');

// 1. Lesson SEO titles remain within the existing search-result title limit.
for (const [id, data] of Object.entries(seoData)) {
  assert(
    data.title.length <= 60,
    `SEO title exceeds 60 characters for topic ${id} (${data.title.length} chars): "${data.title}"`
  );
}
assert.equal(seoData['feature-selection']?.title, 'Feature Selection Techniques | LearnMLAcademy');
assert.equal(seoData['pretraining-finetuning']?.title, 'LLM Pretraining & Fine-Tuning | LearnMLAcademy');
assert.equal(seoData['agent-evaluation-safety']?.title, 'AI Agent Evaluation & Safety | LearnMLAcademy');
 
// Lesson meta descriptions are distinct, topic-specific, and search-snippet safe.
assert.equal(Object.keys(seoData).length, allTopics.length, 'Every curriculum lesson must have one SEO metadata record');
const expectedLessonIds = new Set(allTopics.map(topic => topic.id));
assert.deepEqual(
  Object.keys(seoData).sort(),
  [...expectedLessonIds].sort(),
  'SEO metadata IDs must exactly match the 167 curriculum lesson IDs'
);
const uniqueDescriptions = new Set<string>();
const DANGLING_DESCRIPTION_END = new RegExp('\\b(and|or|with|using|including|from|to|for|by|while|through|into|in|on|of|a|an|the)\\.$', 'i');
for (const [id, data] of Object.entries(seoData)) {
  const description = data.description.trim();
  assert(
    description.length >= 130 && description.length <= 155,
    `SEO description length out of range [130, 155] for ${id} (${description.length} chars): "${description}"`
  );
  assert(description.endsWith('.'), `SEO description must end as a complete sentence for ${id}`);
  assert(!DANGLING_DESCRIPTION_END.test(description), `SEO description ends with a dangling word for ${id}: "${description}"`);
  assert(!description.endsWith('architecture diagrams, worked examples, and interview quiz.'), `Generic template suffix remains for ${id}`);
  assert(!uniqueDescriptions.has(description), `Duplicate SEO description found for ${id}`);
  uniqueDescriptions.add(description);
}
assert.equal(uniqueDescriptions.size, 167, 'All 167 SEO descriptions must be distinct');


// 2. Every lesson schema uses exactly its verified date, or omits date fields.
const topicIds = new Set(allTopics.map(topic => topic.id));
for (const topicId of Object.keys(TOPIC_MODIFICATION_DATES)) {
  assert(topicIds.has(topicId), `Date registry contains unknown lesson id: ${topicId}`);
}
for (const topic of allTopics) {
  const expectedDate = getTopicDateModified(topic.id);
  const schema = JSON.parse(getLearningResourceSchema(
    topic.id,
    topic.title,
    'Test description that satisfies length requirements for test validation.',
    'Test Category',
    'Intermediate'
  ));
  const article = schema['@graph']?.find((item: any) => item['@type']?.includes('TechArticle'));
  assert.ok(article, `Missing article in schema for ${topic.id}`);
  assert.equal(article.dateModified, expectedDate, `Incorrect dateModified for ${topic.id}`);
  assert.equal(article.datePublished, undefined, `Unverified datePublished must be omitted for ${topic.id}`);
}

// 3. Sitemap retains every canonical URL and contains only verified revision dates.
const sitemapPath = path.resolve('public/sitemap.xml');
assert(fs.existsSync(sitemapPath), 'public/sitemap.xml must exist');
const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const sitemapEntries = [...sitemapXml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(match => {
  const block = match[1];
  return {
    url: block.match(/<loc>([^<]+)<\/loc>/)?.[1],
    lastmod: block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
  };
});
assert.equal(sitemapEntries.length, 201, 'Sitemap must retain all 201 canonical URLs');
const sitemapByUrl = new Map(sitemapEntries.map(entry => [entry.url, entry]));
assert.equal(sitemapByUrl.size, 201, 'Sitemap URLs must be unique');

for (const topic of allTopics) {
  const url = `https://www.learnmlacademy.com/learn/${topic.id}`;
  const entry = sitemapByUrl.get(url);
  assert(entry, `Missing lesson sitemap URL: ${url}`);
  assert.equal(entry.lastmod, getTopicDateModified(topic.id), `Sitemap date mismatch for ${topic.id}`);
}
for (const post of blogPosts) {
  const url = `https://www.learnmlacademy.com/blog/${post.slug}`;
  const entry = sitemapByUrl.get(url);
  assert(entry, `Missing blog sitemap URL: ${url}`);
  const revised = BLOG_MODIFICATION_DATES[post.slug];
  assert.equal(entry.lastmod, revised);
  if (revised) assert(revised === '2026-12-16' && revised > post.date);
}
assert.equal(Object.keys(BLOG_MODIFICATION_DATES).length, 7);
assert.equal(Object.keys(PROJECT_MODIFICATION_DATES).length, 12);
for (const [route, date] of Object.entries(PROJECT_MODIFICATION_DATES)) {
  assert.equal(date, '2026-12-12');
  assert.equal(sitemapByUrl.get('https://www.learnmlacademy.com' + route)?.lastmod, date);
}
const datedEntries = sitemapEntries.filter(entry => entry.lastmod);
assert.equal(datedEntries.length, 164, 'Sitemap must contain exactly 164 verified lastmod values');
for (const entry of datedEntries) {
  assert(/^\d{4}-\d{2}-\d{2}$/.test(entry.lastmod), `Invalid lastmod date: ${entry.lastmod}`);
  assert(!Number.isNaN(Date.parse(entry.lastmod)), `Unparseable lastmod date: ${entry.lastmod}`);
}

console.log('ALL SEO SCHEMA CONSISTENCY CHECKS PASS');
