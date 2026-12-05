export const projectMastery = {
  "titanic-survival": {
    "assignments": [
      [
        "Compare two preprocessing choices",
        "In a separate experiment copy, keep the same training partition and compare median versus mean age imputation using cross-validation. Record the mean F1 and spread, then explain the result.",
        "Both imputers must be fitted inside each training fold. Choose using CV only; a small improvement may be sampling noise. Do not tune against the published holdout."
      ],
      [
        "Explain one mistaken prediction",
        "Use the actual final confusion matrix to choose a false positive or false negative. Inspect its permitted inputs and describe what the model could and could not know.",
        "Compare predicted class with the actual label; explain possible missing variables and overlapping patterns. A feature association does not establish a causal reason for survival."
      ]
    ],
    "interviews": [
      [
        "Why fit preprocessing inside a pipeline?",
        "It applies the same learned transformations at inference and prevents validation information leaking into each training fit."
      ],
      [
        "Why stratify the split?",
        "Survival is a binary label; stratification maintains similar proportions in the partitions."
      ],
      [
        "Can a forest explain individual historical outcomes with certainty?",
        "No. Its predictions reflect patterns in available training features and may be mistaken."
      ]
    ],
    "deploy": [
      "Run the documented local Streamlit application after training and keep the fitted pipeline with its metadata.",
      "If sharing a demonstration, confirm the competition rules permit the intended use; never publish restricted training records or bundle unlicensed data.",
      "Use environment-specific dependencies, input validation and trusted joblib artifacts only. A public service needs additional privacy and operational review."
    ],
    "evidence": [
      "titanic/titanic-app-form.png",
      "Existing genuine application form: identify the raw passenger fields before submitting a prediction."
    ]
  },
  "house-price": {
    "assignments": [
      [
        "Compare errors in a fresh validation experiment",
        "Use training-only folds to compare a simple linear model with a regularized candidate; record MAE and RMSE in dollars.",
        "Keep identical fold assignments and fit preprocessing per fold. Lower MAE means smaller average magnitude, whereas RMSE weights large misses more heavily by squaring errors before averaging."
      ],
      [
        "Trace a derived feature",
        "Enter two otherwise identical valid property examples with different build years. Calculate house age manually and trace the input row through the saved pipeline.",
        "Age equals sale year minus build year. An observed prediction change is the model's estimated association, not evidence of a causal renovation return."
      ]
    ],
    "interviews": [
      [
        "What does a negative residual mean?",
        "Actual price is below predicted price: the model overestimated."
      ],
      [
        "Why encode overall quality categorically here?",
        "The implementation treats that field as a category; the learned preprocessing defines the representation."
      ],
      [
        "Why might a model with low CV error fail on a different city?",
        "The distribution, pricing period and property relationships may differ from historical Ames training data."
      ]
    ],
    "deploy": [
      "Serve the local saved pipeline with the matching preprocessing and app metadata.",
      "Keep the historical market disclaimer; validate feature ranges and years before inference.",
      "For a shared demo, use permitted examples, pin dependencies, test the saved model in the target environment and avoid representing estimates as professional valuations."
    ],
    "evidence": [
      "house-price/streamlit-house-price-prediction.png",
      "Existing genuine prediction screen: compare the input fields and estimated sale price, not a current market valuation."
    ]
  },
  "credit-card-fraud": {
    "assignments": [
      [
        "Compare two threshold policies",
        "Use outputs/validation_thresholds.csv to select two candidate cutoffs and compare precision and recall; explain the expected review burden.",
        "Lowering the threshold cannot decrease the number of flags on fixed scores. Recall is nondecreasing, while precision can rise or fall. Use validation only."
      ],
      [
        "Design a cost-sensitive comparison",
        "For a hypothetical policy with FP=40 and FN=20, compare costs when review costs 2 and missed fraud costs 100. Repeat for FP=100 and FN=10.",
        "Policy A costs 40×2+20×100=2,080; B costs 100×2+10×100=1,200 illustrative units. Actual business costs need independent evidence."
      ]
    ],
    "interviews": [
      [
        "Why use PR metrics?",
        "Rare positives make the quality and coverage of positive flags especially important; accuracy may be misleading."
      ],
      [
        "Where may SMOTE be applied?",
        "Inside training folds only, never validation or test."
      ],
      [
        "Is the cutoff equivalent to retraining?",
        "No. The cutoff changes how fixed scores map to decisions."
      ]
    ],
    "deploy": [
      "Keep this an educational review demonstration, not a bank fraud prevention service.",
      "Package the trusted fitted bundle with the validation-selected cutoff; validate all anonymized inputs.",
      "Any production use would require security, access controls, calibrated risk assessment, monitoring and human investigation; a flag alone is not proof."
    ],
    "evidence": [
      "credit-card-fraud/fraud-app-flagged-example.png",
      "Existing genuine flagged-example screen: identify score and decision cutoff. A review flag is not proof of wrongdoing."
    ]
  },
  "customer-segmentation": {
    "assignments": [
      [
        "Compare cluster profiles",
        "Read the measured profiles and pick two groups. Explain their recency, frequency and monetary differences in original units.",
        "Use observed medians or means as appropriate to the report. Names must follow measured behavior, not fixed cluster numbers."
      ],
      [
        "Test a different cluster count",
        "In a separate copy, compare k with one neighboring candidate using the same transformed RFM rows. Record inertia, silhouette and group sizes.",
        "Inertia typically falls as k increases; silhouette and business interpretability may not. Reject a solution that creates unusable groups even if one metric improves."
      ]
    ],
    "interviews": [
      [
        "Why use log1p?",
        "It compresses large positive values and handles zero without taking log(0)."
      ],
      [
        "Does PCA determine business segments?",
        "No. Here it projects features for visualization; clustering is performed on transformed RFM."
      ],
      [
        "What does DBSCAN label −1 mean?",
        "Noise under its density rule, not necessarily a bad customer."
      ]
    ],
    "deploy": [
      "Keep the original fitted preprocessing and cluster model together for new RFM rows.",
      "Use de-identified, permitted customer records; never publish raw identifiers or purchase histories.",
      "Define the reference date and monitoring process before applying segments to new periods; review fairness and business use."
    ],
    "evidence": [
      "customer-segmentation/customer-segmentation-result.png",
      "Existing genuine segment result: compare the assigned segment with measured RFM profiles."
    ]
  },
  "retail-forecasting": {
    "assignments": [
      [
        "Evaluate a simple baseline",
        "On validation dates, calculate MAE for the previous-week value and a trailing seven-day average using observed earlier actuals only.",
        "Compare equal dates with equal information availability. A learned model should justify its complexity against the baseline."
      ],
      [
        "Spot forecast leakage",
        "For tomorrow's seven-day average, use the seven completed values 100,120,90,130,110,140,150. Explain why appending tomorrow's actual before rolling is invalid.",
        "The mean is 840/7=120. Tomorrow's target is not available at the forecast origin; shift before rolling."
      ]
    ],
    "interviews": [
      [
        "Why not randomly split time series?",
        "Future patterns can leak into training and make earlier validation unrealistically easy."
      ],
      [
        "What exactly is forecast here?",
        "Next-day gross positive UK order value, not profit or net revenue."
      ],
      [
        "Is 28-day test evaluation a 28-day future forecast?",
        "No; the implementation uses newly observed prior actuals for each next-day prediction."
      ]
    ],
    "deploy": [
      "Run Streamlit locally using the actual generated metrics, predictions and next-day artifact.",
      "For a scheduled service, define data freshness, daily cutoffs, time zone and monitoring before generating forecasts.",
      "Do not silently turn missing data into confirmed zero demand or promise multi-day forecasts from a one-step model."
    ],
    "evidence": [
      "retail-forecasting/desktop-app.png",
      "Existing genuine retail application evidence from the verified UCI workbook: inspect the date and actual-versus-forecast values."
    ]
  },
  "movie-recommender": {
    "assignments": [
      [
        "Compare recommendation strategies",
        "Select the same seed movie under popularity, content and hybrid modes. Record five titles and inspect their available scores.",
        "Explain differences in terms of observed popularity, genre/decade similarity and rating-vector similarity. Do not claim the synthetic ratings represent actual streaming behavior."
      ],
      [
        "Calculate a ranking hit rate",
        "For five fictional held-out users, suppose three hidden movies appear in the top ten. Explain the score and why hiding the item after fitting is invalid.",
        "Hit Rate@10=3/5=0.60. Holding out after fitting leaks the hidden interaction into the similarity or popularity signal."
      ]
    ],
    "interviews": [
      [
        "What is cold start?",
        "A new user or item has little interaction history, so collaborative similarity is weak or unavailable."
      ],
      [
        "What does a zero in the sparse rating matrix mean?",
        "Here it represents no observed entry, not an explicit zero-star rating."
      ],
      [
        "What is a hybrid score?",
        "A weighted combination of content and collaborative signals; it is not a probability."
      ]
    ],
    "deploy": [
      "Run the local application with saved metadata, neighbor models and sparse matrices.",
      "Check permissions for any replacement movie metadata or rating data; keep the synthetic-data disclosure.",
      "For a shared service, bound requests and top-N results, monitor relevance and support a transparent popularity fallback."
    ],
    "evidence": [
      "movie-recommender/movie-recommender-results.png",
      "Existing genuine recommendations screen: inspect the chosen strategy and ranking components."
    ]
  },
  "disaster-tweets": {
    "assignments": [
      [
        "Compare vocabulary settings",
        "In a separate copy, compare unigram-only and unigram-plus-bigram TF-IDF on validation rows. Keep the exact normalized-text split fixed.",
        "Fit vectorizers on training text only. Compare validation F1 and errors involving negation; do not repeatedly tune against Kaggle holdout labels."
      ],
      [
        "Audit figurative language",
        "Enter two original fictional messages: 'drowning in paperwork' and 'floodwater entered homes'. Record scores and inspect why they may differ.",
        "The pipeline measures learned linguistic patterns. A predicted class cannot establish whether either statement is factually true."
      ]
    ],
    "interviews": [
      [
        "Why deduplicate normalized text before splitting?",
        "Identical text across partitions would make test performance artificially optimistic."
      ],
      [
        "Why use TF-IDF with a fitted pipeline?",
        "It converts text into numeric features with training-only vocabulary and IDF statistics."
      ],
      [
        "Is the current model a Transformer?",
        "No. It uses TF-IDF with logistic regression and Multinomial Naive Bayes candidates."
      ]
    ],
    "deploy": [
      "Use the local Streamlit app after training on your permitted data; keep the saved vectorizer and cutoff.",
      "The included fictional fixture is for smoke testing, not official Kaggle model performance.",
      "Do not expose the demo as an emergency notification system or publish restricted competition text; human verification remains essential."
    ],
    "evidence": [
      "disaster-tweets/desktop-app.png",
      "Existing genuine Streamlit capture uses the explicitly fictional smoke-test fixture, not official Kaggle evaluation."
    ]
  },
  "digit-recognizer": {
    "assignments": [
      [
        "Inspect tensor dimensions",
        "Calculate the shapes after each convolution and pooling operation, then verify with a dummy tensor in a separate project copy.",
        "Input N×1×8×8 → N×16×8×8 → N×16×4×4 → N×32×4×4 → N×32×2×2 → N×128 → N×64 → N×10."
      ],
      [
        "Compare clean digits with camera uploads",
        "Try three original single-digit images with different stroke thicknesses and inspect each normalized 8×8 preview. Describe any failure without retraining on test examples.",
        "Differences in centering, contrast and resolution can cause domain shift. Three uploads are a diagnostic, not a reliable estimate of general accuracy."
      ]
    ],
    "interviews": [
      [
        "Why does CrossEntropyLoss receive logits?",
        "PyTorch combines log-softmax and negative log-likelihood internally; adding softmax beforehand changes the objective."
      ],
      [
        "How many learned parameters are in DigitCNN?",
        "160+4,640+8,256+650=13,706 including biases."
      ],
      [
        "Why use eval() and no_grad() for inference?",
        "They request evaluation behavior and avoid gradient tracking; predictions do not update weights."
      ]
    ],
    "deploy": [
      "Train and save the actual CNN first; run the upload application locally with the matching architecture and dependencies.",
      "Bound upload sizes and dimensions and use only trusted model weights; do not retain private uploaded images unnecessarily.",
      "CPU inference may be sufficient for the small model, but public hosting still requires resource limits, privacy controls and robustness testing."
    ],
    "evidence": [
      "digit-recognizer/desktop-app.png",
      "Existing genuine application capture using the built-in digit dataset and an uploaded example: inspect the transformed 8×8 preview."
    ]
  },
  "ai-content-creator": {
    "assignments": [
      [
        "Create two formats from the same brief",
        "Use template mode to produce a social post and email from a fictional, fixed brief. Compare structure and check that no unsupported facts appear.",
        "Label both outputs as template-generated. Compare call to action, tone and factual consistency; a different style does not imply model intelligence."
      ],
      [
        "Design an invalid response test",
        "In a separate test copy, use a mocked provider output missing a required field or containing an unsupported source_mode. Predict the validation outcome.",
        "The real schema must reject invalid output. A successful JSON parse is not equivalent to a valid ContentResult or verified facts."
      ]
    ],
    "interviews": [
      [
        "What does temperature control?",
        "It affects token sampling variability when supported by the model; it does not guarantee truth."
      ],
      [
        "Why require source_mode?",
        "It distinguishes deterministic templates from actual remote or local model generation."
      ],
      [
        "Why human fact checking after schema validation?",
        "The schema checks structure and constraints, not whether a price, date or claim is supported."
      ]
    ],
    "deploy": [
      "Use local template mode without keys, or the optional local model after satisfying hardware and download requirements.",
      "For remote mode, store secrets outside source, obtain explicit consent and review data handling and provider costs.",
      "Before a public service, add authentication, quotas, abuse controls and human publication review. Never promise automatic factual correctness."
    ],
    "evidence": [
      "ai-content-creator/content-studio-desktop-result.png",
      "Existing genuine result screen: inspect the displayed generation mode and editorial checks."
    ]
  },
  "pdf-rag": {
    "assignments": [
      [
        "Compare chunk windows",
        "On an original permitted text page, compare two valid size/overlap settings and inspect how many chunks they generate.",
        "Stride equals size minus overlap; overlap must be smaller than size. Larger overlap increases repeated context, not guaranteed answer quality."
      ],
      [
        "Test grounding and abstention",
        "Ask the sample cancellation question, then ask something unrelated to the fictional document. Record the actual cited page or abstention and inspect the source.",
        "A correct supported result must be traced to original page text; weak evidence should not be treated as proof that the whole PDF lacks an answer."
      ]
    ],
    "interviews": [
      [
        "Why use the same fitted vectorizer for a query?",
        "Passages and questions must occupy the same vocabulary and weighting space."
      ],
      [
        "Does TF-IDF understand all paraphrases?",
        "No; it is lexical retrieval and may miss synonymous wording."
      ],
      [
        "Does a valid citation guarantee a true claim?",
        "No. It identifies evidence to inspect; the evidence may be irrelevant or wrong."
      ]
    ],
    "deploy": [
      "Run local sample indexing and offline retrieval before any remote generation.",
      "Keep extracted text and indexes private; use only permitted searchable PDFs and do not claim OCR support.",
      "If considering a shared deployment, add authentication, isolated storage, stronger parser sandboxing and upload limits; obtain explicit consent before sending excerpts remotely."
    ],
    "evidence": [
      "pdf-rag/pdf-rag-app-desktop-answer.png",
      "Existing genuine answer screen: inspect page citations and source excerpts against the original sample PDF."
    ]
  },
  "ai-research-assistant": {
    "assignments": [
      [
        "Trace a report claim",
        "Run the classroom workflow and locate one reported quote. Record its source ID, exact sentence and corresponding audit step.",
        "Verify the exact quotation in the original note. Label it classroom evidence, not peer-reviewed research."
      ],
      [
        "Test a citation failure",
        "In a separate mock or scratch example, associate a valid sentence with the wrong source ID. Explain the verification outcome.",
        "A quote tied to the wrong source must be rejected. Even a correctly sourced sentence still requires independent fact assessment."
      ]
    ],
    "interviews": [
      [
        "What is the default planner?",
        "An explicit bounded workflow, not an autonomous LLM planner."
      ],
      [
        "Why separate search and reading?",
        "A candidate result is not the source passage itself; reading preserves the actual evidence."
      ],
      [
        "What does lexical relevance measure?",
        "Term overlap, not entailment, scientific quality or factual accuracy."
      ]
    ],
    "deploy": [
      "Run the offline classroom mode first; use live Wikipedia only for public topics and treat source extracts as untrusted.",
      "If optional remote synthesis is enabled, use explicit consent, secrets outside code and spending limits.",
      "A shared research service needs source provenance, request limits, network restrictions and human review; do not claim exhaustive web or primary-source research."
    ],
    "evidence": [
      "ai-research-assistant/research-desktop-result.png",
      "Existing genuine research result: inspect the cited brief and original evidence rather than trusting fluency."
    ]
  },
  "model-to-production": {
    "assignments": [
      [
        "Test one valid and one invalid API input",
        "Start the documented local service. Submit examples/customer.json, then a copy with negative tenure. Record the HTTP response and field error.",
        "The valid request should reach inference; the invalid one should be rejected with HTTP 422 before prediction. Use generated examples, not customer records."
      ],
      [
        "Verify rollback",
        "Record v1 response, follow the documented v2 switch and restart, then restore v1 and repeat the identical input. Compare version and probability.",
        "The active version should reflect each restart and the restored v1 probability should reproduce the original. v2 is a different regularization setting, not automatically better."
      ]
    ],
    "interviews": [
      [
        "Why save the whole pipeline?",
        "It preserves the exact fitted transformations as well as the estimator, avoiding training-serving mismatch."
      ],
      [
        "Does feature drift prove accuracy degradation?",
        "No. Drift describes a distribution change; performance needs recent labelled evaluation."
      ],
      [
        "Why restart after changing version?",
        "The service loads its model at startup and intentionally does not hot-reload."
      ]
    ],
    "deploy": [
      "Use the existing local FastAPI and Docker instructions; bind to 127.0.0.1 and verify /health, /model-info and /predict.",
      "Keep immutable model versions and artifact metadata; rebuild the container when its copied configuration changes.",
      "Production requires authentication, TLS, rate limits, operational monitoring, secured model storage, and a tested rollback plan. Local Docker verification is not a public deployment."
    ],
    "evidence": [
      "model-to-production/api-swagger-docs.png",
      "Existing genuine Swagger interface: identify the documented endpoints and the request/response contract."
    ]
  }
} as const;
