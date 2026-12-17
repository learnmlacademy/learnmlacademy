import React, { useRef, useState } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';
import lessons from '../../data/lessonVideos.json';

const videosByTopic: Record<string, { id: string; label: string }[]> = lessons;

export const LessonVideos: React.FC<{ topicId: string; title: string }> = ({ topicId, title }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const videos = videosByTopic[topicId];
  if (!videos?.length) return null;

  const multipart = videos.length > 1;
  const current = videos[selected ?? 0];
  const playerTitle = `${title}${multipart ? ` Part ${(selected ?? 0) + 1}` : ''} — ${current.label}`;

  function play(index: number) {
    setSelected(index);
    // Keep the video in view when a learner chooses a part below the fold.
    stage.current?.scrollIntoView({ block: 'nearest' });
  }

  return (
    <section aria-label="Lesson videos" data-lesson-videos={topicId}
      className="mt-5 overflow-hidden rounded-xl border border-indigo-200 bg-white">
      <div id="lesson-player" ref={stage}
        className="relative aspect-video min-h-[200px] w-full scroll-mt-20 scroll-mb-20 bg-slate-950">
        {selected === null ? (
          <button type="button" aria-label={`Play ${playerTitle}`} data-video-poster={current.id}
            onClick={() => play(0)}
            className="group absolute inset-0 flex w-full items-center justify-center overflow-hidden focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white">
            <img src={`/video-posters/${current.id}.svg`} alt="" width="1280" height="720"
              className="absolute inset-0 size-full object-contain" />
            <span className="relative grid h-12 w-[68px] place-items-center rounded-xl bg-red-600 text-white shadow-lg transition-colors group-hover:bg-red-700 sm:h-14 sm:w-20">
              <Play size={26} fill="currentColor" strokeWidth={0} aria-hidden="true" />
            </span>
          </button>
        ) : (
          <iframe key={current.id} title={playerTitle}
            className="absolute inset-0 size-full border-0"
            src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&playsinline=1`}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        )}
      </div>
      <ol className="divide-y divide-indigo-100">
        {videos.map(({ id, label }, index) => {
          const isOpen = selected === index;
          const part = multipart ? `Part ${index + 1}` : 'Video';
          const action = (isOpen ? 'Close' : 'Play') + (multipart ? ' ' + part : '');
          return (
            <li key={id} className={`flex items-center gap-1 px-2 ${isOpen ? 'bg-indigo-50' : ''}`}>
              <button type="button" data-video-part={index + 1} aria-expanded={isOpen} aria-controls="lesson-player"
                aria-label={`${action} ${label}`}
                onClick={() => isOpen ? setSelected(null) : play(index)}
                className="flex min-h-12 min-w-0 flex-1 items-center gap-3 rounded-lg p-2 text-left text-sm text-slate-800 hover:bg-indigo-50 focus-visible:outline-indigo-700">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-indigo-700 text-white">
                  {isOpen ? <X size={17} aria-hidden="true" /> : <Play size={14} fill="currentColor" aria-hidden="true" />}
                </span>
                <span>
                  <span className="mr-1 font-bold text-indigo-800">{action}</span>{' '}{label}
                </span>
              </button>
              <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer"
                aria-label={`Open ${part} — ${label} on YouTube in a new tab`} title="Open on YouTube"
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1 rounded-lg px-2 text-xs font-semibold text-indigo-800 hover:bg-indigo-50 focus-visible:outline-indigo-700">
                <span className="hidden sm:inline">YouTube</span><ExternalLink size={16} aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
};
