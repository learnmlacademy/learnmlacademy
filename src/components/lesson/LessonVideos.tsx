import React, { useState } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';
import lessons from '../../data/lessonVideos.json';

const videosByTopic: Record<string, { id: string; label: string }[]> = lessons;

export const LessonVideos: React.FC<{ topicId: string; title: string }> = ({ topicId, title }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const videos = videosByTopic[topicId];
  if (!videos?.length) return null;

  const current = selected === null ? undefined : videos[selected];
  const multipart = videos.length > 1;

  return (
    <section aria-label="Lesson videos" data-lesson-videos={topicId}
      className="mt-5 overflow-hidden rounded-xl border border-indigo-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-x-3 bg-indigo-50 px-4 py-2">
        <span className="text-sm font-bold text-indigo-950">
          {multipart ? `Video lesson in ${videos.length} parts` : 'Video lesson'}
        </span>
        <span className="text-xs text-slate-600">YouTube loads on play</span>
      </div>
      <ol className="divide-y divide-indigo-100">
        {videos.map(({ id, label }, index) => {
          const isOpen = selected === index;
          const part = multipart ? `Part ${index + 1}` : 'Video';
          const name = `${part} — ${label}`;
          return (
            <li key={id} className={`flex items-center gap-1 px-2 ${isOpen ? 'bg-indigo-50/50' : ''}`}>
              <button type="button" aria-expanded={isOpen} aria-controls="lesson-player"
                aria-label={`${isOpen ? 'Close' : 'Play'} ${name}`}
                onClick={() => setSelected(isOpen ? null : index)}
                className="flex min-h-12 min-w-0 flex-1 items-center gap-3 rounded-lg p-2 text-left text-sm text-slate-800 hover:bg-indigo-50 focus-visible:outline-indigo-700">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-indigo-700 text-white">
                  {isOpen ? <X size={17} aria-hidden="true" /> : <Play size={14} fill="currentColor" aria-hidden="true" />}
                </span>
                <span>
                  <span className="mr-2 font-bold text-indigo-800">{isOpen ? 'Close' : multipart ? part : 'Play'}</span>
                  {isOpen && multipart ? `${part} · ` : ''}{label}
                </span>
              </button>
              <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer"
                aria-label={`Open ${name} on YouTube in a new tab`} title="Open on YouTube"
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1 rounded-lg px-2 text-xs font-semibold text-indigo-800 hover:bg-indigo-50 focus-visible:outline-indigo-700">
                <span className="hidden sm:inline">YouTube</span><ExternalLink size={16} aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ol>
      <div id="lesson-player" hidden={!current}>
        {current && selected !== null && (
          <iframe key={current.id}
            title={`${title}${multipart ? ` Part ${selected + 1}` : ''} — ${current.label}`}
            className="block aspect-video min-h-[200px] w-full border-0 bg-black"
            src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&playsinline=1`}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        )}
      </div>
    </section>
  );
};
