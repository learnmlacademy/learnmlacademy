import { projectPortfolio } from '../data/projectPortfolio';
import { curriculum } from '../data/curriculum';
import { blogPosts } from '../data/blog';
import { BLOG_MODIFICATION_DATES, PROJECT_MODIFICATION_DATES } from './revisionDates';
import * as seo from './seo';

export const BASE_URL = 'https://www.learnmlacademy.com';

interface PageMetadata {
  route: string;
  title: string;
  description: string;
  kind: string;
  heading?: string;
  category?: string;
  dateModified?: string;
  publishedDate?: string;
  schema?: string;
  image?: string;
}

const staticMeta = new Map<string, { title: string; description: string }>([
  ['/', {
    title: 'Free Machine Learning Tutorials & Projects | LearnMLAcademy',
    description: 'Start with Python, train your first model and check its predictions. Follow free lessons, practice quizzes and project handbooks from machine learning to RAG.',
  }],
  ['/curriculum', {
    title: 'Machine Learning Roadmap for Beginners | LearnMLAcademy',
    description: 'Follow a free machine learning roadmap from Python and data preparation to ML algorithms, projects, deep learning, generative AI and production systems.',
  }],
  ['/about', {
    title: 'About LearnMLAcademy: AI & Machine Learning Education',
    description: 'Learn about LearnMLAcademy and its beginner-first approach to teaching Machine Learning, Deep Learning, Generative AI, LLMs, and Agentic AI with code.',
  }],
  ['/blog', {
    title: 'Machine Learning & AI Engineering Blog | LearnMLAcademy',
    description: 'Compare algorithms, troubleshoot overfitting and explore RAG with practical guides. Prepare for ML, deep learning and AI engineering interviews.',
  }],
  ['/cheatsheet', {
    title: 'Free ML Interview Cheatsheet | LearnMLAcademy',
    description: 'Get the free LearnMLAcademy interview cheatsheet with practical questions and answers covering core ML, evaluation, deep learning and system design.',
  }],
  ['/projects', {
    title: '12 Machine Learning Projects with Code | LearnMLAcademy',
    description: 'Build 12 Python machine learning and AI projects with step-by-step handbooks, downloadable source code, datasets, tests, and working applications.',
  }],
  ['/projects/retail-forecasting', {title: 'Retail Sales Forecasting Handbook | LearnMLAcademy', description: 'Build a real UK retail sales forecasting system with leakage-safe lag features, chronological splits, baseline evaluation, Streamlit, and complete code.'}],
  ['/projects/disaster-tweets', {title: 'Disaster Tweet NLP Classifier Handbook | LearnMLAcademy', description: 'Build a real disaster-language classifier from Kaggle tweets using TF-IDF, Naive Bayes, Logistic Regression, validation, metrics and complete runnable code.'}],
  ['/projects/digit-recognizer', {title: 'Digit Recognizer — Complete CNN Handbook | LearnMLAcademy', description: 'Train a real PyTorch CNN from scratch on 1797 handwritten digit examples and build a Streamlit digit recognition app with all code and numerical exercises.'}],
  ['/projects/titanic-survival', {
    title: 'Titanic Survival Predictor Project Handbook | LearnMLAcademy',
    description: 'Build a complete Titanic machine-learning classifier from scratch to a tested Streamlit web app with five models, cross-validation, and performance tuning.',
  }],
  ['/projects/house-price', {
    title: 'House Price Predictor Project Handbook | LearnMLAcademy',
    description: 'Build an end-to-end Ames house price predictor from an empty folder to a tested Streamlit app using Python, scikit-learn regression, and XGBoost models.',
  }],
  ['/projects/movie-recommender', {
    title: 'Movie Recommender System Project Handbook | LearnMLAcademy',
    description: 'Build a Netflix-style educational movie recommender using synthetic ratings, content similarity, collaborative filtering, hybrid ranking, and Streamlit.',
  }],
  ['/projects/credit-card-fraud', {
    title: 'Credit Card Fraud Detector Project Handbook | LearnMLAcademy',
    description: 'Build an imbalanced credit card fraud detector using OpenML data, SMOTE, class weighting, Random Forest, precision-recall tuning, tests, and Streamlit.',
  }],
  ['/projects/customer-segmentation', {
    title: 'Customer Segmentation: RFM, K-Means & PCA | LearnMLAcademy',
    description: 'Build customer segments from 541,909 retail transactions using RFM analysis, K-Means clustering, DBSCAN, PCA dimensionality reduction, and Streamlit.',
  }],
  ['/projects/pdf-rag/semantic', {
    title: 'Semantic PDF RAG Assistant Handbook | LearnMLAcademy',
    description: 'Build a semantic PDF search assistant with local MiniLM ONNX embeddings, page-bound tokens, cosine similarity ranking, reranking, and Streamlit app code.',
  }],
  ['/projects/pdf-rag', {
    title: 'Chat With Your PDFs — RAG Project Handbook | LearnMLAcademy',
    description: 'Build a page-aware PDF RAG assistant with real Python code, TF-IDF, cosine similarity, source citations, Streamlit web interface, and automated tests.',
  }],
  ['/projects/ai-content-creator', {
    title: 'ChatGPT-Style AI Content Creator Handbook | LearnMLAcademy',
    description: 'Create a real Streamlit content studio using Python, structured JSON, Pydantic, optional OpenAI generation, writing modes, tests and complete copyable code.',
  }],
  ['/projects/ai-research-assistant', {
    title: 'AI Research Assistant Agent Handbook | LearnMLAcademy',
    description: 'Build a Perplexity-style educational research assistant from scratch using a bounded agent, source reading, citation verification, tests, and Streamlit.',
  }],
  ['/projects/model-to-production', {
    title: 'Model to Production: FastAPI, Docker & CI | LearnMLAcademy',
    description: 'Take a trained ML model from laptop to production using a tested FastAPI service with validation, Docker, CI, model versioning, drift checks, and rollback.',
  }],
  ['/contact', {
    title: 'Contact Us | LearnMLAcademy',
    description: 'Get in touch with the LearnMLAcademy team for feedback, lesson suggestions, corrections, or partnerships.',
  }],
  ['/privacy', {
    title: 'Privacy Policy | LearnMLAcademy',
    description: 'Read the LearnMLAcademy privacy policy to learn how site information is collected, used, stored, and handled when you visit or use our services.',
  }],
  ['/terms', {
    title: 'Terms of Service | LearnMLAcademy',
    description: 'Read the LearnMLAcademy terms of service for details about website use, educational content, user responsibilities, and important service conditions.',
  }],
  ['/disclaimer', {
    title: 'Disclaimer | LearnMLAcademy',
    description: 'Read the LearnMLAcademy disclaimer for important information about educational content, accuracy, external links, and limits of website information.',
  }],
]);


// Each image is a real, previously verified app screenshot in public/.
// An absolute og:image is required by many social-sharing crawlers.
const projectEvidence = new Map<string, [string, string]>([
  ['/projects/titanic-survival', ['titanic/titanic-app-form.png', 'titanic-survival-predictor']],
  ['/projects/house-price', ['house-price/streamlit-house-price-app.png', 'house-price-predictor']],
  ['/projects/credit-card-fraud', ['credit-card-fraud/fraud-app-form.png', 'credit-card-fraud']],
  ['/projects/customer-segmentation', ['customer-segmentation/customer-segmentation-app.png', 'customer-segmentation']],
  ['/projects/retail-forecasting', ['retail-forecasting/desktop-app.png', 'retail-forecasting']],
  ['/projects/movie-recommender', ['movie-recommender/movie-recommender-form.png', 'movie-recommender']],
  ['/projects/disaster-tweets', ['disaster-tweets/desktop-app.png', 'disaster-tweets']],
  ['/projects/digit-recognizer', ['digit-recognizer/desktop-app.png', 'digit-recognizer']],
  ['/projects/ai-content-creator', ['ai-content-creator/content-studio-desktop-form.png', 'ai-content-studio']],
  ['/projects/pdf-rag', ['pdf-rag/pdf-rag-app-desktop-form.png', 'pdf-rag']],
  ['/projects/pdf-rag/semantic', ['pdf-rag-semantic/01-index-built.png', 'pdf-rag-assistant']],
  ['/projects/ai-research-assistant', ['ai-research-assistant/research-desktop-question.png', 'ai-research-assistant']],
  ['/projects/model-to-production', ['model-to-production/api-swagger-docs.png', 'model-to-production']],
]);

export function projectRepository(route: string) {
  const evidence = projectEvidence.get(route);
  if (!evidence) throw new Error('Unknown project: ' + route);
  return 'https://github.com/learnmlacademy/learnmlacademy/tree/main/projects/' + evidence[1];
}

function projectSchema(route: string, meta: { title: string; description: string }, image: string) {
  const canonical = BASE_URL + route;
  const repository = projectRepository(route);
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['TechArticle', 'LearningResource'],
        '@id': `${canonical}#article`,
        url: canonical,
        headline: meta.title,
        name: meta.title,
        description: meta.description,
        educationalLevel: projectPortfolio.find(project => route === '/projects/' + project.id)?.level,
        learningResourceType: 'Project Handbook',
        dateModified: PROJECT_MODIFICATION_DATES[route],
        inLanguage: 'en-US',
        isAccessibleForFree: true,
        image: BASE_URL + image,
        author: { "@type": "Organization", "name": "LearnMLAcademy",
          url: `${BASE_URL}/about`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'LearnMLAcademy',
          url: BASE_URL,
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/favicon.svg`,
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: BASE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects',
            item: `${BASE_URL}/projects`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: meta.title,
            item: canonical,
          },
        ],
      },
      {
        '@type': 'SoftwareSourceCode',
        name: meta.title,
        description: meta.description,
        url: canonical,
        codeRepository: repository,
        programmingLanguage: 'Python',
        isAccessibleForFree: true,
      },
      {
        '@type': 'HowTo',
        name: meta.title,
        description: meta.description,
        url: canonical,
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Get the verified source', text: 'Open the project repository and follow the learner handbook.' },
          { '@type': 'HowToStep', position: 2, name: 'Set up the environment', text: 'Install dependencies using the project-specific instructions and requirements file.' },
          { '@type': 'HowToStep', position: 3, name: 'Build, evaluate, and verify', text: 'Run the documented training or retrieval steps, run tests, and inspect the observed results.' },
          { '@type': 'HowToStep', position: 4, name: 'Run the demo', text: 'Launch the documented application locally and complete the handbook experiments.' },
        ],
      },
    ],
  });
}

export function getPages(path?: string) {
  const topics = curriculum.flatMap((category) =>
    category.subtopics.map((subtopic) => ({
      id: subtopic.id,
      title: subtopic.title,
      category: category.title,
      difficulty: subtopic.difficulty,
    })),
  );

  if (topics.length !== 167) {
    throw new Error(`Expected 167 canonical lesson routes, found ${topics.length}.`);
  }

  const pages: PageMetadata[] = [
    ...Array.from(staticMeta).filter(([route]) => !path || path === route).map(([route, meta]) => {
      const evidence = projectEvidence.get(route);
      return {
        route, ...meta, kind: 'static',
        ...(evidence ? {
          image: '/project-handbooks/' + evidence[0],
          category: 'Hands-on Projects',
          dateModified: PROJECT_MODIFICATION_DATES[route],
          schema: projectSchema(route, meta, '/project-handbooks/' + evidence[0]),
        } : {}),
      };
    }),
    ...topics.filter(topic => !path || path === `/learn/${topic.id}`).map((topic) => {
      const meta = seo.getSEOData(topic.id, topic.title);
      return {
        route: `/learn/${topic.id}`, ...meta, kind: 'lesson',
        heading: topic.title, category: topic.category,
        dateModified: seo.getTopicDateModified(topic.id),
        schema: seo.getLearningResourceSchema(topic.id, meta.title, meta.description, topic.category, topic.difficulty, topic.title),
      };
    }),
    ...blogPosts.filter(post => !path || path === `/blog/${post.slug}`).map((post) => {
      const canonical = `${BASE_URL}/blog/${post.slug}`;
      const title = post.seoTitle ?? `${post.title} | LearnMLAcademy Blog`;
      const description = seo.fitMetaDescription(post.seoDescription ?? post.excerpt);
      const dateModified = BLOG_MODIFICATION_DATES[post.slug];
      const blogSchema = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': ['TechArticle', 'LearningResource'],
            '@id': `${canonical}#article`,
            url: canonical,
            headline: title,
            name: post.title,
            description: description,
            educationalLevel: post.tags?.includes('beginner') ? 'Beginner' : 'Intermediate',
            learningResourceType: 'Guide',
            inLanguage: 'en-US',
            isAccessibleForFree: true,
            image: `${BASE_URL}/og-image.png`,
            datePublished: post.date,
            dateModified,
            timeRequired: `PT${post.readTime}M`,
            author: seo.founder,
            publisher: {
              '@type': 'Organization',
              founder: seo.founder,
              name: 'LearnMLAcademy',
              url: BASE_URL,
              logo: {
                '@type': 'ImageObject',
                url: `${BASE_URL}/favicon.svg`,
              },
            },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${canonical}#breadcrumb`,
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: BASE_URL,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Blog',
                item: `${BASE_URL}/blog`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: post.title,
                item: canonical,
              },
            ],
          },
        ],
      });
      return {
        route: `/blog/${post.slug}`,
        title,
        description,
        heading: post.title,
        publishedDate: post.date,
        dateModified,
        category: post.category,
        schema: blogSchema,
        kind: 'blog',
      };
    }),
  ];

  if (new Set(pages.map((page) => page.route)).size !== pages.length) {
    throw new Error('Duplicate prerender routes.');
  }
  return pages.map((page) => ({ ...page, canonical: `${BASE_URL}${page.route}` }));
}
