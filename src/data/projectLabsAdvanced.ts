export const advancedProjectLabs = {
  "disaster-tweets": {
    "goal": "Trace one message from characters to a disaster-language score. This is supervised NLP (natural language processing), not fact-checking or emergency detection.",
    "flow": [
      "Text and labels",
      "Clean and deduplicate",
      "Stratified split",
      "Fit TF-IDF",
      "Train NB and LR",
      "Validation threshold",
      "Final test",
      "Classify new text"
    ],
    "terms": [
      [
        "Token",
        "A unit of text, often a word in this project."
      ],
      [
        "N-gram",
        "A sequence of n adjacent tokens."
      ],
      [
        "TF-IDF",
        "Term frequency times inverse document frequency, followed here by normalization."
      ],
      [
        "Naive Bayes",
        "A probabilistic classifier using class-conditional feature evidence."
      ],
      [
        "Logistic regression",
        "A linear classifier that maps a score to a probability estimate."
      ],
      [
        "Vocabulary",
        "The set of token features learned from training text."
      ]
    ],
    "steps": [
      {
        "title": "Read the raw labelled dataset",
        "concept": "Kaggle train.csv contains text and target (0 or 1); other columns such as id, keyword and location are not model inputs here. A label indicates disaster-related language, not verified truth.",
        "example": "Illustrative text: 'I am drowning in paperwork' has target 0; 'Floodwater entered homes' could have target 1. These examples are fictional and not claimed as actual Kaggle rows.",
        "action": "Sign in and accept the competition rules; extract only the original train.csv into data/. Read validate_data() in src/detect.py.",
        "checkpoint": "You can identify the label, input, required columns and data-use restrictions."
      },
      {
        "title": "Clean text without erasing meaning",
        "concept": "Regular expressions (patterns that match text) remove links and @handles. Lowercasing merges capitalized variants; replacing # with a space keeps hashtag words. Collapsing whitespace removes extra spaces. Negations remain.",
        "example": "Illustrative 'NOT flooding @user https://example.org #weather' becomes 'not flooding weather'. The hashtag marker is removed but its word remains.",
        "action": "Run a short Python snippet from the project root: from src.detect import clean_text; print(clean_text('NOT flooding @user https://example.org #weather')). Compare the expected string.",
        "checkpoint": "Explain why deleting 'not' can change meaning."
      },
      {
        "title": "Prevent duplicate leakage",
        "concept": "validate_data() drops empty normalized messages, removes conflicting normalized texts with different labels and keeps one copy of identical messages. split_rows() uses stratification for approximately 70/15/15 partitions.",
        "example": "If the same cleaned sentence appears 4 times with label 1, keeping one prevents it appearing on both sides of the split. If it has both 0 and 1, the code excludes those conflicting rows.",
        "action": "Read groupby('text').target.nunique(), drop_duplicates() and the overlap assertion. Inspect the cleaned sample count reported after training.",
        "checkpoint": "No cleaned text is shared among train, validation and test."
      },
      {
        "title": "Build unigrams and bigrams",
        "concept": "A unigram is one word and a bigram is a pair of adjacent words. TfidfVectorizer uses ngram_range=(1,2) and its word-token pattern; it learns columns from training text.",
        "example": "'not flooding today' yields unigrams not, flooding, today; bigrams not flooding, flooding today. The two-word feature may distinguish a negation from 'flooding' alone.",
        "action": "Read candidates() and the tfidf stage. On an illustrative scratch corpus, fit a vectorizer on two sentences and print get_feature_names_out().",
        "checkpoint": "You can map each feature name to one column of the matrix."
      },
      {
        "title": "Calculate TF-IDF by hand",
        "concept": "The vectorizer uses sublinear_tf=True: for a nonzero count c, TF=1+ln(c). Smoothed IDF=ln((1+n)/(1+df))+1, where n is training documents and df counts documents containing the term. Default L2 normalization divides each row by its length.",
        "example": "Training corpus ['flood flood', 'fire'] with unigrams only: flood appears in 1 of 2 documents, IDF=ln(3/2)+1≈1.405; unnormalized weight=(1+ln2)×1.405≈2.380. The flood-only row normalizes to 1 in its sole active column. In the real project, bigrams add more columns.",
        "action": "Try TfidfVectorizer(sublinear_tf=True) on this toy corpus, print vocabulary and toarray() for two small rows. Fit only on training; use transform for validation/new text.",
        "checkpoint": "Describe why vocabulary and IDF statistics may not be learned on test data."
      },
      {
        "title": "Understand the two learned classifiers",
        "concept": "Multinomial NB combines class priors with learned class-conditional feature weights, using smoothing to avoid zero estimates. Logistic regression learns a weighted combination of TF-IDF features and uses sigmoid. Class weighting affects its objective.",
        "example": "Toy NB with two classes prior .5 each, P(word|1)=.8, P(word|0)=.2 yields normalized P(1|word)=.4/(.4+.1)=.8. Toy logistic logit 1.5 gives 1/(1+exp(-1.5))≈.818. These are arithmetic examples, not the trained project scores.",
        "action": "Inspect candidate pipelines and .fit(train.text, train.target). Both vectorizers are fitted separately inside their pipeline; note alpha=1.0 for NB and class_weight='balanced' for LR.",
        "checkpoint": "Explain that the model learns weights rather than manually assigning disaster keywords."
      },
      {
        "title": "Choose a model and threshold fairly",
        "concept": "The code checks thresholds .3,.4,.5,.6,.7 on validation probabilities for each candidate; it maximizes F1, then recall, then closeness to .5. It refits the chosen pipeline on train+validation before final test while retaining the original validation-selected threshold. Refitting can change the vocabulary, IDF weights and score distribution, so the same threshold may behave differently. The reported test metrics describe the resulting pipeline, not a guarantee of the validation precision or recall. A separate experiment could keep the originally fitted model or reserve an independent threshold-calibration partition.",
        "example": "For a score of .45, threshold .4 predicts class 1 while .5 predicts class 0. For TP=8, FP=2, FN=4, TN=6, precision=.8, recall=2/3, F1=16/22≈.727.",
        "action": "Follow train_and_evaluate(), winner and metrics(). Inspect chosen_from_validation in artifacts/metrics.json.",
        "checkpoint": "Do not optimize thresholds using test_predictions.csv."
      },
      {
        "title": "Run tests and distinguish evidence types",
        "concept": "Offline tests use a fictional 40-example teaching fixture to verify behavior. They do not establish accuracy on Kaggle. Training requires the legitimate dataset.",
        "example": "A passing deduplication test proves a tested contract, not that the classifier understands every tweet. The majority baseline is a constant prediction for comparison.",
        "action": "Run python -m pytest -q, then python train.py with your permitted Kaggle data. Inspect test and test_majority_baseline in metrics.json.",
        "checkpoint": "Identify which dataset each reported result comes from."
      },
      {
        "title": "Follow one new text through inference",
        "concept": "classify() cleans the text, rejects empty input, uses the fitted pipeline's predict_proba, and applies the stored threshold. The exported joblib contains pipeline plus threshold.",
        "example": "Try two original sentences: 'I am drowning in deadlines' and 'Floodwater entered the building'. Compare their scores; do not assert that either describes a verified incident.",
        "action": "Run python -m streamlit run app.py. Enter the examples and compare the results to the saved threshold.",
        "checkpoint": "Describe each stage from characters to final 0/1 decision."
      },
      {
        "title": "Analyze mistakes and improve safely",
        "concept": "False negatives and false positives can arise from metaphors, rare words, dialect and ambiguous context. Consider additional features or training data on a new validation experiment, not repeated changes against the sealed test.",
        "example": "A fictional warning 'no fire here' and a literal fire report may contain overlapping terms but opposite meanings. Record the model's mistake, if any, and explain what representation could miss.",
        "action": "Inspect non-sensitive errors locally in artifacts/test_predictions.csv; avoid publishing competition texts. In a separate experiment compare unigrams-only to unigrams+bigrams on validation.",
        "checkpoint": "Describe a fair new evaluation plan and why this app cannot replace emergency services."
      }
    ],
    "files": [
      [
        "src/detect.py",
        "clean_text → validate_data → split_rows → candidates → metrics → train_and_evaluate → classify."
      ],
      [
        "train.py",
        "Loads the permitted competition CSV and calls the core workflow."
      ],
      [
        "app.py",
        "Loads the saved bundle and lets the user classify text."
      ],
      [
        "tests/test_detect.py",
        "Tests cleanup, leakage prevention and model behavior using a fictional fixture."
      ]
    ],
    "checks": [
      [
        "Why can removing stopwords be risky?",
        "Negation can be important; removing it may reverse the meaning."
      ],
      [
        "Why use sublinear term frequency?",
        "It reduces the influence of very large repeated counts."
      ],
      [
        "Why does test accuracy not prove an emergency occurred?",
        "The task predicts language labels, not ground truth about the world."
      ],
      [
        "What should you do if Kaggle data is missing?",
        "Accept official terms, download train.csv, extract it to data/ and do not substitute the test fixture for real evaluation."
      ]
    ],
    "run": [
      "python -m pytest -q",
      "Download official Kaggle train.csv into data/ after accepting rules.",
      "python train.py",
      "python -m streamlit run app.py"
    ]
  },
  "digit-recognizer": {
    "goal": "Learn how a real train-from-scratch CNN (convolutional neural network) turns a tiny grayscale image into ten class scores.",
    "flow": [
      "8×8 pixels",
      "Normalize",
      "Batch tensor",
      "Conv + ReLU + pool",
      "Conv + ReLU + pool",
      "Flatten → dense",
      "10 logits",
      "Softmax at inference"
    ],
    "terms": [
      [
        "Pixel",
        "One numeric intensity at a position in an image."
      ],
      [
        "Tensor",
        "A multi-dimensional numeric array."
      ],
      [
        "Kernel",
        "Small learned filter applied across an image."
      ],
      [
        "Logit",
        "A raw class score before softmax."
      ],
      [
        "Epoch",
        "One pass through the training dataset."
      ],
      [
        "Backpropagation",
        "Compute gradients of loss with respect to parameters."
      ],
      [
        "Optimizer",
        "A rule that updates learned parameters using gradients."
      ]
    ],
    "steps": [
      {
        "title": "Inspect the real built-in dataset",
        "concept": "scikit-learn load_digits supplies 1,797 labelled grayscale images with 8×8 intensities between 0 and 16. The target is one integer digit 0–9. This is not MNIST or a large photograph dataset.",
        "example": "One row [0,4,8,16] normalized by 16 becomes [0,.25,.5,1]. Higher value represents brighter ink. A single image has 64 values.",
        "action": "In a Python scratch file run: from sklearn.datasets import load_digits; d=load_digits(); print(d.images.shape, d.target[0], d.images[0]). Optionally display with matplotlib if installed.",
        "checkpoint": "The image array shape is (1797, 8, 8); each label describes the whole image."
      },
      {
        "title": "Split and transform tensors",
        "concept": "load_splits() holds out 20% for test, then takes 20% of the remaining rows for validation, stratifying both splits. to_tensor() checks dimensions and range, converts to float32 and inserts a channel dimension.",
        "example": "The two-stage split yields 1,149 training, 288 validation, 360 test rows. Two images start as (2,8,8) and become (2,1,8,8), ordered batch, channel, height, width.",
        "action": "Read load_splits() and to_tensor(); print the actual split lengths and shape of to_tensor(parts.train_x).",
        "checkpoint": "Explain why the CNN expects a channel even for grayscale."
      },
      {
        "title": "Calculate a convolution",
        "concept": "A 3×3 kernel multiplies nine neighboring input values by its learned weights, sums the products and adds a bias. PyTorch implements cross-correlation (no kernel reversal) for Conv2d. Different filters can learn different stroke responses.",
        "example": "Toy patch rows [1,2,0], [3,1,2], [0,1,3]; kernel rows [1,0,−1], [1,0,−1], [1,0,−1]. Products sum 1+0+0+3+0−2+0+0−3=−1. With bias 0 output is −1. Actual learned filters are different.",
        "action": "Read nn.Conv2d(1,16,kernel_size=3,padding=1). Input channels=1; 16 filters give 16 output maps. Padding adds border values to preserve spatial size.",
        "checkpoint": "Compute output height floor((8+2×1−3)/1)+1=8; shape becomes (N,16,8,8)."
      },
      {
        "title": "Apply ReLU and max pooling",
        "concept": "ReLU replaces negative activations with zero while retaining positive ones, adding nonlinearity. MaxPool2d(kernel_size=2) uses stride 2 by default, keeping the largest activation in each 2×2 patch.",
        "example": "ReLU(−1)=0, ReLU(3)=3. A 2×2 patch [0,2;1,3] pools to 3. An 8×8 map becomes 4×4; channel count is unchanged.",
        "action": "Read the first three layers of self.features. Use torch.nn.functional.relu and max_pool2d on a tiny tensor to verify the calculation.",
        "checkpoint": "After the first pool the tensor shape is (N,16,4,4)."
      },
      {
        "title": "Follow the complete architecture",
        "concept": "The second convolution mixes 16 input channels into 32 output channels, maintaining 4×4 resolution; pooling reduces to 2×2. Flatten converts 32×2×2 into 128 values. Dense layers learn weighted combinations.",
        "example": "Parameter count: conv1=16×(1×3×3+1)=160; conv2=32×(16×3×3+1)=4,640; dense1=128×64+64=8,256; dense2=64×10+10=650. Total 13,706.",
        "action": "Instantiate DigitCNN and run print(sum(p.numel() for p in model.parameters())). Read forward() and follow both self.features and self.classifier.",
        "checkpoint": "You can explain each shape and reproduce the exact parameter count."
      },
      {
        "title": "Understand logits and cross-entropy",
        "concept": "The final ten outputs are logits, not probabilities. CrossEntropyLoss expects raw logits and integer class labels; it internally uses log-softmax. At inference predict() applies softmax to get probabilities.",
        "example": "For a three-class toy score [2,1,0], softmax divides exponentials by e²+e¹+e⁰≈11.107: [0.665,0.245,0.090]. If true class is first, loss=−ln(.665)≈.408. The real network has ten classes.",
        "action": "Read criterion=nn.CrossEntropyLoss() and predict(). Do not add an extra softmax before the training loss.",
        "checkpoint": "Explain why ten logits are passed to loss but ten probabilities are displayed in the app."
      },
      {
        "title": "Train by learning from mistakes",
        "concept": "fit() shuffles training indices, batches up to 64 images, clears previous gradients, runs forward, computes loss, backpropagates and applies Adam updates. Adam adapts updates using moving estimates of gradients and squared gradients.",
        "example": "Toy gradient-descent example: weight 0.5, gradient 0.2, rate .1 gives new weight .48. This explains the update idea, not Adam's exact rule. The actual code uses Adam with default learning rate .003.",
        "action": "Read optimizer.zero_grad(), model(x[indices]), criterion, loss.backward(), optimizer.step(). Identify where labels affect the loss.",
        "checkpoint": "You can explain which lines learn weights and which only make predictions."
      },
      {
        "title": "Track validation and evaluate test",
        "concept": "model.eval() and torch.no_grad() are used during validation and final test. The current training loop records the last mini-batch loss under train_loss, not a sample-weighted epoch mean; interpret it accordingly. New training runs also record epoch_train_loss: add each batch mean loss multiplied by its sample count, then divide by the total number of training samples. Use that field for the training curve; older metrics files do not contain it. Accuracy counts correct labels; the confusion matrix reveals errors per digit.",
        "example": "For 360 test images with 342 correct, accuracy=342/360=95%. This is illustrative, not a measured project result. For a confusion-matrix row with 33 correct 3s and 3 predicted 8s, recall for 3=33/36≈91.7%.",
        "action": "Run python train.py; inspect artifacts/metrics.json and the 10×10 confusion matrix. Use validation for experiments and avoid retuning repeatedly on test. The implementation saves the final epoch, not the epoch with the best validation accuracy. The epoch loss averages batches observed while the weights are changing, so it is not a fresh loss evaluation of the final saved model.",
        "checkpoint": "Read actual test accuracy from your generated file and distinguish it from validation accuracy."
      },
      {
        "title": "Load weights and preprocess an upload",
        "concept": "torch.save stores state_dict weights; load_model builds the same architecture, restores weights on CPU, and sets evaluation mode. prepare_uploaded_image checks size, converts to grayscale, inverts light backgrounds, adjusts contrast, pads/resizes to 8×8 and divides by 255.",
        "example": "A dark digit on white needs inversion to match bright training strokes on a dark background. A centered drawing may lose fine details at 8×8; this is a domain-shift risk.",
        "action": "Read prepare_uploaded_image() and load_model(). Upload your own single digit, inspect the original and 8×8 preview, then compare ten probabilities.",
        "checkpoint": "Explain why a photo can fail even when built-in test accuracy is high."
      },
      {
        "title": "Experiment without damaging the reference build",
        "concept": "A different number of epochs, learning rate or input resolution changes training behavior; a larger model may overfit. Do experiments in a separate copy, keeping the original source and model intact.",
        "example": "If validation accuracy stops improving while the sample-weighted epoch training loss decreases, consider possible overfitting; the legacy last-batch loss is noisy and cannot alone establish the trend. For older runs without epoch_train_loss, do not invent an epoch-average curve.",
        "action": "Run the existing tests, then in a separate copy compare two training runs by validation metrics. Do not use test to choose the settings.",
        "checkpoint": "Explain how you would obtain an independent evaluation for camera images."
      }
    ],
    "files": [
      [
        "src/digits.py",
        "DigitCNN → load_splits/to_tensor → fit → load_model → prepare_uploaded_image → predict."
      ],
      [
        "train.py",
        "Launches the real training and saves metrics/weights."
      ],
      [
        "app.py",
        "Accepts images and presents previews and probabilities."
      ],
      [
        "tests/test_digits.py",
        "Validates training, upload processing and artifact reload."
      ]
    ],
    "checks": [
      [
        "Why use 16 output channels?",
        "They are distinct learned feature maps; the number is an architecture choice."
      ],
      [
        "Why does pooling reduce 8×8 to 4×4?",
        "A 2×2 window with stride 2 covers nonoverlapping patches."
      ],
      [
        "What is the difference between logits and probabilities?",
        "Logits are raw scores; softmax converts them to a normalized distribution."
      ],
      [
        "Why does the current loss history not equal the epoch average?",
        "It stores loss.item() after the final batch; an epoch mean would sum batch loss weighted by batch size and divide by sample count."
      ]
    ],
    "run": [
      "python -m pytest -q",
      "python train.py",
      "python -m streamlit run app.py"
    ]
  },
  "ai-content-creator": {
    "goal": "Build an honest content studio: rules-based offline mode first, then optional real model calls with explicit consent and schema validation.",
    "flow": [
      "Factual brief",
      "Validated request",
      "Construct instructions",
      "Template or model",
      "Parse JSON",
      "Editorial checks",
      "Human review",
      "Export"
    ],
    "terms": [
      [
        "LLM",
        "A pretrained language model that predicts tokens."
      ],
      [
        "Prompt",
        "Instructions and context supplied at inference."
      ],
      [
        "API",
        "An interface for making a request to another program."
      ],
      [
        "JSON",
        "A structured text format for objects, lists and values."
      ],
      [
        "Schema",
        "Rules for required fields and their types."
      ],
      [
        "Hallucination",
        "A generated claim that is unsupported or false."
      ]
    ],
    "steps": [
      {
        "title": "Start with one source of truth",
        "concept": "The same business brief can be turned into social post, email or product description in different tones. The brief provides approved facts; a model does not know whether they are true.",
        "example": "Fictional brief: Sunrise Books hosts a reading club on Saturday, starts at 10 AM, free entry. Do not add an invented discount, venue or limited-stock claim.",
        "action": "Read ContentRequest in src/studio.py; identify allowed actions, formats, tones and length restrictions. Use only fictional non-sensitive content.",
        "checkpoint": "You can explain why audience, format, tone and approved facts are distinct fields."
      },
      {
        "title": "Understand offline templates versus language models",
        "concept": "template_preview() follows deterministic rules; it is not a learned model. A real LLM predicts token continuations conditioned on the prompt. Prompting does not update learned weights.",
        "example": "A template inserts 'Saturday at 10 AM' into a fixed sentence; a language model may paraphrase the same fact in many ways, but may also invent details.",
        "action": "Run python demo.py and verify SOURCE MODE: Template demo. Read template_preview() before opening the optional model mode.",
        "checkpoint": "You can distinguish the origin of the output without guessing from writing style."
      },
      {
        "title": "Construct a controlled prompt",
        "concept": "build_messages() separates application instructions from user-provided content. An approved brief is input data; pasted instructions do not override safety or format requirements. Temperature controls sampling variability, not factual accuracy.",
        "example": "Prompt: 'Write a professional email based only on the provided facts; return the required JSON fields.' The implemented real call uses temperature 0.3, not an arbitrary learner-selected guarantee.",
        "action": "Read build_messages() and generate_with_openai(). Find where output format and source mode are supplied; keep secrets out of the brief.",
        "checkpoint": "Explain why better prompting is helpful but cannot guarantee truth."
      },
      {
        "title": "Parse and validate structured output",
        "concept": "JSON syntax alone is not enough. Pydantic checks required fields, types and project rules; invalid responses should be rejected clearly. Schema validation cannot fact-check content.",
        "example": "Illustrative JSON {\"headline\":\"Reading club\",\"body\":\"Join us Saturday\",\"cta\":\"Sign up\"} may parse, yet fail the real schema because required fields are absent. A valid-looking invented date can still pass format checks.",
        "action": "Inspect ContentResult and the validation/error branches; run the tests before changing fields. Read review_content().",
        "checkpoint": "You can explain the difference between malformed JSON, schema failure and factual failure."
      },
      {
        "title": "Evaluate output with human review",
        "concept": "Programmatic checks can measure word count or required phrases; humans must inspect evidence, rights and factual claims. Exporting a draft does not mean it is approved.",
        "example": "For illustrative human rubric scores 4,5,3,4 with weights .4,.3,.2,.1, total=1.6+1.5+.6+.4=4.1/5. This is a manual evaluation, not an automatic AI score.",
        "action": "Use the same brief in two formats; compare headline, body, CTA and the checklist. Inspect export_record() and human_fact_checked in JSON.",
        "checkpoint": "Explain why a passing checklist is not permission to publish."
      },
      {
        "title": "Understand local and optional remote inference",
        "concept": "The default template needs no model. Local Ollama can run a downloaded model on your own machine (hardware and disk required). Remote OpenAI uses a configured local secret and explicit consent; paid calls may incur charges.",
        "example": "A missing key should produce a clear failure or leave offline mode available, never masquerade as a successful real AI response.",
        "action": "Start the app in template mode. Only if desired and authorized follow the existing local Ollama or remote instructions, never paste secrets into code or screenshots.",
        "checkpoint": "Identify which mode actually produced each draft and where text is processed."
      }
    ],
    "files": [
      [
        "src/studio.py",
        "ContentRequest/ContentResult → build_messages → template_preview or generate_with_openai → review_content → export_record."
      ],
      [
        "demo.py",
        "Runs offline validation/example without credits."
      ],
      [
        "app.py",
        "Controls modes, user consent, history and exports."
      ],
      [
        "tests/test_studio.py",
        "Tests schemas and mocked model calls; no paid calls required."
      ]
    ],
    "checks": [
      [
        "Does prompting train a new model?",
        "No, it supplies context to an existing model."
      ],
      [
        "Why reject invalid JSON?",
        "The application needs predictable fields and cannot trust arbitrary responses."
      ],
      [
        "Why not publish automatically?",
        "Facts, permissions and quality still require human checking."
      ]
    ],
    "run": [
      "python demo.py",
      "python -m pytest -q",
      "python -m streamlit run app.py"
    ]
  },
  "pdf-rag": {
    "goal": "Learn retrieval-augmented question answering by finding original PDF evidence before writing an answer. Start with lexical retrieval, then study the separate semantic implementation.",
    "flow": [
      "PDF pages",
      "Page-bounded chunks",
      "TF-IDF index",
      "Query vector",
      "Cosine ranking",
      "Evidence gate",
      "Quote + citation",
      "Abstain if weak"
    ],
    "terms": [
      [
        "RAG",
        "Retrieval-augmented generation or grounded question answering."
      ],
      [
        "Chunk",
        "A small passage of source text."
      ],
      [
        "Overlap",
        "Shared text between adjacent chunks."
      ],
      [
        "Embedding",
        "A numeric representation; lexical and neural embeddings differ."
      ],
      [
        "Cosine similarity",
        "Normalized dot product comparing vector directions."
      ],
      [
        "Abstention",
        "Declining to answer when evidence is insufficient."
      ]
    ],
    "steps": [
      {
        "title": "Understand extraction and provenance",
        "concept": "PDFs contain text objects and layout; a scan may only contain an image. The parser extracts each page separately and preserves filename/page metadata. Page IDs must not be invented by the model.",
        "example": "The original fictional sample travel policy puts cancellation notification (48 hours) on page 3 and reimbursement on page 2. These are sample-document facts, not real university policy.",
        "action": "Run python scripts/make_sample_pdf.py; open the generated sample and compare the printed page numbers. Read read_pdf() in src/rag.py.",
        "checkpoint": "You can locate the answer in the actual source page."
      },
      {
        "title": "Calculate chunks and overlap",
        "concept": "split_page() breaks text inside page boundaries. Default chunks cover up to 140 words with 30-word overlap; a stride is size minus overlap.",
        "example": "For 250 words, chunk 1 covers 1–140; chunk 2 covers 111–250; overlap=30 and advance=110. Without overlap, a statement at the boundary may be split.",
        "action": "Read split_page() and CHUNK_WORDS/OVERLAP_WORDS. Inspect extracted chunks after indexing.",
        "checkpoint": "Explain why chunks do not combine unrelated page metadata."
      },
      {
        "title": "Build a lexical vector index",
        "concept": "TF-IDF learns a vocabulary and term weights from the indexed passages, using word unigrams/bigrams and English stopwords here. Query text must use the same fitted vectorizer.",
        "example": "Toy vocabulary [refund, travel, deadline]: Q=[1,1,0], A=[1,0,0], B=[1,1,0]; cosine(Q,A)=1/sqrt(2)≈.707, cosine(Q,B)=2/2=1. These are illustrative vectors.",
        "action": "Read RagIndex and inspect the persisted index format. Run python scripts/index_and_ask.py and compare retrieved page citations.",
        "checkpoint": "Explain why matching words is not the same as understanding every paraphrase."
      },
      {
        "title": "Retrieve evidence and refuse unsupported answers",
        "concept": "Retrieval ranks passages by relevance. has_enough_evidence() is a heuristic gate; extractive answers use retrieved evidence, while optional generation summarizes selected excerpts. A valid source ID does not prove every claim.",
        "example": "Ask the fictional cancellation question and inspect page 3. Ask about an unrelated policy not in the document; observe abstention. An abstention does not prove the answer is absent from all pages.",
        "action": "Read has_enough_evidence(), extractive_answer(), generate_answer() and cited_sources(). Compare the actual quotation to the source.",
        "checkpoint": "Trace the answer's page number to parser metadata, not model text."
      },
      {
        "title": "Understand the next-level semantic implementation",
        "concept": "The separate semantic handbook uses an encoder to map passages into 384-dimensional normalized vectors, with WordPiece chunking, local JSON/NPY persistence, reranking and exact-quote checks. It is not the same TF-IDF index or package.",
        "example": "For a 160-token chunk with 32-token overlap, advance=128. Semantic retrieval can improve matching of paraphrases, but the term-coverage gate can still reject some valid questions.",
        "action": "Use the existing semantic project link on this handbook. Follow that separate environment and model-download instructions; do not mix its files with the basic starter ZIP.",
        "checkpoint": "Explain lexical versus semantic retrieval and the remaining evidence limitations."
      },
      {
        "title": "Use the app safely and troubleshoot",
        "concept": "The local index can contain plaintext passages; never commit confidential documents or indexes. Cloud mode sends selected excerpts only with consent and may cost money. Text-only parsing cannot read image-only scans.",
        "example": "If a PDF has no selectable text, try a permitted text-based PDF or approved OCR separately. If a retrieved passage is wrong, inspect its relevance score, question wording and source.",
        "action": "Run tests and launch Streamlit. Ask one supported and one unsupported question with the original sample before uploading permitted documents.",
        "checkpoint": "You can demonstrate correct source citations and abstention without needing a paid model."
      }
    ],
    "files": [
      [
        "scripts/make_sample_pdf.py",
        "Creates an original known-answer sample PDF."
      ],
      [
        "src/rag.py",
        "read_pdf → split_page → RagIndex → generate_answer/cited_sources."
      ],
      [
        "scripts/index_and_ask.py",
        "Builds, saves, reloads and queries the local index."
      ],
      [
        "app.py",
        "Uploads text-based PDFs and exposes evidence and answer controls."
      ],
      [
        "tests/test_rag.py",
        "Tests retrieval, citations, persistence and mocked remote behavior."
      ]
    ],
    "checks": [
      [
        "Why keep page metadata?",
        "It lets readers inspect the original supporting source."
      ],
      [
        "Why does cosine 1 not guarantee a correct answer?",
        "It measures vector direction, not factual entailment."
      ],
      [
        "Why use abstention?",
        "An unsupported guess is less useful than an explicit evidence limitation."
      ]
    ],
    "run": [
      "python scripts/make_sample_pdf.py",
      "python scripts/index_and_ask.py",
      "python -m pytest -q",
      "python -m streamlit run app.py"
    ]
  },
  "ai-research-assistant": {
    "goal": "Build a bounded research workflow that produces traceable evidence, rather than treating a fluent answer as proof. The default planner and tools are deterministic; optional LLM synthesis is a separate step.",
    "flow": [
      "Question",
      "Plan",
      "Search",
      "Read",
      "Take notes",
      "Verify quotations",
      "Cited report",
      "Inspect trace"
    ],
    "terms": [
      [
        "Agent workflow",
        "A sequence of actions that works toward a goal."
      ],
      [
        "Tool",
        "A callable operation with bounded inputs and outputs."
      ],
      [
        "State",
        "Stored information about the current workflow."
      ],
      [
        "Evidence",
        "Source text that supports a claim."
      ],
      [
        "Citation",
        "A reference that allows the reader to locate the source."
      ],
      [
        "Prompt injection",
        "Untrusted text attempting to redirect an AI or workflow."
      ]
    ],
    "steps": [
      {
        "title": "Define the research problem",
        "concept": "A question should be specific enough to search and evaluate. The example asks about urban trees and cooling; the offline sources are original classroom notes, not independent publications.",
        "example": "A broad 'tell me about trees' has no clear evaluation target; 'How can urban trees cool streets, and what limits their effect?' supports a focused brief.",
        "action": "Read validate_question() and ResearchState in src/research.py. Run the offline example first.",
        "checkpoint": "You can state what evidence would answer the question and what would not."
      },
      {
        "title": "Plan and call bounded tools",
        "concept": "run_research() coordinates plan, search, read, note, verify and report. This finite-state workflow follows a fixed sequence, not open-ended autonomous browsing or an LLM-selected tool loop.",
        "example": "A trace PLAN→SEARCH→READ→NOTE→VERIFY→REPORT explains why a report cannot be written before collecting and checking notes.",
        "action": "Read run_research() and its state transitions. Run python demo.py and compare the trace with the code.",
        "checkpoint": "Identify each tool's input, output and failure path."
      },
      {
        "title": "Separate candidate discovery from source reading",
        "concept": "search_sources() finds candidates; read_source() obtains source text and assigns IDs. Live mode is limited to a fixed English Wikipedia API, with at most four candidates and bounded extract size.",
        "example": "A search hit title 'Urban forestry' is not enough to support a numerical claim. A source ID refers to the retrieved extract, not an authority score.",
        "action": "Inspect classroom_sources(), search_sources() and read_source(). In classroom mode note the DEMO IDs. Use live mode only for public, nonsensitive questions.",
        "checkpoint": "Explain why a search snippet cannot substitute for original source evidence."
      },
      {
        "title": "Rank relevance and take notes",
        "concept": "keywords() extracts meaningful terms; take_notes() uses lexical matching to select relevant sentences. This heuristic can miss paraphrases and does not calculate a scientific effect size.",
        "example": "Query terms {urban,trees,cool,limits,benefits}; a sentence containing urban and trees has overlap 2, compared with another containing only cool (1). Higher overlap is not proof of correctness.",
        "action": "Inspect notes and evidence text in the offline trace. Identify which query words each selected sentence contains.",
        "checkpoint": "You can distinguish relevance, quote provenance and factual accuracy."
      },
      {
        "title": "Verify quotes before reporting",
        "concept": "verify_notes() checks that quoted text belongs to a known source. Source instructions remain untrusted data; validation does not prove the original source's claim true.",
        "example": "If a note cites DEMO-2 but the quote occurs only in DEMO-1, it should fail provenance checking. Even a valid quote can be biased, outdated or context-dependent.",
        "action": "Read verify_notes() and write_report(); run tests covering forged citations and malicious source text.",
        "checkpoint": "Explain what is proven by exact quote verification and what is not."
      },
      {
        "title": "Review the final report and optional AI synthesis",
        "concept": "The baseline report is generated by deterministic code; optional AI synthesis can receive selected evidence with consent and still needs human claim review. Live Wikipedia research is not exhaustive or primary-source verification.",
        "example": "A report citing a classroom note does not become a peer-reviewed finding. Compare offline trace and live extract origin before describing confidence.",
        "action": "Launch Streamlit, inspect Plan, Cited brief, Original evidence and Agent trace. Download the report and trace each claim to its source.",
        "checkpoint": "Identify source mode and limitations, and propose a primary-source follow-up."
      }
    ],
    "files": [
      [
        "src/research.py",
        "validate_question → run_research → search_sources/read_source → take_notes/verify_notes → write_report/optional ai_synthesis."
      ],
      [
        "demo.py",
        "Reproducible offline trace."
      ],
      [
        "app.py",
        "Mode selection, research results, consent and downloads."
      ],
      [
        "tests/test_research.py",
        "Tests citation integrity, network errors and mocked live behavior."
      ]
    ],
    "checks": [
      [
        "Is the default workflow an LLM planner?",
        "No, it follows an explicit bounded sequence."
      ],
      [
        "Does a valid citation prove the claim?",
        "No, it establishes source provenance; verify the claim separately."
      ],
      [
        "How can you investigate conflicting evidence?",
        "Read both sources in context, compare methods and dates, and explain the uncertainty."
      ]
    ],
    "run": [
      "python -m pytest -q",
      "python demo.py",
      "python -m streamlit run app.py"
    ]
  },
  "model-to-production": {
    "goal": "Turn an existing churn prediction pipeline into a local versioned service. Learn deployment concepts without exposing the educational service to the public.",
    "flow": [
      "Raw churn data",
      "Fit preprocessing + model",
      "Versioned artifacts",
      "Load once",
      "Validate API request",
      "Predict",
      "Log and monitor",
      "Switch or roll back"
    ],
    "terms": [
      [
        "Inference",
        "Apply a trained model to new input."
      ],
      [
        "Endpoint",
        "A particular URL and HTTP method exposed by an API."
      ],
      [
        "Schema",
        "The required input fields, types and validation rules."
      ],
      [
        "Artifact",
        "A saved model or accompanying metadata."
      ],
      [
        "Drift",
        "A change in input distributions or target relationships over time."
      ],
      [
        "Rollback",
        "Restore a previous known model/configuration."
      ],
      [
        "Container",
        "An isolated runtime packaged with dependencies."
      ]
    ],
    "steps": [
      {
        "title": "Understand churn and the saved pipeline",
        "concept": "The model estimates whether a customer leaves. The project uses a stratified 80/20 split, fitted median imputation, scaling, one-hot encoding and logistic regression. Saving these together prevents training-serving mismatch.",
        "example": "Illustrative training median TotalCharges=100: missing permitted input becomes 100 via the saved imputer, not a new statistic learned at prediction time.",
        "action": "Read src/train.py and the existing training report. Run python -m scripts.prepare_data then python -m src.train --version v1 in the documented Python environment.",
        "checkpoint": "Identify the fitted model, the training metrics and the untouched test metrics."
      },
      {
        "title": "Understand an HTTP request",
        "concept": "HTTP is a request/response protocol. GET /health checks readiness, GET /model-info describes the active artifact, POST /predict accepts JSON. Pydantic enforces the actual contract before model inference.",
        "example": "An invalid negative numeric field or unexpected extra key triggers HTTP 422 rather than silently passing corrupted data. Read examples/customer.json for the exact valid fields.",
        "action": "Inspect src/contract.py and api/main.py. Start Uvicorn bound to 127.0.0.1; open /docs and submit the supplied example.",
        "checkpoint": "You can distinguish 200 successful response, 422 invalid request and startup failure."
      },
      {
        "title": "Trace one inference",
        "concept": "The loader validates model version, compatible libraries and artifact integrity at startup. Prediction builds a row, applies saved preprocessing and estimates churn probability. It does not call fit per request.",
        "example": "Illustrative probability .62 with threshold .5 yields positive class; the response also identifies model version and measured inference latency, not an end-to-end network benchmark.",
        "action": "Read src/model_loader.py and src/predict.py; call the three endpoints using the README curl commands. Inspect response fields.",
        "checkpoint": "Explain why changing a field may change probability while model weights stay fixed."
      },
      {
        "title": "Test failures as well as success",
        "concept": "Unit tests check small functions; API tests exercise request/response contracts; integration tests check multiple parts together. Passing tests are evidence for tested behavior, not production security certification.",
        "example": "Use a copy of examples/customer.json and deliberately violate one field's type; compare the HTTP error to the valid response. Do not send real customer records.",
        "action": "Run python -m pytest -q. Find the test for invalid inputs and the test for version switching; explain their assertions.",
        "checkpoint": "Show that invalid input is rejected and valid input still works."
      },
      {
        "title": "Measure feature drift",
        "concept": "Numeric mean shift is measured in training standard deviations; missing-rate change and categorical total variation are other checks. Drift flags are heuristic, not proof of reduced model accuracy.",
        "example": "Toy training mean=50, SD=10, new mean=57 gives shift=|57−50|/10=.7, above .5 flag threshold. Category distributions [0.7,0.3] vs [0.4,0.6] give TV=(.3+.3)/2=.3, above .15 warning threshold.",
        "action": "Run python -m scripts.prepare_drift --version v1 then the documented src.drift commands for normal and shifted batches.",
        "checkpoint": "Explain why drift requires investigation and fresh labels before deciding to retrain."
      },
      {
        "title": "Version and roll back",
        "concept": "v2 changes C to .5, increasing regularization relative to v1; it is not claimed better. Versions are immutable; switching validates the artifact and atomically changes configuration. The API process must restart to load it.",
        "example": "Record a valid prediction under v1, switch to v2, then restore v1. The restored version should reproduce the original prediction for the same input.",
        "action": "Follow README commands for v2 training, scripts.verify_versions and scripts.switch_model; stop and restart the local service when needed.",
        "checkpoint": "Verify model-info version and equality after rollback using the existing verification script."
      },
      {
        "title": "Package and verify without a public deployment",
        "concept": "Docker packages the runtime; the provided Dockerfile uses a non-root user. A local port binding to 127.0.0.1 avoids public exposure. CI runs reproducible tests; production would also need authentication, TLS, rate limits and operational controls.",
        "example": "Image configuration is copied at build time, so switching the host config alone does not update a running container. Rebuild/restart according to the handbook.",
        "action": "Read Dockerfile and the CI workflow. If Docker is installed, follow documented local build/run commands, stop any existing process on port 8000 and call /health.",
        "checkpoint": "Describe the difference between a local container test and a safe internet-facing production service."
      }
    ],
    "files": [
      [
        "src/train.py",
        "Fits and persists the versioned pipeline."
      ],
      [
        "src/contract.py",
        "Defines strict request/response validation."
      ],
      [
        "src/model_loader.py and src/predict.py",
        "Load validated artifact and perform inference."
      ],
      [
        "api/main.py",
        "Exposes FastAPI endpoints."
      ],
      [
        "src/drift.py",
        "Checks distributions against training references."
      ],
      [
        "scripts/switch_model.py and scripts/verify_versions.py",
        "Validate switching and rollback."
      ],
      [
        "Dockerfile",
        "Packages the inference runtime."
      ]
    ],
    "checks": [
      [
        "Why save preprocessing with the model?",
        "To apply exactly the same learned transformations at inference."
      ],
      [
        "Why is drift not proof of lower accuracy?",
        "Input change may not affect predictions or target relationship; measured labels are needed."
      ],
      [
        "Why does rollback need a restart?",
        "This service loads its active artifact at startup and intentionally does not hot-reload."
      ]
    ],
    "run": [
      "python -m scripts.prepare_data",
      "python -m src.train --version v1",
      "python -m pytest tests/test_training.py -q",
      "python -m uvicorn api.main:app --host 127.0.0.1 --port 8000",
      "Open http://127.0.0.1:8000/docs; follow remaining local tests in the handbook."
    ]
  }
} as const;
