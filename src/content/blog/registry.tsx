import React from 'react';
import { TopMLAlgorithmsContent } from './top-ml-algorithms-explained';
import { MLInterviewPrepContent } from './ml-interview-prep-guide';
import { DeepLearningInterviewPrepContent } from './deep-learning-interview-prep-guide';
import { GenerativeAIInterviewPrepContent } from './generative-ai-interview-prep-guide';
import { LLMRAGInterviewPrepContent } from './llm-rag-interview-prep-guide';
import { AgenticAIInterviewPrepContent } from './agentic-ai-interview-prep-guide';
import { AIEngineeringMLOpsInterviewPrepContent } from './ai-engineering-mlops-interview-prep-guide';
import { BlogContent_overfitting_underfitting_guide } from './overfitting-underfitting-guide';
import { BlogContent_feature_engineering_tips } from './feature-engineering-tips';
import { BlogContent_xgboost_vs_random_forest } from './xgboost-vs-random-forest';
import { BlogContent_what_is_rag } from './what-is-rag';

// ─────────────────────────────────────────────────────────────────────────────
// BLOG CONTENT MAP
// When you add a new blog post:
// 1. Create the content file in src/content/blog/[slug].tsx
// 2. Import the component above
// 3. Add it to this map below with the slug as the key
// ─────────────────────────────────────────────────────────────────────────────
export const contentMap: Record<string, React.ReactNode> = {
  'top-ml-algorithms-explained': <TopMLAlgorithmsContent />,
  'ml-interview-prep-guide': <MLInterviewPrepContent />,
  'deep-learning-interview-prep-guide': <DeepLearningInterviewPrepContent />,
  'generative-ai-interview-prep-guide': <GenerativeAIInterviewPrepContent />,
  'llm-rag-interview-prep-guide': <LLMRAGInterviewPrepContent />,
  'agentic-ai-interview-prep-guide': <AgenticAIInterviewPrepContent />,
  'ai-engineering-mlops-interview-prep-guide': <AIEngineeringMLOpsInterviewPrepContent />,
  'overfitting-underfitting-guide': <BlogContent_overfitting_underfitting_guide />,
  'feature-engineering-tips': <BlogContent_feature_engineering_tips />,
  'xgboost-vs-random-forest': <BlogContent_xgboost_vs_random_forest />,
  'what-is-rag': <BlogContent_what_is_rag />,
};
