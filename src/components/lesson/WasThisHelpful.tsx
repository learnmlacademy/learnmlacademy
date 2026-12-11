import React, { useEffect, useState } from 'react';
import { ThumbsUp, ThumbsDown, CheckCircle2, MessageSquare } from 'lucide-react';
import { cn } from '../layout/classNames';

type WasThisHelpfulProps = {
  topicId: string;
  topicTitle: string;
  className?: string;
};

export function WasThisHelpful({ topicId, topicTitle, className }: WasThisHelpfulProps) {
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(null);
  const [comment, setComment] = useState('');
  const [draftPrepared, setDraftPrepared] = useState(false);
  const [savedLocally, setSavedLocally] = useState(false);

  useEffect(() => {
    setFeedback(null);
    setComment('');
    setDraftPrepared(false);
    setSavedLocally(false);
    try {
      const saved = localStorage.getItem(`lma-feedback-${topicId}`);
      if (saved === 'yes' || saved === 'no') {
        setFeedback(saved);
        setSavedLocally(true);
      }
    } catch { /* Storage may be disabled. */ }
  }, [topicId]);

  const handleVote = (vote: 'yes' | 'no') => {
    setFeedback(vote);
    setDraftPrepared(false);
    setSavedLocally(false);
    // Store only the vote on this device; no feedback is transmitted.
    try {
      localStorage.setItem(`lma-feedback-${topicId}`, vote);
      setSavedLocally(true);
    } catch {
      // Ignore storage errors in restricted iframes
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    const subject = encodeURIComponent(`LearnMLAcademy lesson feedback: ${topicTitle}`);
    const body = encodeURIComponent(`Lesson: https://www.learnmlacademy.com/learn/${topicId}\nHelpful: ${feedback ?? 'not specified'}\n\n${comment.trim()}`);
    window.location.href = `mailto:machinelearningacademy83@gmail.com?subject=${subject}&body=${body}`;
    setDraftPrepared(true);
  };

  return (
    <section
      aria-label="Tutorial feedback"
      className={cn(
        'not-prose my-10 rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-50 to-white p-6 shadow-sm transition',
        className
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <span>Was this tutorial helpful?</span>
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Your vote stays on this device. You can optionally share a suggestion with the editorial team by email.
          </p>
        </div>

        {feedback === null ? (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleVote('yes')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 transition"
              aria-label="Yes, this tutorial was helpful"
            >
              <ThumbsUp className="h-3.5 w-3.5 text-emerald-600" />
              <span>Yes</span>
            </button>
            <button
              type="button"
              onClick={() => handleVote('no')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 transition"
              aria-label="No, this tutorial could be improved"
            >
              <ThumbsDown className="h-3.5 w-3.5 text-rose-500" />
              <span>No</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3 py-1.5 rounded-lg">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>{savedLocally ? 'Vote saved on this device.' : 'Vote selected for this visit.'}</span>
            <button type="button" onClick={() => handleVote(feedback === 'yes' ? 'no' : 'yes')} className="underline underline-offset-2" aria-label="Change tutorial feedback vote">Change vote</button>
          </div>
        )}
      </div>

      {feedback !== null && (
        <form onSubmit={handleCommentSubmit} className="mt-4 pt-4 border-t border-slate-200/70">
          <label htmlFor={`feedback-note-${topicId}`} className="block text-xs font-medium text-slate-600 mb-1.5">
            {feedback === 'yes' ? 'What part did you find most useful? (Optional)' : 'How can we make this explanation clearer? (Optional)'}
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id={`feedback-note-${topicId}`}
              type="text"
              value={comment}
              maxLength={1000}
              onChange={(e) => setComment(e.target.value)}
              placeholder="e.g., More code examples, clearer diagram, etc."
              className="w-full text-xs rounded-lg border border-slate-200 px-3 py-2 text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={!comment.trim()}
              className="shrink-0 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 transition"
            >
              Open email draft
            </button>
          </div>
        </form>
      )}

      {draftPrepared && (
        <p className="mt-3 text-xs text-slate-500 flex items-center gap-1.5">
          <MessageSquare className="h-3.5 w-3.5 text-indigo-600" />
          <span>Email draft requested. Send it from your email app; nothing has been submitted automatically.</span>
        </p>
      )}
    </section>
  );
}
