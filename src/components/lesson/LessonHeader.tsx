import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Clock,
  BookOpen,
  Calendar,
  Share2,
  Check,
  CheckCircle2,
  Compass,
  Sparkles,
} from 'lucide-react';
import { LessonVideos } from './LessonVideos';
import { useProgress } from '../../context/ProgressContext';
import { getTopicDateModified } from '../../utils/revisionDates';

type LessonHeaderProps = {
  title: string;
  description: string;
  category: string;
  categoryId?: string;
  module?: string;
  topicId?: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  readTimeMinutes?: number;
  updatedDate?: string;
  learningOutcomes?: [string, string, string];
};

// Use the existing table-of-contents IDs so shared links keep working.
const shortcuts: Record<string, Array<{ label: string; id: string }>> = {
  'apriori': [
    { label: 'Worked example', id: 'lesson-section-5-apriori-step-by-step' },
    { label: 'Apriori in Python', id: 'lesson-section-6-python-implementation-with-mlxtend' },
    { label: 'Apriori vs FP-Growth', id: 'lesson-section-7-apriori-vs-fp-growth' },
  ],
  'scikit-learn-essentials': [
    { label: 'First model', id: 'lesson-section-3-1-your-first-complete-ml-workflow' },
    { label: 'Build a pipeline', id: 'lesson-section-10-8-pipeline-chain-preprocessing-model-together' },
    { label: 'Run Python examples', id: 'lesson-section-12-run-the-practical-examples-in-python' },
  ],
  'interview-preparation-strategy': [
    { label: 'Skills by role', id: 'lesson-section-2-common-rounds-and-role-emphasis' },
    { label: 'Practice bank', id: 'lesson-section-6-the-interview-practice-bank' },
    { label: 'Weekly study plan', id: 'lesson-section-7-a-repeatable-weekly-loop' },
  ],
};

const outcomes: Record<string, [string, string, string]> = {
  apriori: ['Count itemsets in a basket of purchases', 'Prune candidates using minimum support', 'Compare Apriori with FP-Growth'],
  'association-rules': ['Read the two sides of a rule', 'Calculate support, confidence and lift', 'Spot a misleading rule with high confidence'],
  'scikit-learn-essentials': ['Fit a model and predict on held-out rows', 'Combine preprocessing and training in a pipeline', 'Compare settings with GridSearchCV'],
  'interview-preparation-strategy': ['Identify the rounds for your target role', 'Build a weekly practice schedule', 'Rehearse an answer and review the gaps'],
  'train-test-split': ['Separate training, validation and test data', 'Keep one customer in a single split', 'Choose when to stratify or split by time'],
  'confusion-matrix': ['Read predicted and actual classes', 'Distinguish false alarms from missed cases', 'Calculate precision, recall and F1'],
  'cross-validation': ['Explain why one split can be misleading', 'Choose a validation strategy', 'Count the fits in a nested evaluation'],
};

// Helper to determine difficulty based on category
function getDifficultyLevel(category: string, override?: string): 'Beginner' | 'Intermediate' | 'Advanced' {
  if (override === 'Beginner' || override === 'Intermediate' || override === 'Advanced') {
    return override;
  }
  const cat = category.toLowerCase();
  if (cat.includes('foundation') || cat.includes('python')) return 'Beginner';
  if (cat.includes('deep learning') || cat.includes('generative') || cat.includes('agentic') || cat.includes('llm') || cat.includes('mlops') || cat.includes('interview')) {
    return 'Advanced';
  }
  return 'Intermediate';
}

export function LessonHeader({
  title,
  description,
  category,
  categoryId,
  module,
  topicId,
  difficulty,
  readTimeMinutes,
  updatedDate,
  learningOutcomes,
}: LessonHeaderProps) {
  const cleanCategory = category.replace(/^\d+\.\s*/, '');
  const diffLevel = getDifficultyLevel(category, difficulty);
  const [copied, setCopied] = useState(false);
  const { isCompleted, toggleCompleted } = useProgress();
  const completed = topicId ? isCompleted(topicId) : false;

  const isRag = topicId === 'rag';
  const recordedDate = topicId ? getTopicDateModified(topicId) : undefined;
  const effectiveUpdatedDate = updatedDate ?? (recordedDate ? `Recorded revision: ${recordedDate}` : undefined);
  const defaultOutcomes: [string, string, string] = isRag
    ? [
        'Two-phase architecture: offline indexing vs real-time retrieval',
        'Source citation mechanisms, context boundaries & failure modes',
        'When to choose standard prompting vs RAG vs fine-tuning',
      ]
    : [
        'Understand the topic and its purpose',
        'Explore the explanations and examples provided',
        'Connect the topic to your next learning step',
      ];
  const sectionLinks = topicId && shortcuts[topicId];
  const effectiveOutcomes = learningOutcomes ?? outcomes[topicId ?? ""] ?? defaultOutcomes;

  const difficultyColors = {
    Beginner: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    Intermediate: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    Advanced: 'bg-purple-50 text-purple-700 border-purple-200/80',
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore copy error
    }
  };

  const shareOnTwitter = () => {
    const text = encodeURIComponent(`Master ${title} on @LearnMLAcademy`);
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank', 'noopener,noreferrer');
  };

  const shareOnLinkedIn = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <header className="mb-8 border-b border-slate-200/80 pb-7">
      {/* Crisp Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
          <li>
            <Link to="/" className="text-slate-600 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-xs transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li>
            <Link to="/curriculum" className="text-slate-600 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-xs transition-colors">
              Curriculum
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li>
            <Link to={categoryId ? `/curriculum#module-${categoryId}` : "/curriculum"} className="font-semibold text-slate-700 underline-offset-4 hover:underline">{cleanCategory}</Link>
          </li>
          {module && (
            <>
              <li aria-hidden="true">›</li>
              <li>
                <span className="text-slate-500">{module}</span>
              </li>
            </>
          )}
          <li aria-hidden="true">›</li>
          <li className="min-w-0 break-words text-slate-600" aria-current="page">
            <span>{title}</span>
          </li>
        </ol>
      </nav>

      {/* Meta Badges Row & Quick Actions */}
      <div data-nosnippet="" className="flex flex-wrap items-center justify-between gap-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-2 text-slate-500">
          {/* Difficulty Badge */}
          <span
            className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 font-bold uppercase tracking-wider text-[11px] ${difficultyColors[diffLevel]}`}
          >
            <Compass className="h-3 w-3" />
            {diffLevel}
          </span>

          <span className="text-slate-300" aria-hidden="true">·</span>

          {typeof readTimeMinutes === 'number' && Number.isFinite(readTimeMinutes) && readTimeMinutes > 0 && (
            <span className="inline-flex items-center gap-1 font-medium">
              <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span>About {readTimeMinutes} min read</span>
            </span>
          )}

          {effectiveUpdatedDate && (
            <span className="inline-flex items-center gap-1 font-medium">
              <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span>{effectiveUpdatedDate}</span>
            </span>
          )}

          {/* Interactive Tag */}
          <span className="hidden md:inline-flex items-center gap-1 text-indigo-600 font-semibold">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Open-Access Tutorial</span>
          </span>
        </div>

        {/* Quick Actions: Complete toggle + Social Share */}
        <div className="flex items-center gap-2 shrink-0">
          {topicId && (
            <button
              type="button"
              onClick={() => toggleCompleted(topicId)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 sm:px-2.5 sm:py-1 text-xs font-bold transition-all shadow-2xs ${
                completed
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 hover:border-emerald-400'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50/40'
              }`}
            >
              <CheckCircle2
                className={`h-3.5 w-3.5 ${
                  completed ? 'text-emerald-600 fill-emerald-100' : 'text-slate-400'
                }`}
              />
              <span>{completed ? 'Completed' : 'Mark as Complete'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopyLink}
            title="Copy lesson link"
            className="hidden sm:inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:border-indigo-300 hover:text-indigo-600 transition"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-600" />
                <span className="text-emerald-700">Copied</span>
              </>
            ) : (
              <>
                <Share2 className="h-3 w-3" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>
      </div>

      <p data-nosnippet="" className="mt-3 text-xs text-slate-600">Published by <Link to="/about" className="font-semibold text-indigo-700 underline underline-offset-2">LearnMLAcademy</Link> · Written by <Link rel="author" to="/about" className="text-indigo-700 underline underline-offset-2">Prateek Sharan</Link> · <Link to="/contact" className="text-indigo-700 underline underline-offset-2">Suggest a correction</Link></p>

      {/* Main Title */}
      <h1 className="mt-3.5 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl leading-[1.2]">
        {title}
      </h1>

      {/* Synopsis / Executive Summary */}
      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base max-w-3xl">
        {description}
      </p>

      {topicId && <LessonVideos key={topicId} topicId={topicId} title={title} />}

      {/* Key Takeaways / What You'll Learn Banner (Modern Doc Standard) */}
      <div data-nosnippet="" className="mt-5 rounded-xl border border-indigo-100 bg-gradient-to-r from-indigo-50/70 via-white to-purple-50/50 p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-900">
          <Sparkles className="h-4 w-4 text-indigo-600" />
          <span>What you will master in this lesson</span>
        </div>
        <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-slate-700">
          {effectiveOutcomes.map((outcome, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600 shrink-0 mt-0.5" />
              <span>{outcome}</span>
            </div>
          ))}
        </div>
        {sectionLinks && (
          <nav aria-label="Jump to a lesson section" className="mt-3 flex flex-wrap gap-x-4 border-t border-indigo-100 pt-1">
            {sectionLinks.map(({ label, id }) => (
              <a key={id} href={`#${id}`} data-lesson-shortcut=""
                className="inline-flex min-h-11 items-center rounded text-sm font-semibold text-indigo-800 underline underline-offset-4 hover:text-indigo-950 focus-visible:ring-2 focus-visible:ring-indigo-600">
                {label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
