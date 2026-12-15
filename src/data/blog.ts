import readingMinutes from './blogReadingMinutes.json';

// ─────────────────────────────────────────────────────────────────────────────
// BLOG DATA FILE — Add new blog posts here
//
// HOW TO ADD A NEW BLOG POST:
// 1. Add a new entry to the `posts` array below
// 2. Create a new file in src/content/blog/ named [slug].tsx
// 3. Export a React component from that file
// 4. Import and add it to the contentMap in src/content/blog/registry.tsx
//
// That's it — the post will automatically appear on the blog page,
// in the sidebar, in the sitemap, and get its own SEO meta tags.
// ─────────────────────────────────────────────────────────────────────────────

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  excerpt: string;
  category: string;
  readTime: number;   // minutes
  date: string;       // "YYYY-MM-DD"
  tags: string[];
  featured?: boolean;
};

const posts: Omit<BlogPost, 'readTime'>[] = [
  {
    slug: "top-ml-algorithms-explained",
    title: "Top 10 Machine Learning Algorithms Every Data Scientist Should Know",
    seoTitle: "Top 10 Machine Learning Algorithms | Python Guide",
    excerpt: "A practical guide to the most important ML algorithms — what they do, when to use them, and how they compare. Includes Python code for each.",
    category: "Algorithms",
    date: "2026-05-20",
    tags: ["algorithms", "beginner", "python", "scikit-learn"],
    featured: true,
  },
  {
    slug: "ml-interview-prep-guide",
    title: "Complete ML Interview Preparation Guide for FAANG Companies",
    seoTitle: "ML Interview Prep with a Fraud Detection Example",
    seoDescription: "Compare precision and recall for two fraud models, choose a threshold under a review limit and practice explaining the trade-off in an ML interview.",
    excerpt: "Everything you need to ace ML engineer interviews at Google, Amazon, Meta and Microsoft — from theory questions to system design.",
    category: "Career",
    date: "2026-05-15",
    tags: ["interview", "career", "faang", "preparation"],
    featured: true,
  },
  {
    slug: "agentic-ai-interview-prep-guide",
    title: "Agentic AI Interview Preparation Guide",
    seoTitle: "Agentic AI Interview Prep on Safe Retries and Tool Calls",
    seoDescription: "Walk through a booking timeout, prevent duplicate reservations and explain when an AI agent should retry a tool call or ask for human help.",
    excerpt: "Prepare for Agentic AI interviews with a structured plan covering tool calling, planning, memory, MCP, multi-agent systems, safety, evaluation, and deployment.",
    category: "Career",
    date: "2026-10-06",
    tags: ["agentic-ai", "interview", "agents", "mcp", "multi-agent"],
    featured: true,
  },
  {
    slug: "llm-rag-interview-prep-guide",
    title: "LLM & RAG Interview Preparation Guide",
    seoTitle: "RAG Interview Prep on Retrieval vs Generation Errors",
    seoDescription: "Calculate recall at five, test a generator with a known passage and explain how to locate the source of wrong answers in a RAG interview.",
    excerpt: "Prepare for LLM and RAG interviews with a step-by-step plan covering Transformers, embeddings, retrieval, reranking, evaluation, safety, and production LLM systems.",
    category: "Career",
    date: "2026-10-06",
    tags: ["llm", "rag", "interview", "vector-database", "llmops"],
    featured: true,
  },
  {
    slug: "generative-ai-interview-prep-guide",
    title: "Generative AI Interview Preparation Guide",
    seoTitle: "Generative AI Interview Prep on When to Fine-Tune",
    seoDescription: "Decide whether a LoRA adapter will help a design team preserve product labels. Practice weighing image quality, training costs and evaluation.",
    excerpt: "Prepare for Generative AI interviews across generative modelling, VAEs, GANs, diffusion, multimodal AI, fine-tuning, evaluation, safety, and deployment.",
    category: "Career",
    date: "2026-10-06",
    tags: ["generative-ai", "interview", "diffusion", "gans", "multimodal"],
  },
  {
    slug: "deep-learning-interview-prep-guide",
    title: "Deep Learning Interview Preparation Guide",
    seoTitle: "Deep Learning Interview Prep on Loss vs Accuracy",
    seoDescription: "Work through a validation example where accuracy stays flat as loss rises. Practice explaining confidence, generalization and model selection.",
    excerpt: "Prepare for Deep Learning interviews with a structured roadmap covering neural-network fundamentals, CNNs, RNNs, Transformers, training, debugging, and production.",
    category: "Career",
    date: "2026-10-06",
    tags: ["deep-learning", "interview", "neural-networks", "cnn", "transformers"],
  },
  {
    slug: "ai-engineering-mlops-interview-prep-guide",
    title: "AI Engineering & MLOps Interview Preparation Guide",
    seoTitle: "MLOps Interview Prep on When to Roll Back a Model",
    seoDescription: "Practice a model rollout decision when predictions change and labels arrive late. Compare a canary with the previous model and define a rollback rule.",
    excerpt: "Prepare for AI Engineering and MLOps interviews across data pipelines, deployment, CI/CD, monitoring, drift, reliability, and end-to-end ML system design.",
    category: "Career",
    date: "2026-10-06",
    tags: ["mlops", "ai-engineering", "interview", "deployment", "system-design"],
  },
  // ── Add new blog posts below this line ────────────────────────────────────
  // Follow the HOW TO ADD A NEW BLOG POST guide at the top of this file.
  {
    slug: "overfitting-underfitting-guide",
    title: "Overfitting vs Underfitting: How to Diagnose and Fix Both",
    seoTitle: "Overfitting vs Underfitting | Diagnosis & Fixes",
    excerpt: "Learn to diagnose overfitting and underfitting with learning curves, then fix them using regularisation, dropout, early stopping, and other techniques.",
    category: "Fundamentals",
    date: "2026-05-10",
    tags: ["overfitting", "regularisation", "model-evaluation", "bias-variance"],
  },
  {
    slug: "feature-engineering-tips",
    title: "6 Feature Engineering Techniques That Improve Any ML Model",
    seoTitle: "Feature Engineering Techniques for Better ML Models",
    excerpt: "Learn six practical feature engineering techniques for stronger ML models, including missing-value indicators, date encoding, target encoding, and interactions.",
    category: "Data Science",
    date: "2026-05-05",
    tags: ["feature-engineering", "pandas", "preprocessing", "tips"],
  },
  {
    slug: "xgboost-vs-random-forest",
    title: "XGBoost vs Random Forest: Which Should You Choose?",
    seoTitle: "XGBoost vs Random Forest: Which Should You Choose?",
    excerpt: "Compare XGBoost and Random Forest, understand how they differ, when to use each model, and how to tune them effectively with practical code examples.",
    category: "Algorithms",
    date: "2026-04-28",
    tags: ["xgboost", "random-forest", "ensemble", "comparison"],
  },
  {
    slug: "what-is-rag",
    title: "What is RAG (Retrieval-Augmented Generation) and How Does It Work?",
    seoTitle: "How to Build and Test a RAG Pipeline in Python with FAISS",
    seoDescription: "Split a policy document, index its passages with FAISS and test retrieval in Python. See how to cite evidence and decline questions the document cannot answer.",
    excerpt: "Learn how RAG combines LLMs with external knowledge, how its retrieval architecture works, how to build it in Python, and when to use it.",
    category: "Generative AI",
    date: "2026-07-03",
    tags: ["rag", "llm", "generative-ai", "langchain", "vector-database"],
    featured: true,
  },
];

export const blogPosts: BlogPost[] = posts.map(post => {
  const readTime = readingMinutes[post.slug as keyof typeof readingMinutes];
  if (!Number.isInteger(readTime) || readTime < 1) throw new Error('Missing blog reading time for ' + post.slug);
  return { ...post, readTime };
});

export const blogCategories = [...new Set(blogPosts.map(p => p.category))];
