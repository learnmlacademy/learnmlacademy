import { fitMetaDescription } from './seoData';

// The base registry is source-pinned with nine previously approved lesson
// corrections. Keep their exact revisions intact when editing search copy.
export const seoData: Record<string, { title: string; description: string }> = {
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
  },
  "what-is-ml": {
    "title": "What Is Machine Learning? How Models Learn from Data",
    "description": "See how a model learns from student results to predict a new outcome. Compare machine learning with fixed rules and recognize when each approach fits."
  },
  "supervised-learning-intro": {
    "title": "Supervised Learning in ML with Classification and Regression",
    "description": "How does a model learn from labeled examples? Compare classification with regression, follow model training and explore the limits of supervised learning."
  },
  "unsupervised-learning-intro": {
    "title": "Unsupervised Learning Explained with Examples",
    "description": "Explore how algorithms find patterns without labels. Compare clustering, association rules and dimensionality reduction for different kinds of data."
  },
  "batch-vs-online": {
    "title": "Batch Learning vs Online Learning in Machine Learning",
    "description": "Compare periodic retraining with updates from incoming data. Decide which approach suits your model based on cost, latency and changing patterns."
  },
  "ml-lifecycle": {
    "title": "The 7 Stages of the Machine Learning Life Cycle",
    "description": "Follow a house price prediction project through seven stages, from defining the problem and preparing data to deploying and monitoring the model."
  },
  "python-for-ml": {
    "title": "Python for Machine Learning: A Beginner’s Guide",
    "description": "Set up Python for machine learning, review the language features used in data analysis and see where Python libraries fit into a model training workflow."
  },
  "pandas-essentials": {
    "title": "Pandas Tutorial for Machine Learning with DataFrames",
    "description": "Load data into a pandas DataFrame, inspect rows and column types, handle missing values and select the features you need for a machine learning model."
  },
  "eda": {
    "title": "What Is Exploratory Data Analysis (EDA) in Machine Learning?",
    "description": "Use summary statistics and charts to explore a dataset before modeling. See how to spot unusual values and investigate relationships between variables."
  },
  "encoding-categorical": {
    "title": "Encoding Categorical Data in ML with Examples",
    "description": "Decide how to encode categories with or without a natural order. Compare one-hot, ordinal and label encoding and see how each changes the input data."
  },
  "bias-variance": {
    "title": "Bias vs Variance in Machine Learning and the Tradeoff",
    "description": "Learn how bias and variance affect prediction errors. Use training and validation performance to recognize underfitting, overfitting and a good fit."
  },
  "feature-scaling": {
    "title": "Feature Scaling in ML: Normalization vs Standardization",
    "description": "Calculate min-max scaling and standardization, compare their effects on feature values and identify which machine learning algorithms need scaling."
  },
  "feature-engineering": {
    "title": "Feature Engineering in Machine Learning with Examples",
    "description": "Turn raw data into features a model can use. Explore transformations and combinations of existing inputs and see how to avoid leaking the target."
  },
  "feature-selection": {
    "title": "Feature Selection Techniques | LearnMLAcademy",
    "description": "Compare feature selection and feature extraction in machine learning. Try filter, wrapper and embedded methods, then see how PCA creates new features."
  },
  "data-visualization": {
    "title": "Data Visualization in Machine Learning: Charts and Examples",
    "description": "Choose charts for one, two or several variables. Use plots to explore distributions, compare groups and check relationships before training a model."
  },
  "regression-intro": {
    "title": "Regression Algorithms in Machine Learning Compared",
    "description": "See how regression predicts a numeric value, how it differs from classification and when to use linear, polynomial or regularized regression."
  },
  "linear-regression": {
    "title": "Linear Regression Explained with Math and Python",
    "description": "Fit a line to data, interpret the slope and intercept and measure prediction errors. Connect the linear regression equation to a Python example."
  },
  "polynomial-regression": {
    "title": "Polynomial Regression Explained with Examples",
    "description": "See how adding powers of a feature lets a linear model fit curves. Compare different polynomial degrees and learn to spot signs of overfitting."
  },
  "ridge-regression": {
    "title": "Ridge Regression and L2 Regularization Explained",
    "description": "Explore how the L2 penalty shrinks coefficients in ridge regression. See how changing the regularization strength affects model fit and variance."
  },
  "classification-intro": {
    "title": "Classification Algorithms in Machine Learning Compared",
    "description": "Distinguish binary, multiclass and multilabel tasks, compare common classification algorithms and see how a model turns features into a class prediction."
  },
  "decision-trees": {
    "title": "Decision Trees in Machine Learning: Splits, Gini and Entropy",
    "description": "Trace a decision tree from root to leaf. Compare Gini impurity with entropy, see how splits are chosen and learn how to control tree depth."
  },
  "knn": {
    "title": "K-Nearest Neighbors (KNN) Algorithm with Examples",
    "description": "Follow a KNN prediction from distance calculations to a vote or average. See how choosing k and scaling features affect classification and regression."
  },
  "random-forest": {
    "title": "How Random Forest Works: Bagging and Feature Sampling",
    "description": "See how random forests combine trees trained on bootstrap samples. Learn why random feature selection helps and how trees vote or average predictions."
  },
  "boosting": {
    "title": "Boosting Algorithms Explained: Boosting vs Bagging",
    "description": "Compare how boosting and bagging combine weak learners. Follow successive models as they focus on earlier errors and explore common boosting algorithms."
  },
  "gradient-boosting": {
    "title": "Gradient Boosting Explained with Residuals and Loss",
    "description": "Follow a gradient boosting model one tree at a time. Connect residuals to the negative gradient of the loss and see how the learning rate changes updates."
  },
  "hierarchical": {
    "title": "Hierarchical Clustering, Linkage and Dendrograms",
    "description": "Compare agglomerative and divisive clustering, explore how linkage affects which groups merge and read a dendrogram to choose a set of clusters."
  },
  "overfitting-underfitting": {
    "title": "Overfitting vs Underfitting: How to Diagnose and Fix Both",
    "description": "Compare training and validation errors to diagnose overfitting and underfitting. See when to change model complexity or adjust regularization."
  },
  "cost-functions": {
    "title": "Loss and Cost Functions in ML with Worked Examples",
    "description": "Turn prediction errors into a loss value. Compare absolute, squared and Huber losses and see how the choice affects sensitivity to outliers."
  },
  "hyperparameter-tuning": {
    "title": "Hyperparameter Tuning in Machine Learning Explained",
    "description": "Distinguish parameters learned during training from settings you choose. Compare tuning strategies and use validation scores to select a model."
  },
  "grid-random-search": {
    "title": "Grid Search vs Random Search for Hyperparameter Tuning",
    "description": "Compare exhaustive and random sampling of hyperparameter combinations. See how search space size and the training budget affect which method to use."
  },
  "arima": {
    "title": "ARIMA Time Series Forecasting: How p, d and q Work",
    "description": "Use a small time series to understand autoregression, differencing and moving averages. See why stationarity matters and what each ARIMA parameter does."
  },
  "moving-average": {
    "title": "Moving Averages in Time Series: SMA, WMA, EMA and MA(q)",
    "description": "Choose a moving average window, compare simple, weighted and exponential smoothing and see how a rolling average differs from an MA(q) forecasting model."
  },
  "exponential-smoothing": {
    "title": "Exponential Smoothing for Time Series Forecasting in Python",
    "description": "See how recent observations affect a forecast. Compare simple exponential smoothing, Holt’s trend method and Holt-Winters seasonality in Python."
  },
  "forecasting-basics": {
    "title": "Time Series Forecasting Basics: Trends and Seasonality",
    "description": "Identify trends and seasonal patterns, define the forecast origin and horizon and learn why testing a forecast requires keeping observations in time order."
  },
  "semi-supervised": {
    "title": "Semi-Supervised Learning with Labeled and Unlabeled Data",
    "description": "Follow an email classification example to see how a small labeled dataset and a larger unlabeled one can work together in semi-supervised learning."
  },
  "online-learning": {
    "title": "Online Learning in Machine Learning with Streaming Data",
    "description": "Follow a fraud detection model as new transactions arrive. See how incremental updates work and why changes in the data can affect predictions."
  },
  "reinforcement-learning-adv": {
    "title": "How Reinforcement Learning Works: Agents and Rewards",
    "description": "Trace one decision through the reinforcement learning loop. Learn how states, actions and rewards help an agent improve its policy over time."
  },
  "neural-networks": {
    "title": "How Do Neural Networks Work? Layers, Weights and Learning",
    "description": "Follow an input through a neural network. See how weights, biases and activation functions produce a prediction and how training corrects errors."
  },
  "math-foundations-deep-learning": {
    "title": "Math for Deep Learning: Vectors, Matrices and Gradients",
    "description": "Connect the shape of a neural network’s inputs to vectors, matrices and tensors. Learn how derivatives and gradients guide changes to the weights."
  },
  "activation-functions": {
    "title": "Activation Functions in Neural Networks: ReLU vs Sigmoid",
    "description": "See why neural networks need nonlinear activation functions. Compare ReLU, sigmoid and tanh outputs and learn how each affects gradient flow."
  },
  "tensors-frameworks-gpus": {
    "title": "What Is a Tensor in Deep Learning? Shapes, Axes and GPUs",
    "description": "Read tensor shapes and axes, compare elementwise operations with matrix multiplication and see how deep learning frameworks use GPUs for computation."
  },
  "loss-functions-deep-learning": {
    "title": "Loss Functions in Deep Learning: MSE vs Cross-Entropy",
    "description": "Choose a loss for predicting a number or a class. See how mean squared error and cross-entropy measure different kinds of neural network mistakes."
  },
  "backpropagation": {
    "title": "Backpropagation Explained Step by Step with Gradients",
    "description": "Trace a prediction through the forward pass, calculate the loss and follow gradients backward to see how each weight contributed to the error."
  },
  "neural-network-training-loop": {
    "title": "Neural Network Training Loop Explained Step by Step",
    "description": "Follow a batch of data through prediction, loss calculation, backpropagation and a weight update. Learn how batches, iterations and epochs fit together."
  },
  "deep-learning-optimizers": {
    "title": "Deep Learning Optimizers Compared: SGD, Momentum and Adam",
    "description": "Start with a gradient descent update and see how momentum and adaptive learning rates change the path an optimizer takes toward lower loss."
  },
  "weight-initialization": {
    "title": "Weight Initialization in Deep Learning: Xavier vs He",
    "description": "See why zero weights cause problems in a neural network. Use fan-in, fan-out and variance to understand how Xavier and He initialization work."
  },
  "deep-learning-regularization": {
    "title": "Deep Learning Regularization with Dropout and Weight Decay",
    "description": "Compare training and validation behavior before choosing a regularizer. See how dropout, weight decay and early stopping can improve generalization."
  },
  "data-augmentation-deep-learning": {
    "title": "Data Augmentation in Deep Learning with Examples",
    "description": "Learn which transformations preserve a training label and which can change its meaning. See how useful variation helps a model handle new examples."
  },
  "cnn": {
    "title": "How Convolutional Neural Networks Classify Images",
    "description": "Follow an image through a CNN, from local filters and feature maps to a class prediction. See why convolution uses fewer weights than dense connections."
  },
  "cnn-architectures-resnet": {
    "title": "CNN Architectures from LeNet and AlexNet to ResNet",
    "description": "Trace the evolution of convolutional networks. Learn how successive designs changed the flow of features and why residual connections help deep networks."
  },
  "object-detection": {
    "title": "Object Detection vs Segmentation and How to Calculate IoU",
    "description": "Compare boxes and pixel masks, interpret a detector’s confidence score and calculate intersection over union to measure how well two regions overlap."
  },
  "vision-transformers": {
    "title": "How Vision Transformers (ViT) Turn Images into Tokens",
    "description": "Split an image into patches, work out how patch size changes sequence length and follow the tokens through a vision transformer for classification."
  },
  "rnn-lstm": {
    "title": "RNN vs LSTM vs GRU for Sequence Modeling",
    "description": "Follow the hidden state of a recurrent neural network over time. Compare how LSTM and GRU gates control which information to keep or forget."
  },
  "attention-transformers-deep-learning": {
    "title": "How Attention Works in Sequence-to-Sequence Models",
    "description": "See why a single context vector can limit an encoder-decoder model. Calculate attention weights and use them to combine information from input steps."
  },
  "transformers-deep-learning": {
    "title": "Self-Attention vs Cross-Attention in Transformers",
    "description": "Compare how tokens attend to their own sequence and to another sequence. Trace the flow of information through a transformer without recurrence."
  },
  "autoencoders": {
    "title": "How Autoencoders Learn with Reconstruction Loss",
    "description": "Follow data through an encoder and decoder. See why an autoencoder can learn to copy its input and how denoising changes the training task."
  },
  "transfer-learning": {
    "title": "Transfer Learning vs Fine-Tuning in Deep Learning",
    "description": "Decide when to freeze a pretrained model and when to update its weights. Plan training in stages and choose a learning rate for the backbone."
  },
  "self-supervised-few-shot-learning": {
    "title": "Self-Supervised vs Few-Shot Learning with Examples",
    "description": "See how models learn representations from unlabeled data, work through a contrastive loss calculation and explore learning from just a few labels."
  },
  "graph-neural-networks": {
    "title": "How Graph Neural Networks Use Message Passing",
    "description": "Represent entities and relationships as nodes and edges. Trace how a graph neural network gathers messages from neighbors to update a node."
  },
  "saving-deploying-deep-models": {
    "title": "How to Save, Load and Deploy a Deep Learning Model",
    "description": "Compare a training checkpoint with an inference artifact. Learn what to save alongside the weights and how to check predictions after loading a model."
  },
  "state-space-models": {
    "title": "State Space Models and Mamba Explained with Python",
    "description": "Calculate a one-dimensional state update in Python. See how a state space model summarizes a sequence and what makes selective models like Mamba different."
  },
  "deep-learning-nlp": {
    "title": "How Deep Learning Models Process Natural Language",
    "description": "Follow text from tokenization to numerical representations. See how neural networks use context to interpret words and handle language tasks."
  },
  "pinn-kan-topological-networks": {
    "title": "PINNs, KANs and Topological Neural Networks Explained",
    "description": "Explore how physics-informed networks use equations during training and compare their design with Kolmogorov–Arnold and topological neural networks."
  },
  "generative-ai-intro": {
    "title": "What Is Generative AI and How Does It Work?",
    "description": "Explore how generative AI creates text, images and other outputs. Follow a prompt through a system and compare generation with prediction and retrieval."
  },
  "generative-vs-discriminative": {
    "title": "Generative vs Discriminative Models with a Worked Example",
    "description": "Use the word “offer” in 100 emails to compare generative and discriminative models. See how joint and conditional probabilities answer different questions."
  },
  "how-generative-models-learn": {
    "title": "How Generative Models Learn a Data Distribution",
    "description": "Explore what a model learns from training examples, how a probability distribution describes patterns and how sampling can produce new examples."
  },
  "vae": {
    "title": "Variational Autoencoders and Reparameterization Explained",
    "description": "Compare a VAE with a deterministic autoencoder. Work through the numbers behind reparameterization and see how a latent sample reaches the decoder."
  },
  "gans": {
    "title": "How Generative Adversarial Networks (GANs) Learn",
    "description": "Follow the generator and discriminator through a training step. Calculate a loss from predictions and see how the two networks influence each other."
  },
  "diffusion-models": {
    "title": "How Diffusion Models Work from Noise to Generated Images",
    "description": "Calculate how a diffusion step adds noise to a single value. Follow the reverse process to see how a trained model turns noise into an image."
  },
  "stable-latent-diffusion": {
    "title": "How Stable Diffusion Generates Images in Latent Space",
    "description": "Follow an image into a smaller latent representation, see where text conditioning enters and compare diffusion training with text-to-image generation."
  },
  "controlling-diffusion-models": {
    "title": "Classifier-Free Guidance in Diffusion Models Explained",
    "description": "Calculate classifier-free guidance from two noise predictions. See how changing the guidance scale affects the influence of a prompt during generation."
  },
  "finetuning-image-models": {
    "title": "Fine-Tuning Image Generation Models with LoRA",
    "description": "Compare three ways to adapt an image model, choose suitable training examples and follow how a LoRA adapter changes the model during generation."
  },
  "multimodal-ai": {
    "title": "How Multimodal AI Aligns Text and Images",
    "description": "Work through a similarity calculation for text and image representations. See how alignment lets a model connect information across different media."
  },
  "audio-music-video-generation": {
    "title": "How Generative AI Creates Audio, Music and Video",
    "description": "Compare how models represent speech, music and video. Explore why timing matters and how changes between frames affect the motion viewers see."
  },
  "synthetic-data": {
    "title": "Synthetic Data Generation Methods and Evaluation",
    "description": "Compare four ways to generate synthetic examples. Distinguish data augmentation from a synthetic dataset and learn how to check whether the data is useful."
  },
  "evaluating-generative-models": {
    "title": "How to Evaluate Generative AI Models and Outputs",
    "description": "Design a test set for tasks with several acceptable answers. Compare quality measures and identify failures that a single average score can hide."
  },
  "responsible-generative-ai": {
    "title": "Responsible Generative AI and Risk Assessment",
    "description": "Define the intended uses of a generative AI application, calculate a risk priority and decide where to put controls throughout the workflow."
  },
  "choosing-generative-model": {
    "title": "How to Choose a Generative AI Model for Your Application",
    "description": "Turn application requirements into selection criteria, shortlist model families and compare the tradeoffs that matter for the task you need to solve."
  },
  "building-genai-apps": {
    "title": "How to Build a Generative AI Application",
    "description": "Define a successful outcome, choose what context to retrieve and combine instructions with checks on the generated response to complete a user task."
  },
  "genai-deployment": {
    "title": "Deploying Generative AI with Hosted or Self-Hosted Models",
    "description": "Compare a hosted API with running an open model yourself. Learn where to keep provider settings and how to plan for reliability and cost in production."
  },
  "llm-intro": {
    "title": "What Is a Large Language Model and How Does It Work?",
    "description": "Start with autocomplete to understand tokens, training and next-token prediction. See how a large language model turns a sequence of words into a response."
  },
  "tokenization-embeddings": {
    "title": "LLM Tokenization, Embeddings and Context Windows Explained",
    "description": "Trace a sentence from text to token IDs and embedding vectors. See how token counts determine what fits into a language model’s context window."
  },
  "transformers-attention": {
    "title": "Transformer Attention with Queries, Keys and Values",
    "description": "Follow one token through an attention calculation. See how queries and keys produce matching scores and how attention weights combine the values."
  },
  "text-generation-decoding": {
    "title": "LLM Decoding with Temperature, Top-k and Top-p Sampling",
    "description": "Compare greedy decoding and sampling. See how temperature, top-k and top-p change which tokens a language model can choose for the next word or word part."
  },
  "prompt-engineering": {
    "title": "Prompt Engineering with Few-Shot Examples and JSON Output",
    "description": "Build a four-part prompt, compare zero-shot and few-shot examples and see how to request structured responses that an application can check."
  },
  "pretraining-finetuning": {
    "title": "LLM Pretraining & Fine-Tuning | LearnMLAcademy",
    "description": "Follow text through dataset preparation and next-token training. Learn how loss guides parameter updates and why model scale affects the compute needed."
  },
  "instruction-tuning-rlhf": {
    "title": "LLM Fine-Tuning Explained with SFT, RLHF and LoRA",
    "description": "Compare learning from demonstrations with learning from preferences. See how LoRA adapts a language model by training a small set of parameters."
  },
  "rag": {
    "title": "How Retrieval-Augmented Generation (RAG) Works",
    "description": "Follow a document from indexing to an answer. See how retrieval gives a language model relevant evidence and how to trace a reply to its source."
  },
  "semantic-search-embeddings": {
    "title": "Semantic Search with Embeddings and Cosine Similarity",
    "description": "See why keyword matching can miss a relevant passage. Convert text to vectors and compare their direction with cosine similarity to rank search results."
  },
  "vector-databases": {
    "title": "Vector Databases and Nearest Neighbor Search for LLMs",
    "description": "Explore what a vector database stores for each passage. Compare exact and approximate nearest neighbor search and use metadata to narrow the results."
  },
  "advanced-rag": {
    "title": "Advanced RAG with Chunking, Hybrid Search and Reranking",
    "description": "Diagnose why relevant evidence goes missing in a RAG pipeline. Compare chunk sizes, combine keyword and vector search and rerank retrieved passages."
  },
  "llm-evaluation": {
    "title": "How to Evaluate an LLM Application Before Release",
    "description": "Turn product requirements into measurable tests for a language model. Separate mandatory checks from quality scores and compare candidate responses."
  },
  "llm-hallucinations-safety": {
    "title": "LLM Hallucinations, Source Checks and Guardrails",
    "description": "Recognize four ways a language model response can fail. Check claims against source passages and choose guardrails for handling unreliable output."
  },
  "reasoning-models": {
    "title": "How Reasoning Models Use Test-Time Compute",
    "description": "Work through a best-of-four example, compare candidate answers and see when extra computation and an external verifier can improve a model’s response."
  },
  "efficient-llm-serving": {
    "title": "LLM Inference with KV Cache, Quantization and Batching",
    "description": "Estimate KV cache memory and compare time to first token with later token delays. See how quantization and batching affect inference cost and speed."
  },
  "llmops": {
    "title": "LLMOps for Production Monitoring and Evaluation",
    "description": "Learn which parts of an LLM application to version. Connect offline tests with production monitoring to identify what changed when quality declines."
  },
  "agentic-ai-intro": {
    "title": "What Is Agentic AI? How an AI Agent Completes a Task",
    "description": "Follow an agent from a user request to a tool call and a stopping point. See how goals, observations and limits shape each decision in the loop."
  },
  "tool-calling": {
    "title": "How AI Agent Tool Calling Works from Request to Result",
    "description": "Trace a proposed tool call through input validation, permission checks and execution. See how the result informs the agent’s next decision."
  },
  "building-ai-agent": {
    "title": "Build a Documentation AI Agent from Scratch",
    "description": "Build a small agent that looks up documentation, checks the evidence and stops when it has an answer or reaches a limit on the work it can do."
  },
  "planning-reflection": {
    "title": "AI Agent Planning, ReAct and Reflection Explained",
    "description": "Turn a goal into steps an agent can check. Compare planning, acting and reflecting on a result to decide when to revise the plan or finish."
  },
  "agent-context-engineering": {
    "title": "Context Engineering for AI Agents with Examples",
    "description": "Choose which instructions, retrieved facts and previous results an agent needs for the next decision. Assemble them within a limited context window."
  },
  "agent-memory": {
    "title": "How AI Agent Memory Works Across Tasks",
    "description": "Decide what an agent should remember, when to retrieve it and when to forget it. Follow information through a memory write and a later lookup."
  },
  "agent-state-graphs": {
    "title": "How to Design AI Agent Workflows with State Graphs",
    "description": "Map an agent’s possible actions to nodes and transitions. Use shared state, conditions and stopping rules to make the workflow easier to test."
  },
  "durable-long-running-agents": {
    "title": "How Long-Running AI Agents Pause and Resume Safely",
    "description": "Learn how to save an agent’s progress with checkpoints, wait for human approval and resume a task after failure without duplicating completed work."
  },
  "agentic-rag": {
    "title": "Agentic RAG Explained with a Retrieval Workflow",
    "description": "Follow an agent as it retrieves passages, judges the evidence and decides whether to search again, answer the question or stop with insufficient support."
  },
  "multi-agent-systems": {
    "title": "Multi-Agent Systems Explained with Delegation and Handoffs",
    "description": "Compare asking a specialist agent for help with transferring control of a task. Learn what information to pass along and how to check the result."
  },
  "model-context-protocol": {
    "title": "How Model Context Protocol (MCP) Connects Agents to Tools",
    "description": "Trace how an application discovers and calls a tool through an MCP server. Learn where the client, server and underlying service each fit."
  },
  "agent-frameworks": {
    "title": "How to Choose an AI Agent Framework",
    "description": "Compare agent frameworks by the control your application needs. Consider tool use, workflow state, recovery and human review before choosing one."
  },
  "browser-computer-use-agents": {
    "title": "How Browser and Computer-Use AI Agents Work",
    "description": "Follow a browser agent as it observes a page, takes a limited action and checks the result. Learn when a direct tool is a better fit for the task."
  },
  "agent-security": {
    "title": "AI Agent Security with Permissions and Guardrails",
    "description": "Learn how to keep retrieved content separate from trusted instructions. Check permissions and require approval before an agent takes a sensitive action."
  },
  "agent-evaluation-safety": {
    "title": "AI Agent Evaluation & Safety | LearnMLAcademy",
    "description": "Measure task success and inspect the actions an agent took along the way. Use test cases and benchmarks to catch unsafe steps even with a correct answer."
  },
  "agent-observability-deployment": {
    "title": "AI Agent Observability, Tracing and Deployment",
    "description": "Follow a request through model decisions, tool calls and outcomes. Use traces to diagnose failures and decide when an agent is ready to deploy."
  },
  "project-customer-churn": {
    "title": "Customer Churn Prediction Project for Subscription Data",
    "description": "Train a classifier to estimate whether a customer will leave. Use churn probabilities and retention costs to decide when an intervention makes sense."
  },
  "project-credit-risk": {
    "title": "Credit Risk Project with an Explainable Default Model",
    "description": "Build a model to estimate the probability of default over a defined period. Explore how to explain its output and use it in a responsible review process."
  },
  "project-sales-forecasting": {
    "title": "Retail Sales Forecasting Project with Seasonal Data",
    "description": "Forecast six months of retail sales, compare a seasonal model with a simple baseline and check forecast errors before planning inventory."
  },
  "project-genai-app": {
    "title": "Build a Generative AI App with Validated Structured Output",
    "description": "Turn a user request into a structured response. Build checks for parsing, schema validation and retries so the application can handle unreliable output."
  },
  "project-rag-document-qa": {
    "title": "Build a Local RAG Project for Document Question Answering",
    "description": "Retrieve evidence from local documents, show the sources behind an answer and handle questions the documents cannot support in this practical RAG project."
  },
  "project-ai-agent": {
    "title": "Build a Customer Support AI Agent with Tools and Memory",
    "description": "Create a local support agent that checks an order, uses short-term state and retrieves a saved preference. Set limits for when the agent must stop."
  },
  "project-multi-agent-research": {
    "title": "Build a Multi-Agent Research Assistant with Citations",
    "description": "Coordinate two research tasks using local sources. Check the evidence for conflicts and combine verified findings into an answer with citations."
  },
  "ai-engineering-mlops": {
    "title": "What Is MLOps? From Notebook to Production ML Service",
    "description": "Follow a prediction from a notebook to a running service. Explore the roles of model development, deployment and monitoring in a production ML system."
  },
  "ml-data-feature-pipelines": {
    "title": "ML Data and Feature Pipelines for Training and Serving",
    "description": "Define a feature consistently for training and inference. See how event time, data availability and pipeline checks affect what a model can use."
  },
  "experiment-tracking-model-registry": {
    "title": "ML Experiment Tracking and Model Registries Explained",
    "description": "Trace a deployed model back to its training run. Learn how to record settings, artifacts and lineage and manage model versions in a registry."
  },
  "batch-online-inference": {
    "title": "Batch vs Online Inference for Machine Learning Models",
    "description": "Choose how to serve predictions based on when users need them. Compare batch and online inference by latency, throughput and serving architecture."
  },
  "ml-cicd-continuous-training": {
    "title": "CI/CD and Continuous Training for Machine Learning",
    "description": "Distinguish testing code, deploying changes and retraining a model. Use release checks to decide whether a new model is ready for production."
  },
  "ml-monitoring-drift": {
    "title": "ML Model Monitoring and Data Drift Detection",
    "description": "Distinguish service health from changes in input data and prediction quality. Learn what to measure when a deployed model’s behavior changes."
  },
  "production-ai-reliability": {
    "title": "Production AI Reliability, Security and Cost Controls",
    "description": "Plan for dependency failures in an AI service. Learn how to measure reliability, manage access and control costs while keeping the application useful."
  },
  "ml-system-design": {
    "title": "ML System Design for Real-Time Fraud Detection",
    "description": "Design a fraud decision service around a response deadline. Calculate serving capacity, plan for failures and keep model training off the prediction path."
  },
  "ai-data-career-paths": {
    "title": "AI and Data Science Careers Compared by Role and Skills",
    "description": "Compare four roles by what practitioners build, the skills they use and the problems they solve. Use a self-assessment to choose a learning path."
  },
  "ml-engineer-roadmap": {
    "title": "Machine Learning Engineer Roadmap in 15 Stages",
    "description": "Follow a 15-stage path through machine learning engineering. See how deeply to study each skill and which portfolio examples demonstrate readiness."
  },
  "ai-engineer-roadmap": {
    "title": "AI Engineer Roadmap with Skills and Portfolio Projects",
    "description": "Compare AI engineering with related roles, identify which skills to prioritize and select portfolio work that demonstrates how you build AI applications."
  },
  "genai-llm-engineer-roadmap": {
    "title": "Generative AI and LLM Engineer Roadmap with Four Projects",
    "description": "Plan what to learn for a generative AI engineering role. Use a sequence of four portfolio projects to develop your skills and check your readiness."
  },
  "data-scientist-roadmap": {
    "title": "Data Scientist Roadmap and Portfolio Guide",
    "description": "Compare data scientist and machine learning engineer responsibilities. Identify which skills to learn first and how to show them in a portfolio."
  },
  "ml-interview-questions": {
    "title": "23 Machine Learning Interview Questions and Answers",
    "description": "Practice explaining model choices, handling imbalanced data and selecting metrics based on the cost of errors with 23 detailed interview answers."
  },
  "deep-learning-interview-questions": {
    "title": "19 Deep Learning Interview Questions and Answers",
    "description": "Practice explaining neural network behavior, the cost of self-attention and transformer design choices with 19 deep learning questions and answers."
  },
  "genai-llm-rag-interview": {
    "title": "22 Generative AI, LLM and RAG Interview Questions",
    "description": "Prepare for questions on retrieval quality, hybrid search and prompt injection. Follow detailed answers that trace evidence through a RAG application."
  },
  "agentic-ai-interview": {
    "title": "21 Agentic AI Interview Questions and Answers",
    "description": "Practice explaining safe tool calls, retries and human approval in agent workflows. Review 21 questions with detailed answers and examples."
  },
  "python-ai-ml-interview": {
    "title": "15 Solved Python Coding Interview Exercises for ML",
    "description": "Practice merging sorted lists, validating brackets and tracking a streaming median. Use 15 solved Python exercises to explain and test your approach."
  },
  "sql-ai-data-interview": {
    "title": "16 Solved SQL Interview Questions for Data and AI Roles",
    "description": "Practice SQL for retention, rolling active users, experiments and sessions. Solve 16 exercises using a shared schema and check your result counts."
  },
  "ml-ai-system-design-interview": {
    "title": "16 Machine Learning and AI System Design Interview Cases",
    "description": "Apply a 14-part design framework to 16 interview cases, including recommendation feeds and search autocomplete. Explain tradeoffs in the serving design."
  },
  "mlops-production-interview": {
    "title": "17 MLOps Interview Scenarios for Production Debugging",
    "description": "Practice diagnosing retrieval failures, silent model regressions and GPU memory problems. Review 17 scenarios and explain what evidence to check first."
  },
  "behavioral-project-interview": {
    "title": "Behavioral Interview Questions for AI and ML Projects",
    "description": "Prepare for 14 project and behavioral prompts. Use the STAR method to explain your decisions, show evidence of results and clarify your contribution."
  }
};

export function getSEOData(id: string, defaultTitle: string) {
  if (Object.hasOwn(seoData, id)) return seoData[id];
  // Preserve the fallback for unpublished topics without bundling the legacy registry.
  return {
    title: `${defaultTitle} Tutorial for Machine Learning | LearnML`,
    description: fitMetaDescription(`Learn the central concepts behind ${defaultTitle}, understand how each component works in practice, explore formulas, and avoid common failures.`),
  };
}
