// Dates of substantive revisions merged into main. Keep undated routes absent.
// Shared modules are mapped to the lessons that actually show the changed material.
// The historical dates in seoData are part of the protected lesson snapshot.
export const TOPIC_MODIFICATION_DATES: Readonly<Record<string, string>> = {
  'agent-context-engineering': '2026-12-08', // 736fc00
  'agent-evaluation-safety': '2026-12-08', // 736fc00
  'agent-frameworks': '2026-12-08', // 736fc00
  'agent-memory': '2026-12-08', // 736fc00
  'agent-observability-deployment': '2026-12-08', // 736fc00
  'agent-security': '2026-12-08', // 736fc00
  'agent-state-graphs': '2026-12-08', // 736fc00
  'agentic-ai-intro': '2026-12-08', // 736fc00
  'agentic-rag': '2026-12-08', // 736fc00
  'audio-music-video-generation': '2026-12-08', // 736fc00
  'browser-computer-use-agents': '2026-12-08', // 736fc00
  'building-ai-agent': '2026-12-08', // 736fc00
  'building-genai-apps': '2026-12-08', // 736fc00
  'choosing-generative-model': '2026-12-08', // 736fc00
  'controlling-diffusion-models': '2026-12-08', // 736fc00
  'diffusion-models': '2026-12-08', // 736fc00
  'durable-long-running-agents': '2026-12-08', // 736fc00
  'efficient-llm-serving': '2026-12-08', // 736fc00
  'evaluating-generative-models': '2026-12-08', // 736fc00
  'finetuning-image-models': '2026-12-08', // 736fc00
  'gans': '2026-12-08', // 736fc00
  'genai-deployment': '2026-12-08', // 736fc00
  'generative-ai-intro': '2026-12-08', // 736fc00
  'generative-vs-discriminative': '2026-12-08', // 736fc00
  'how-generative-models-learn': '2026-12-08', // 736fc00
  'instruction-tuning-rlhf': '2026-12-08', // 736fc00
  'llm-evaluation': '2026-12-08', // 736fc00
  'llm-hallucinations-safety': '2026-12-08', // 736fc00
  'llm-intro': '2026-12-08', // 736fc00
  'model-context-protocol': '2026-12-08', // 736fc00
  'multi-agent-systems': '2026-12-08', // 736fc00
  'multimodal-ai': '2026-12-08', // 736fc00
  'planning-reflection': '2026-12-08', // 736fc00
  'pretraining-finetuning': '2026-12-08', // 736fc00
  'prompt-engineering': '2026-12-08', // 736fc00
  'rag': '2026-12-08', // 736fc00
  'reasoning-models': '2026-12-08', // 736fc00
  'responsible-generative-ai': '2026-12-08', // 736fc00
  'stable-latent-diffusion': '2026-12-08', // 736fc00
  'synthetic-data': '2026-12-08', // 736fc00
  'tokenization-embeddings': '2026-12-08', // 736fc00
  'transformers-attention': '2026-12-08', // 736fc00
  'vae': '2026-12-08', // 736fc00
  'vector-databases': '2026-12-08', // 736fc00
  'confusion-matrix': '2026-12-08', // cfc35a9
  'roc-auc': '2026-12-08', // cfc35a9
  'train-test-split': '2026-12-08', // cfc35a9
  'lasso-regression': '2026-12-08', // d789020
  'polynomial-regression': '2026-12-08', // d789020
  'svm': '2026-12-08', // d789020
  'what-is-ml': '2026-12-08', // f6cad18
  'activation-functions': '2026-12-09', // 051a07f
  'backpropagation': '2026-12-09', // 051a07f
  'bias-variance': '2026-12-09', // 0d34844
  'cross-validation': '2026-12-09', // 0d34844
  'overfitting-underfitting': '2026-12-09', // 0d34844
  'multi-armed-bandits': '2026-12-09', // 151b568
  'data-visualization': '2026-12-09', // 30ff039
  'eda': '2026-12-09', // 30ff039
  'feature-scaling': '2026-12-09', // 30ff039
  'exponential-smoothing': '2026-12-09', // 3c47f6e
  'autoencoders': '2026-12-09', // 3dd3c85
  'cnn-architectures-resnet': '2026-12-09', // 78724b2
  'boosting': '2026-12-09', // 8ca4df3
  'gradient-boosting': '2026-12-09', // 8ca4df3
  'handling-missing-data': '2026-12-09', // 910082a
  'hyperparameter-tuning': '2026-12-09', // 910082a
  'deep-learning-optimizers': '2026-12-09', // 98df71a
  'forecasting-basics': '2026-12-09', // 9c39778
  'moving-average': '2026-12-09', // 9c39778
  'online-learning': '2026-12-09', // 9c39778
  'semi-supervised': '2026-12-09', // 9c39778
  'association-rules': '2026-12-09', // a356466
  'cost-functions': '2026-12-09', // a356466
  'grid-random-search': '2026-12-09', // a356466
  'classification-intro': '2026-12-09', // a57c9f5
  'regression-intro': '2026-12-09', // a57c9f5
  'gradient-descent': '2026-12-09', // aee6d74
  'encoding-categorical': '2026-12-09', // bc30171
  'feature-engineering': '2026-12-09', // bc30171
  'attention-transformers-deep-learning': '2026-12-09', // c8e0c21
  'arima': '2026-12-09', // ca323ba
  'reinforcement-learning-adv': '2026-12-09', // f56dd87
  'reinforcement-learning-intro': '2026-12-09', // f56dd87
  'deep-learning-intro': '2026-12-10', // 2bb74fd
  'math-foundations-deep-learning': '2026-12-10', // 2bb74fd
  'tensors-frameworks-gpus': '2026-12-10', // 2bb74fd
  'data-augmentation-deep-learning': '2026-12-10', // 305bb96
  'self-supervised-few-shot-learning': '2026-12-10', // 305bb96
  'deep-learning-nlp': '2026-12-10', // 40808f9
  'pinn-kan-topological-networks': '2026-12-10', // 40808f9
  'saving-deploying-deep-models': '2026-12-10', // 40808f9
  'graph-neural-networks': '2026-12-10', // 8671b84
  'object-detection': '2026-12-10', // 89ed770
  'state-space-models': '2026-12-10', // ffd3b1e
  'batch-vs-online': '2026-12-11', // 528a6be
  'ml-lifecycle': '2026-12-11', // 528a6be
  'supervised-learning-intro': '2026-12-11', // 528a6be
  'types-of-ml': '2026-12-11', // 528a6be
  'unsupervised-learning-intro': '2026-12-11', // 528a6be
  'ai-engineering-mlops': '2026-12-11', // 707fa96
  'batch-online-inference': '2026-12-11', // 707fa96
  'experiment-tracking-model-registry': '2026-12-11', // 707fa96
  'ml-cicd-continuous-training': '2026-12-11', // 707fa96
  'ml-data-feature-pipelines': '2026-12-11', // 707fa96
  'ml-monitoring-drift': '2026-12-11', // 707fa96
  'ml-system-design': '2026-12-11', // 707fa96
  'production-ai-reliability': '2026-12-11', // 707fa96
  'numpy-essentials': '2026-12-11', // 789f89a
  'pandas-essentials': '2026-12-11', // 789f89a
  'python-for-ml': '2026-12-11', // 789f89a
  'feature-selection': '2026-12-12', // 1259c5e
  'linear-regression': '2026-12-12', // 1259c5e
  'ridge-regression': '2026-12-12', // 1259c5e
  'cnn': '2026-12-12', // 135948f
  'rnn-lstm': '2026-12-12', // 135948f
  'transfer-learning': '2026-12-12', // 135948f
  'transformers-deep-learning': '2026-12-12', // 135948f
  'vision-transformers': '2026-12-12', // 135948f
  'dbscan': '2026-12-12', // 1a27fcf
  'hierarchical': '2026-12-12', // 1a27fcf
  'kmeans': '2026-12-12', // 1a27fcf
  'pca': '2026-12-12', // 1a27fcf
  'tsne': '2026-12-12', // 1a27fcf
  'deep-learning-regularization': '2026-12-12', // 38c13db
  'loss-functions-deep-learning': '2026-12-12', // 38c13db
  'neural-network-training-loop': '2026-12-12', // 38c13db
  'neural-networks': '2026-12-12', // 38c13db
  'weight-initialization': '2026-12-12', // 38c13db
  'advanced-rag': '2026-12-12', // 43d21ea
  'llmops': '2026-12-12', // 43d21ea
  'semantic-search-embeddings': '2026-12-12', // 43d21ea
  'text-generation-decoding': '2026-12-12', // 43d21ea
  'tool-calling': '2026-12-12', // 43d21ea
  'decision-trees': '2026-12-12', // 6850231
  'knn': '2026-12-12', // 6850231
  'logistic-regression': '2026-12-12', // 6850231
  'naive-bayes': '2026-12-12', // 6850231
  'adaboost': '2026-12-12', // 6f7d95a
  'bagging': '2026-12-12', // 6f7d95a
  'random-forest': '2026-12-12', // 6f7d95a
  'xgboost': '2026-12-12', // 6f7d95a
  'apriori': '2026-12-15', // 3b8b483
  'interview-preparation-strategy': '2026-12-15', // 3b8b483
  'scikit-learn-essentials': '2026-12-15', // 3b8b483
};

export function getTopicDateModified(topicId: string): string | undefined {
  return Object.hasOwn(TOPIC_MODIFICATION_DATES, topicId) ? TOPIC_MODIFICATION_DATES[topicId] : undefined;
}

// Project walkthrough corrections in #163 through #165. The semantic extension is separate.
export const PROJECT_MODIFICATION_DATES: Readonly<Record<string, string>> = {
  '/projects/titanic-survival': '2026-12-12',
  '/projects/house-price': '2026-12-12',
  '/projects/credit-card-fraud': '2026-12-12',
  '/projects/customer-segmentation': '2026-12-12',
  '/projects/retail-forecasting': '2026-12-12',
  '/projects/movie-recommender': '2026-12-12',
  '/projects/disaster-tweets': '2026-12-12',
  '/projects/digit-recognizer': '2026-12-12',
  '/projects/ai-content-creator': '2026-12-12',
  '/projects/pdf-rag': '2026-12-12',
  '/projects/ai-research-assistant': '2026-12-12',
  '/projects/model-to-production': '2026-12-12',
};

// Worked interview exercises and the revised RAG pipeline in #184.
export const BLOG_MODIFICATION_DATES: Readonly<Record<string, string>> = {
  'agentic-ai-interview-prep-guide': '2026-12-16',
  'ai-engineering-mlops-interview-prep-guide': '2026-12-16',
  'deep-learning-interview-prep-guide': '2026-12-16',
  'generative-ai-interview-prep-guide': '2026-12-16',
  'llm-rag-interview-prep-guide': '2026-12-16',
  'ml-interview-prep-guide': '2026-12-16',
  'what-is-rag': '2026-12-16',
};
