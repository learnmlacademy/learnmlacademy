import { Link } from 'react-router-dom';
import { getTopicById } from '../../data/curriculum';
import { blogPosts } from '../../data/blog';
import { projectPortfolio } from '../../data/projectPortfolio';

// One decision to practice per path. Each destination links back to the others.
const paths = [
  ['Explore buying patterns', 'Compare products bought together with customers grouped by behavior.', 'association-rules', 'apriori', 'projects/customer-segmentation', 'kmeans'],
  ['Train your first classifier', 'Fit a model, test it on unseen passengers and explain where it makes mistakes.', 'scikit-learn-essentials', 'train-test-split', 'projects/titanic-survival', 'python-ai-ml-interview'],
  ['Evaluate a fraud alert', 'Decide which errors cost more before choosing a threshold.', 'confusion-matrix', 'roc-auc', 'projects/credit-card-fraud', 'ml-interview-questions'],
  ['Choose a regression model', 'Test whether a more flexible model improves predictions on unseen homes.', 'cross-validation', 'projects/house-price', 'blog/overfitting-underfitting-guide', 'bias-variance'],
  ['Forecast future sales', 'Choose features that are available on the day you make a forecast.', 'feature-engineering', 'forecasting-basics', 'projects/retail-forecasting', 'blog/feature-engineering-tips'],
  ['Compare recommendation methods', 'Compare finding similar items with learning from user ratings.', 'knn', 'projects/movie-recommender', 'ml-ai-system-design-interview'],
  ['Classify short messages', 'Contrast a word-count baseline with models that use word order.', 'naive-bayes', 'projects/disaster-tweets', 'deep-learning-nlp'],
  ['Recognize handwritten digits', 'Trace how image features become class predictions and practice explaining the network.', 'cnn', 'projects/digit-recognizer', 'deep-learning-interview-questions', 'blog/deep-learning-interview-prep-guide'],
  ['Control generated text', 'Design a prompt, check the response format and explain how you would evaluate the result.', 'prompt-engineering', 'projects/ai-content-creator', 'blog/generative-ai-interview-prep-guide'],
  ['Check a document answer', 'Compare keyword and semantic retrieval using the same question and verify the citation.', 'blog/what-is-rag', 'projects/pdf-rag', 'projects/pdf-rag/semantic', 'genai-llm-rag-interview'],
  ['Test a research agent', 'Follow a tool call and decide how to handle missing evidence.', 'tool-calling', 'projects/ai-research-assistant', 'agentic-ai-interview', 'blog/agentic-ai-interview-prep-guide'],
  ['Monitor a deployed model', 'Plan a response to changing inputs and explain when to roll back a release.', 'ml-monitoring-drift', 'projects/model-to-production', 'mlops-production-interview', 'blog/ai-engineering-mlops-interview-prep-guide'],
  ['Practice an ML interview', 'Pick a skill, rehearse a technical question and explain a decision from your own project.', 'interview-preparation-strategy', 'blog/ml-interview-prep-guide', 'behavioral-project-interview'],
  ['Compare tree ensembles', 'Explain how the next tree is trained and which validation result would change your choice.', 'bagging', 'random-forest', 'xgboost', 'blog/xgboost-vs-random-forest'],
];

function destination(key: string) {
  if (key === 'projects/pdf-rag/semantic') return { url: '/' + key, label: 'Semantic PDF search' };
  const [section, slug] = key.split('/');
  if (section === 'projects') return { url: '/' + key, label: projectPortfolio.find(p => p.id === slug)?.shortTitle };
  if (section === 'blog') return { url: '/' + key, label: blogPosts.find(p => p.slug === slug)?.title };
  return { url: '/learn/' + key, label: getTopicById(key)?.subtopic.title };
}

export function StudyPath({ route }: { route: string }) {
  const key = route.replace(/^\/(learn\/)?/, '');
  if (!key) return null;
  const match = paths.find(([, , ...steps]) => steps.includes(key));
  if (!match) return null;
  const [name, goal, ...steps] = match;
  return (
    <nav aria-label={name} data-study-path={name} className="mx-auto my-8 max-w-4xl rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5">
      <p className="font-bold text-indigo-950">{name}</p>
      <p className="mt-1 text-sm leading-6 text-slate-700">{goal}</p>
      <ol className="mt-3 grid gap-2 sm:grid-cols-2">
        {steps.map(step => {
          const { url, label } = destination(step);
          if (!label) throw new Error('Unknown study destination ' + step);
          return (
            <li key={url} className="rounded-lg bg-white text-sm font-semibold">
              {url === route
                ? <span aria-current="page" className="block p-3 text-slate-700">{label} · Current page</span>
                : <Link className="block p-3 text-indigo-800 underline underline-offset-4 hover:text-indigo-950" to={url}>{label}</Link>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
