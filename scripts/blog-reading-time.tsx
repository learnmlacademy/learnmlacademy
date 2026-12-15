import fs from 'node:fs';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { contentMap } from '../src/content/blog/registry';

// Estimate reading, including code, without the page chrome or related links.
// Keep SSR, the cards, article schema and llms-full.txt on the same estimate.
const minutes: Record<string, number> = {};
for (const [slug, content] of Object.entries(contentMap)) {
  const html = renderToStaticMarkup(<StaticRouter location={`/blog/${slug}`}>{content}</StaticRouter>);
  const words = html
    .replace(/<(svg|style|script)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>|&(?:#\d+|#x[\da-f]+|\w+);/gi, ' ')
    .split(/\s+/).filter(token => /[\p{L}\p{N}]/u.test(token));
  if (!words.length) throw new Error('Empty blog article ' + slug);
  minutes[slug] = Math.ceil(words.length / 200);
}
fs.writeFileSync('src/data/blogReadingMinutes.json', JSON.stringify(minutes, null, 2) + '\n');
