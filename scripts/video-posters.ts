import type { Plugin } from 'vite';
import { curriculum } from '../src/data/curriculum';
import videos from '../src/data/lessonVideos.json';

// Only the first part needs a cover. Serve it from the lesson site so opening
// a page does not give YouTube the reader's IP address or start the player.
async function thumbnail(id: string) {
  for (const size of ['maxresdefault', 'mqdefault']) {
    try {
      const response = await fetch(`https://i.ytimg.com/vi/${id}/${size}.jpg`, {
        signal: AbortSignal.timeout(3500), redirect: 'error',
      });
      if (!response.ok || !response.headers.get('content-type')?.startsWith('image/jpeg')) continue;
      const data = Buffer.from(await response.arrayBuffer());
      if (data.length > 2000 && data.length < 1_500_000 && data.readUInt16BE(0) === 0xffd8) {
        return `<image width="1280" height="720" href="data:image/jpeg;base64,${data.toString('base64')}"/>`;
      }
    } catch {
      // A temporary CDN outage must not take the lesson offline.
      break;
    }
  }
}

function cover(title: string) {
  const label = title.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return `<defs>
    <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#111b40"/><stop offset="1" stop-color="#372992"/></linearGradient>
    <pattern id="grid" width="38" height="38" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2.5" fill="#afc8ff" opacity=".3"/></pattern>
  </defs>
  <rect width="1280" height="720" fill="url(#bg)"/>
  <rect width="1280" height="720" fill="url(#grid)"/>
  <g fill="none" stroke="#79dbff" stroke-width="3">
    <path d="M-20 440 Q180 440 310 300 T600 320 T940 260 T1300 75" opacity=".6"/>
    <path d="M-20 300 Q180 100 360 290 T650 340 T960 385 T1300 210" stroke="#c4b5fd" opacity=".7"/>
    <g fill="#142052"><circle cx="310" cy="300" r="13"/><circle cx="940" cy="260" r="13"/><circle cx="960" cy="385" r="13"/></g>
  </g>
  <g font-family="Arial,sans-serif" font-weight="700">
    <text x="60" y="94" font-size="40" fill="#c7d2fe">LearnMLAcademy</text>
    <text x="640" y="603" text-anchor="middle" font-size="${Math.min(68, Math.floor(1870 / title.length))}" fill="white">${label}</text>
  </g>`;
}

function svg(content: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">${content}</svg>`;
}

export function videoPosters(): Plugin {
  const topics = curriculum.flatMap(category => category.subtopics);
  const posters = Object.entries(videos).map(([slug, parts]) => {
    const title = topics.find(topic => topic.id === slug)?.title;
    const id = parts[0]?.id;
    if (!title || !/^[A-Za-z0-9_-]{11}$/.test(id)) throw new Error('Invalid video lesson ' + slug);
    return { id, title, fileName: `video-posters/${id}.svg` };
  });

  return {
    name: 'lesson-video-posters',
    configureServer(server) {
      // Use the offline cover during development. Never fetch on a reader request.
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split('?')[0];
        const poster = posters.find(p => path === '/' + p.fileName);
        if (!poster) return next();
        res.setHeader('Content-Type', 'image/svg+xml');
        res.end(svg(cover(poster.title)));
      });
    },
    async generateBundle() {
      const queue = posters.slice();
      let originals = 0;
      const worker = async () => {
        while (queue.length) {
          const { id, title, fileName } = queue.shift()!;
          const image = await thumbnail(id);
          if (image) originals++;
          this.emitFile({ type: 'asset', fileName, source: svg(image ?? cover(title)) });
        }
      };
      await Promise.all(Array.from({ length: 5 }, worker));
      console.log(`Lesson previews: ${originals} YouTube thumbnails, ${posters.length - originals} local covers`);
    },
  };
}
