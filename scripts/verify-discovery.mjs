import fs from 'node:fs';
import { strict as assert } from 'node:assert';
import { outputPathForRoute } from './prerender.mjs';

const origin = 'https://www.learnmlacademy.com';
const read = file => fs.readFileSync(file, 'utf8');
const routes = new Set([...read('dist/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, raw]) => {
  const url = new URL(raw);
  assert.equal(raw, origin + url.pathname);
  return url.pathname;
}));
const errors = new Set();
function check(ok, message) {
  if (!ok) errors.add(message);
}

const robots = read('dist/robots.txt');
check(/^User-agent: \*\s+Allow: \/\s*$/m.test(robots) && !/^Disallow:\s*\//im.test(robots), 'Check crawler access');
check(robots.includes('Sitemap: ' + origin + '/sitemap.xml'), 'Missing sitemap directive');
const hosting = JSON.parse(read('vercel.json'));
const policies = hosting.headers.flatMap(({ source, headers }) =>
  headers.filter(h => h.key === 'Content-Security-Policy')
    .map(h => ({ pattern: new RegExp('^' + source + '$'), value: h.value })));
for (const route of [...routes, '/404.html', '/python-worker.js']) {
  const applicable = policies.filter(rule => rule.pattern.test(route));
  assert.equal(applicable.length, 1, 'Expected a single enforced policy for ' + route);
  const directives = applicable[0].value.split(';').map(s => s.trim());
  if (route === '/python-worker.js') {
    assert(directives.includes("default-src 'none'"));
    assert(directives.includes("script-src https://cdn.jsdelivr.net 'wasm-unsafe-eval'"));
  } else {
    assert(directives.includes("script-src 'self' https://www.googletagmanager.com"));
    assert(directives.includes("script-src-attr 'none'"));
    assert(directives.includes("worker-src 'self'"));
    assert(directives.includes('frame-src https://www.youtube-nocookie.com'));
    assert(directives.includes("style-src 'self'"));
    // React and the interactive diagrams set element dimensions and positions.
    assert(directives.every(d => !d.includes('unsafe-') || d === "style-src-attr 'unsafe-inline'"));
  }
}
const redirects = hosting.redirects;
check(hosting.cleanUrls && hosting.trailingSlash === false, 'Clean routes required');
check(!hosting.rewrites?.some(rule => rule.destination === '/'), 'Homepage fallback masks 404 responses');
check(read('dist/404.html').includes('noindex'), 'Error page needs noindex');
const aliases = [...read('src/pages/TopicPage.tsx').split('const topicAliases:')[1].split('};')[0].matchAll(/"([\w-]+)": "([\w-]+)"/g)];
for (const [, from, to] of aliases) {
  check(redirects.some(r => r.source === '/learn/' + from && r.destination === '/learn/' + to && r.permanent), 'Missing HTTP redirect for ' + from);
}
for (const { source, destination } of redirects) {
  check(!routes.has(source) && routes.has(destination), 'Redirect masks a page, chains or misses its target ' + source);
}
check(new Set(redirects.map(r => r.source)).size === redirects.length, 'Duplicate redirect');
const readingTimes = JSON.parse(read('src/data/blogReadingMinutes.json'));
const descriptions = new Set();
const links = new Map();
const ids = new Map();
const fragments = new Map();
const paths = new Map();
const videos = JSON.parse(read('src/data/lessonVideos.json'));
const videoIds = new Set();
for (const [slug, parts] of Object.entries(videos)) {
  assert(routes.has('/learn/' + slug) && parts.length, 'Missing video lesson ' + slug);
  for (const { id, label } of parts) {
    assert(/^[A-Za-z0-9_-]{11}$/.test(id) && label.trim(), 'Invalid video on ' + slug);
    assert(!videoIds.has(id), 'Duplicate video ' + id);
    videoIds.add(id);
  }
}
assert(videoIds.size >= 34 && Object.keys(videos).length >= 23, 'Missing lesson videos');
const external = new Set();
let count = 0;
let faq = 0;
let moduleCount = 0;
for (const route of routes) {
  const html = read(outputPathForRoute(route));
  const head = html.split('</head>')[0];
  if (route.startsWith('/learn/')) {
    const slug = route.slice(7);
    const expected = videos[slug] ?? [];
    const links = [...html.matchAll(/href="https:\/\/www\.youtube\.com\/watch\?v=([^"]+)"/g)];
    assert.deepEqual(links.map(m => m[1]), expected.map(v => v.id), 'Incorrect video order on ' + route);
    assert.equal(html.includes('data-lesson-videos="'), expected.length > 0, 'Unexpected video section on ' + route);
    const covers = [...html.matchAll(/data-video-poster="([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(covers, expected.slice(0, 1).map(v => v.id), 'First video preview on ' + route);
    if (expected.length) {
      const poster = '/video-posters/' + expected[0].id + '.svg';
      assert(html.includes('src="' + poster + '"') && read('dist' + poster).includes('viewBox="0 0 1280 720"'),
        'Missing wide video cover on ' + route);
    }
    assert(!/<iframe\b[^>]*youtube/i.test(html), 'YouTube must wait for a user action on ' + route);
  }
  check(!/\b(?:Learn )?ML Academy\b/i.test(head), 'Legacy publisher name in metadata ' + route);
  if (route.startsWith('/blog/')) {
    const article = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? '';
    const minutes = readingTimes[route.slice(6)];
    check(minutes > 0 && html.replaceAll('<!-- -->', '').includes('>' + minutes + ' min read<') && head.includes('"timeRequired":"PT' + minutes + 'M"'),
      'Inconsistent reading time ' + route);
    check(article.length > 0 && !article.includes('Article Coming Soon'), 'Missing article ' + route);
    if (route.endsWith('-interview-prep-guide')) {
      check(article.includes('One way to answer') && /<details\b[^>]*>\s*<summary/.test(article), 'Missing worked interview exercise ' + route);
    }
    if (route === '/blog/what-is-rag') {
      check(article.includes('langchain_text_splitters') && !/RetrievalQA|langchain\.text_splitter|support@mlacademy\.com/.test(article),
        'Check RAG imports and example contact details');
    }
  }
  if (route === '/learn/agent-memory') {
    check(html.split('Only version 2 is current.').length === 2, 'Missing or repeated memory diagram caption');
  }
  const description = head.match(/<meta name="description" content="([^"]+)"/)?.[1];
  check(description && !descriptions.has(description), 'Missing or duplicate description ' + route);
  descriptions.add(description);
  check(/<meta name="robots" content="index, follow"/.test(head) && !/content="[^"]*\bno(index|follow)\b/i.test(head), 'Indexing directive ' + route);
  check((html.match(/<h1\b/gi) ?? []).length === 1, 'Expected one H1 ' + route);
  const anchors = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  ids.set(route, anchors);
  if (route === '/curriculum') moduleCount = [...anchors].filter(id => id.startsWith('module-')).length;
  for (const [, name, content] of html.matchAll(/<nav[^>]*data-study-path="([^"]+)"[^>]*>(.*?)<\/nav>/gs)) {
    const members = paths.get(name) ?? new Map();
    members.set(route, new Set([...content.matchAll(/href="([^"]+)"/g)].map(m => m[1])));
    paths.set(name, members);
  }
  const targets = new Set();
  links.set(route, targets);
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/gi)) {
    const url = new URL(href.replaceAll('&amp;', '&'), origin + route);
    if (!url.protocol.startsWith('http')) continue;
    if (url.origin !== origin) {
      external.add(url.origin + url.pathname);
      continue;
    }
    const target = url.pathname;
    if (!routes.has(target)) {
      check(fs.statSync('dist' + target, {throwIfNoEntry:false})?.isFile(), 'Broken or redirected internal link ' + target);
      continue;
    }
    if (url.hash) fragments.set(target + url.hash, [target, decodeURIComponent(url.hash.slice(1))]);
    if (route !== target) targets.add(target);
  }
  count += targets.size;
  for (const [, src] of html.matchAll(/(?:<img\b[^>]*?\ssrc|<meta property="og:image" content)="([^"]+)"/g)) {
    const url = new URL(src, origin + route);
    if (url.origin === origin) check(fs.existsSync('dist' + url.pathname), 'Missing image ' + src);
  }
  for (const [, raw] of html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) {
    const data = JSON.parse(raw);
    for (const item of data['@graph'] ?? [data]) {
      if (item['@type'] === 'FAQPage') faq++;
      if (item.codeRepository) {
        const folder = item.codeRepository.split('/tree/main/')[1];
        check(folder && fs.existsSync(folder), 'Invalid repository ' + item.codeRepository);
      }
      if (item['@type'] === 'BreadcrumbList') {
        const crumbs = item.itemListElement;
        check(new Set(crumbs.map(c => c.item)).size === crumbs.length, 'Repeated breadcrumb URL in ' + route);
        check(crumbs.every((c, i) => c.position === i + 1 && routes.has(new URL(c.item).pathname)), 'Invalid breadcrumb ' + route);
      }
    }
  }
}
for (const [key, [target, id]] of fragments) check(ids.get(target).has(id), 'Missing fragment ' + key);
check(paths.size >= 14, 'Study paths missing');
for (const [name, members] of paths) {
  for (const [page, links] of members) {
    check(links.size >= 2 && !links.has(page), 'Missing steps or self-link in ' + name);
    for (const link of links) check(members.get(link)?.has(page), 'Missing return link from ' + link + ' to ' + page);
  }
}
const reached = new Set(['/']);
for (const route of reached) for (const target of links.get(route)) reached.add(target);
for (const route of routes) check(reached.has(route), 'Unreachable from home ' + route);
check(moduleCount === 17, 'Expected 17 curriculum module anchors');
check(!faq, 'Interactive quizzes must not be marked up as FAQs');
console.log({pages: routes.size, descriptions: descriptions.size, reached: reached.size, count, moduleCount, paths: paths.size, fragments: fragments.size, redirects: redirects.length, faq, external: external.size});
for (const error of errors) console.error(error);
assert.equal(errors.size, 0, 'Discovery checks failed');
