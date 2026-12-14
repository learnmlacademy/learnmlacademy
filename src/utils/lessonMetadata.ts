import { seoData as base, getSEOData as fallback } from './seoData';

// The base registry is source-pinned with nine previously approved lesson
// corrections. Keep their exact revisions intact when editing search copy.
const revisions: typeof base = {
  "apriori": {
    "title": "Apriori Algorithm Explained Step by Step with Python",
    "description": "Find frequent itemsets in a shopping basket, prune candidates using minimum support and run Apriori in Python with mlxtend. Compare it with FP-Growth."
  },
  "scikit-learn-essentials": {
    "title": "Scikit-learn Tutorial for Beginners with Python Examples",
    "description": "Train and evaluate a model in Python with scikit-learn. Follow the steps from splitting data and preprocessing to fitting a pipeline and tuning it."
  },
  "interview-preparation-strategy": {
    "title": "How to Improve Your ML Skills for Technical Interviews",
    "description": "Build a weekly practice plan for machine learning interviews. Identify gaps in your skills, rehearse technical answers and explain your project decisions."
  },
  "association-rules": {
    "title": "Association Rule Mining with Support, Confidence and Lift",
    "description": "Use a small market basket to calculate support, confidence and lift. Learn when an association rule is useful and how to generate rules in Python."
  },
  "train-test-split": {
    "title": "Train Test Split in Python with sklearn train_test_split",
    "description": "Split data into training, validation and test sets with scikit-learn. Compare random, stratified, grouped and time-based splits to prevent data leakage."
  },
  "confusion-matrix": {
    "title": "Confusion Matrix Explained with Precision and Recall",
    "description": "Read a confusion matrix, identify false positives and false negatives, then calculate accuracy, precision, recall and F1 from the same predictions."
  },
  "types-of-ml": {
    "title": "Types of Machine Learning Explained with Examples",
    "description": "Compare supervised, unsupervised and reinforcement learning. See how labels, rewards and available data guide your choice of learning method."
  },
  "cross-validation": {
    "title": "K-Fold Cross-Validation Explained with Python Examples",
    "description": "See why a single train test split can mislead you. Compare validation strategies, count model fits in nested cross-validation and avoid data leakage."
  },
  "roc-auc": {
    "title": "How to Read an ROC Curve and Calculate AUC",
    "description": "Trace the true and false positive rates as a classification threshold changes. Calculate AUC from ranked pairs, including tied scores, and interpret it."
  },
  "dbscan": {
    "title": "DBSCAN Clustering Explained with Python Examples",
    "description": "Learn how DBSCAN groups nearby points by density. Identify core, border and noise points, choose eps and min_samples and try clustering in Python."
  },
  "bagging": {
    "title": "Bagging in Machine Learning and Bootstrap Sampling",
    "description": "See how bootstrap samples create different training sets, why combining predictions reduces variance and how bagging differs from a random forest."
  },
  "adaboost": {
    "title": "AdaBoost Explained with a Worked Example and Python",
    "description": "Follow a loan example to see how AdaBoost changes sample weights after each error, combines weak learners and makes a final classification in Python."
  },
  "xgboost": {
    "title": "How the XGBoost Algorithm Works with Python Examples",
    "description": "Follow how XGBoost adds trees to improve earlier predictions. Explore its objective, regularization and efficiency, then try the algorithm in Python."
  },
  "handling-missing-data": {
    "title": "How to Handle Missing Data in Machine Learning",
    "description": "Detect missing values, investigate why data is absent and compare dropping rows with imputation. Practice preparing incomplete data for a model in Python."
  },
  "numpy-essentials": {
    "title": "NumPy Tutorial for Machine Learning with Python Examples",
    "description": "Create and slice NumPy arrays, compare them with Python lists and use vectorized operations and summary statistics to work with machine learning data."
  },
  "gradient-descent": {
    "title": "Gradient Descent Explained Step by Step with Python",
    "description": "Follow the steps of a gradient descent update, from calculating the cost and gradient to choosing a learning rate and checking whether the loss falls."
  },
  "tsne": {
    "title": "How t-SNE Works for Data Visualization in Python",
    "description": "Explore how t-SNE maps high-dimensional data into two dimensions. Prepare inputs in Python and learn what nearby points in the plot can tell you."
  },
  "reinforcement-learning-intro": {
    "title": "How Reinforcement Learning Works with Actions and Rewards",
    "description": "Follow an agent as it takes actions and receives rewards. Explore the tradeoff between trying new actions and using what the agent has learned."
  },
  "kmeans": {
    "title": "K-Means Clustering Explained Step by Step with Python",
    "description": "Learn how K-Means assigns points to the nearest centroid, updates cluster centers and measures distance. Follow the steps and try the method in Python."
  },
  "pca": {
    "title": "Principal Component Analysis (PCA) Explained with Python",
    "description": "Use variance and covariance to understand how PCA creates new axes. Follow the steps to reduce dimensions and check how much variation is retained."
  },
  "svm": {
    "title": "Support Vector Machines Explained with Margins and Kernels",
    "description": "See how an SVM chooses a decision boundary using support vectors. Compare hard and soft margins and explore how kernels handle nonlinear data."
  },
  "deep-learning-intro": {
    "title": "Deep Learning for Beginners from Pixels to Predictions",
    "description": "Trace how a neural network turns pixels into a prediction. See how hidden layers learn features and why deep learning depends on data and computing power."
  },
  "logistic-regression": {
    "title": "Logistic Regression Explained with Sigmoid and Python",
    "description": "See how logistic regression turns a weighted sum into a probability. Explore the sigmoid function and how a threshold converts a score into a class."
  },
  "lasso-regression": {
    "title": "Lasso Regression and L1 Feature Selection Explained",
    "description": "Learn how Lasso regression uses an L1 penalty to shrink coefficients to zero, select features and control overfitting. Compare its behavior with Ridge."
  },
  "naive-bayes": {
    "title": "Naive Bayes Classifier Explained with a Worked Example",
    "description": "Work through a prediction using Bayes’ theorem. Explore the independence assumption, compare Naive Bayes variants and handle zero probabilities."
  },
  "multi-armed-bandits": {
    "title": "Multi-Armed Bandits and the Exploration Tradeoff",
    "description": "Use a three-choice example to see how a bandit learns from rewards. Decide when to explore an uncertain option and when to exploit the best one so far."
  },
  "project-image-classification": {
    "title": "Image Classification Project Using Transfer Learning",
    "description": "Plan an image classification project using transfer learning. Follow the workflow from preparing images and setup to evaluating predictions."
  }
};

export const seoData = { ...base, ...revisions };

export function getSEOData(id: string, defaultTitle: string) {
  return revisions[id] ?? fallback(id, defaultTitle);
}
