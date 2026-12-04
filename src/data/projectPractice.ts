export const projectPractice = {
  "titanic-survival": {
    "title": "Calculate classification metrics from eight passengers",
    "code": "actual = [1, 0, 1, 1, 0, 0, 1, 0]\npredicted = [1, 0, 0, 1, 1, 0, 1, 0]\ntp = fp = tn = fn = 0\nfor truth, guess in zip(actual, predicted):\n    if truth == 1 and guess == 1:\n        tp += 1\n    elif truth == 0 and guess == 1:\n        fp += 1\n    elif truth == 0 and guess == 0:\n        tn += 1\n    else:\n        fn += 1\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nf1 = 2 * precision * recall / (precision + recall)\nprint(f\"TN={tn}, FP={fp}, FN={fn}, TP={tp}\")\nprint(f\"Accuracy={(tp + tn) / len(actual):.3f}\")\nprint(f\"Precision={precision:.3f}, Recall={recall:.3f}, F1={f1:.3f}\")",
    "output": "TN=3, FP=1, FN=1, TP=3\nAccuracy=0.750\nPrecision=0.750, Recall=0.750, F1=0.750",
    "explain": [
      "The two lists contain the known labels and predictions for the same fictional passengers in matching order. A list stores a sequence of values.",
      "zip pairs each known label with its prediction. The if/elif/else branches classify that pair into exactly one outcome; += 1 increases the count.",
      "The ratios have nonzero denominators in this example. Real metric functions must also handle cases where there are no predicted positives.",
      "Compare with evaluate_final() in src/train_model.py; scikit-learn computes these same metrics on the real held-out rows."
    ],
    "task": "Change the third predicted value from 0 to 1. What is recall?",
    "answer": "TP=4, FN=0, so recall=1.000. FP stays 1; precision=4/5=0.800.",
    "fixes": [
      [
        "Missing train.csv",
        "Extract the permitted Kaggle training CSV to data/train.csv; do not substitute the competition test file."
      ],
      [
        "Missing saved model",
        "Run the documented training command first; investigate the earliest traceback."
      ],
      [
        "Different accuracy",
        "Compare dataset, split seed and dependency versions; never tune on the held-out rows."
      ]
    ]
  },
  "house-price": {
    "title": "Read prediction error in dollars",
    "code": "from math import sqrt\nactual = [100000, 200000, 300000]\npredicted = [110000, 180000, 310000]\nerrors = [a - p for a, p in zip(actual, predicted)]\nmae = sum(abs(e) for e in errors) / len(errors)\nmse = sum(e ** 2 for e in errors) / len(errors)\nmean = sum(actual) / len(actual)\nr2 = 1 - sum(e ** 2 for e in errors) / sum((a - mean) ** 2 for a in actual)\nprint(errors)\nprint(f\"MAE={mae:.2f}, RMSE={sqrt(mse):.2f}, R2={r2:.3f}\")",
    "output": "[-10000, 20000, -10000]\nMAE=13333.33, RMSE=14142.14, R2=0.970",
    "explain": [
      "The list comprehension creates one signed residual for each actual/predicted price pair. A positive residual means underprediction.",
      "abs removes the sign before averaging; ** 2 squares each error. sqrt restores dollar units to mean squared error.",
      "R² compares squared error with predicting the actual evaluation-set mean. It is not a percentage of correct houses and can be negative.",
      "Use the same interpretation when reading the held-out metrics and actual-versus-predicted chart in the original handbook."
    ],
    "task": "Replace the middle prediction with 200000. Calculate the new MAE.",
    "answer": "Only two $10,000 errors remain: 20,000/3 = $6,666.67.",
    "fixes": [
      [
        "Dataset parquet missing",
        "Run download_data.py and check that data/ames_housing.parquet exists."
      ],
      [
        "Invalid property years",
        "Use build, remodel and sale years within the app's documented contract."
      ],
      [
        "Prediction far outside expectations",
        "Inspect input ranges and the historical Ames dataset scope; this is not a present-day appraisal."
      ]
    ]
  },
  "credit-card-fraud": {
    "title": "See why the decision threshold matters",
    "code": "actual = [1, 1, 0, 0, 0, 0]\nscores = [0.90, 0.40, 0.60, 0.35, 0.20, 0.10]\nfor threshold in [0.50, 0.30]:\n    flags = [int(s >= threshold) for s in scores]\n    tp = sum(a == 1 and f == 1 for a, f in zip(actual, flags))\n    fp = sum(a == 0 and f == 1 for a, f in zip(actual, flags))\n    fn = sum(a == 1 and f == 0 for a, f in zip(actual, flags))\n    print(f\"{threshold:.2f}: TP={tp}, FP={fp}, FN={fn}\")\n    print(f\"Precision={tp/(tp+fp):.3f}, Recall={tp/(tp+fn):.3f}\")",
    "output": "0.50: TP=1, FP=1, FN=1\nPrecision=0.500, Recall=0.500\n0.30: TP=2, FP=2, FN=0\nPrecision=0.500, Recall=1.000",
    "explain": [
      "scores are fixed hypothetical model outputs; lowering a threshold does not retrain the model.",
      "int converts a Boolean comparison into 0 or 1. Each sum counts the matching pairs, because True behaves as 1.",
      "Recall increases here while precision stays unchanged; on other data precision may increase or decrease.",
      "The actual project selects the threshold using validation data, not these six examples or the final test set."
    ],
    "task": "At threshold 0.70, calculate the precision and recall.",
    "answer": "Only the 0.90 score is flagged; precision=1/1=1.000 and recall=1/2=0.500.",
    "fixes": [
      [
        "High accuracy but no fraud flagged",
        "Examine recall, confusion counts and the validation threshold."
      ],
      [
        "Resampling error",
        "Use the documented imbalanced-learn training pipeline; never resample validation or test."
      ],
      [
        "Missing transaction features",
        "Use the project's documented anonymized V1–V28 schema; do not invent semantic meanings."
      ]
    ]
  },
  "customer-segmentation": {
    "title": "Perform one K-Means assignment and update",
    "code": "points = [1, 2, 8, 9]\ncenters = [1, 8]\ngroups = [[], []]\nfor point in points:\n    index = min(range(len(centers)), key=lambda i: abs(point - centers[i]))\n    groups[index].append(point)\ncenters = [sum(group) / len(group) for group in groups]\ninertia = sum((x - c) ** 2 for group, c in zip(groups, centers) for x in group)\nprint(groups)\nprint(centers)\nprint(f\"Inertia={inertia:.1f}\")",
    "output": "[[1, 2], [8, 9]]\n[1.5, 8.5]\nInertia=1.0",
    "explain": [
      "Each one-dimensional toy point belongs to its closest starting centroid. min uses the distance supplied by the lambda, a small anonymous function.",
      "append adds the point to the assigned group's list. Each new center is that group's mean.",
      "The final nested sum adds squared distances to the new centers. Inertia is not an accuracy metric; this toy case has no empty group.",
      "In the real project, transformed RFM vectors have three dimensions and model selection compares cluster evidence."
    ],
    "task": "Why would the real project scale RFM before clustering?",
    "answer": "Large monetary units could dominate distances; scaling makes dimensions more comparable.",
    "fixes": [
      [
        "Invalid CustomerID or cancelled invoice",
        "Review the original cleaning function before computing RFM."
      ],
      [
        "Unexpected segment name",
        "Compare measured profiles; cluster IDs have no inherent business meaning."
      ],
      [
        "Poor separation in PCA",
        "PCA is only a projection; examine full transformed RFM and silhouette evidence."
      ]
    ]
  },
  "retail-forecasting": {
    "title": "Build tomorrow's features using only the past",
    "code": "daily = [100, 120, 90, 130, 110, 140, 150]\nlag_1 = daily[-1]\nlag_7 = daily[-7]\nprior_mean = sum(daily[-7:]) / 7\nprint(f\"lag_1={lag_1}, lag_7={lag_7}, prior_7_mean={prior_mean:.1f}\")\nactual = [100, 125]\nforecast = [110, 100]\nmae = sum(abs(a - f) for a, f in zip(actual, forecast)) / len(actual)\nprint(f\"MAE={mae:.2f}\")",
    "output": "lag_1=150, lag_7=100, prior_7_mean=120.0\nMAE=17.50",
    "explain": [
      "Negative indices count from the end of the list. daily[-1] is the last completed day; daily[-7] is seven days back.",
      "The slice [-7:] returns only the last seven completed days. The target day is not present.",
      "The evaluation example compares two already observed targets against predictions made earlier.",
      "The real make_features() function uses pandas shift and rolling to reproduce this logic at every date, with additional lags."
    ],
    "task": "If the last completed day becomes 220, what is the new rolling mean?",
    "answer": "The total increases by 70 from 840 to 910, so the new mean is 130.",
    "fixes": [
      [
        "Missing workbook",
        "Run the official downloader and verify data/Online Retail.xlsx."
      ],
      [
        "Missing or unsorted dates",
        "Inspect daily aggregation and the complete calendar before calling make_features()."
      ],
      [
        "Poor forecast",
        "Compare validation MAE with the seasonal naive baseline; avoid choosing settings from test results."
      ]
    ]
  },
  "movie-recommender": {
    "title": "Calculate cosine similarity and hybrid ranking",
    "code": "from math import sqrt\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    norm_a = sqrt(sum(x * x for x in a))\n    norm_b = sqrt(sum(y * y for y in b))\n    return dot / (norm_a * norm_b)\na = [1, 1, 0]\nb = [1, 0, 1]\nprint(f\"Cosine={cosine(a, b):.3f}\")\ncontent, collaborative = 0.8, 0.4\nhybrid = 0.45 * content + 0.55 * collaborative\nprint(f\"Hybrid={hybrid:.3f}\")",
    "output": "Cosine=0.500\nHybrid=0.580",
    "explain": [
      "def defines a reusable function; the dot product multiplies corresponding entries and adds them.",
      "The norm is the square root of the squared entries. Dividing by both norms measures directional similarity; these toy vectors are nonzero and have equal length.",
      "The hybrid combines two separately calculated signals using the actual project's 45/55 weighting.",
      "In the full recommender, similarity comes from genre/decade labels and rating vectors, not movie plot embeddings."
    ],
    "task": "What is the hybrid score for content=.2 and collaborative=.9?",
    "answer": "0.45×0.2 + 0.55×0.9 = 0.585, slightly higher than 0.580.",
    "fixes": [
      [
        "Unknown movie ID",
        "Use the app's popularity fallback instead of inventing a similarity."
      ],
      [
        "Empty rating history",
        "Distinguish unobserved interactions from genuine zero ratings."
      ],
      [
        "Plausible suggestions but poor evaluation",
        "Inspect the held-out Hit Rate@10 and compare the baseline."
      ]
    ]
  },
  "disaster-tweets": {
    "title": "Watch words become TF-IDF features",
    "code": "import re\nfrom math import log\ntext = \"NOT flooding @user #weather\"\ntext = re.sub(r\"(?<!\\w)@\\w+\", \" \", text)\ntokens = text.replace(\"#\", \" \").lower().split()\nbigrams = [\" \".join(pair) for pair in zip(tokens, tokens[1:])]\nprint(tokens)\nprint(bigrams)\ntf = 1 + log(2)\nidf = log((1 + 2) / (1 + 1)) + 1\nprint(f\"Unnormalized weight={tf * idf:.3f}\")",
    "output": "['not', 'flooding', 'weather']\n['not flooding', 'flooding weather']\nUnnormalized weight=2.380",
    "explain": [
      "re.sub removes a mention using a regular expression; the simplified example retains negation and the hashtag word.",
      "split creates word tokens. zip pairs adjacent tokens to create bigrams; this example is simpler than the real vectorizer's full tokenization.",
      "For a separate toy corpus of two documents where a term occurs twice in one document only, sublinear TF=1+ln(2) and smoothed IDF=1+ln(3/2).",
      "The real TfidfVectorizer also applies L2 normalization and fits vocabulary on training data only."
    ],
    "task": "Why keep 'not flooding' as a bigram?",
    "answer": "It gives the classifier a feature that preserves part of the local negation context.",
    "fixes": [
      [
        "Missing Kaggle training file",
        "Place the permitted train.csv in data/; do not claim fixture test results as Kaggle accuracy."
      ],
      [
        "Empty input after cleanup",
        "Provide meaningful nonempty text."
      ],
      [
        "Unexpected prediction for metaphor",
        "Inspect token features and errors; the classifier cannot establish whether an event occurred."
      ]
    ]
  },
  "digit-recognizer": {
    "title": "Calculate a convolution and max pooling",
    "code": "patch = [[1, 2, 0], [3, 1, 2], [0, 1, 3]]\nkernel = [[1, 0, -1], [1, 0, -1], [1, 0, -1]]\nproducts = [patch[r][c] * kernel[r][c] for r in range(3) for c in range(3)]\nvalue = sum(products)\nrelu = max(0, value)\npool = max([0, 2, 1, 3])\nprint(products)\nprint(f\"Convolution={value}, ReLU={relu}, MaxPool={pool}\")\nprint(f\"CNN parameters={16*(1*3*3+1)+32*(16*3*3+1)+128*64+64+64*10+10}\")",
    "output": "[1, 0, 0, 3, 0, -2, 0, 0, -3]\nConvolution=-1, ReLU=0, MaxPool=3\nCNN parameters=13706",
    "explain": [
      "Each nested list represents rows of a tiny image or filter. Two loops multiply corresponding cells.",
      "The sum is the cross-correlation response with zero bias, as used by PyTorch Conv2d. ReLU keeps positive values and clips negative ones.",
      "The unrelated illustrative 2×2 activation window pools to its maximum. Pooling reduces spatial dimensions, not the number of channels.",
      "The last expression calculates actual DigitCNN parameter counts from its convolution and dense layer dimensions."
    ],
    "task": "Change patch[0][0] to 4. What does ReLU return?",
    "answer": "The convolution increases by 3 to 2, so ReLU=2.",
    "fixes": [
      [
        "Tensor shape error",
        "Use the project helper to_tensor to supply (N,1,8,8) normalized intensities."
      ],
      [
        "No model file",
        "Train first and check artifacts/digits-cnn.pt."
      ],
      [
        "Poor photo prediction",
        "Crop a single digit, inspect the 8×8 preview and remember camera images differ from the built-in dataset."
      ]
    ]
  },
  "ai-content-creator": {
    "title": "Check a structured draft before trusting it",
    "code": "import json\nraw = '{\"headline\":\"Reading club\",\"body\":\"Join us Saturday\",\"cta\":\"Sign up\"}'\ndraft = json.loads(raw)\nrequired = {\"headline\", \"body\", \"cta\", \"audience\", \"tone\", \"caveat\"}\nmissing = sorted(required - set(draft))\nprint(\"Missing fields:\", \", \".join(missing))\nprint(\"Complete:\", not missing)\nprint(\"Human fact check still required\")",
    "output": "Missing fields: audience, caveat, tone\nComplete: False\nHuman fact check still required",
    "explain": [
      "json.loads parses a string into a Python dictionary; JSON syntax may be valid even when required keys are missing.",
      "A set holds unique items. Subtracting the draft keys from the required keys reveals omissions.",
      "The Boolean expression not missing is true only when the missing list is empty. This is a simplified schema check, not the actual Pydantic model.",
      "The real ContentResult schema validates types and other constraints; neither version guarantees factual correctness."
    ],
    "task": "Add the three missing fields. Does the draft become fact-checked?",
    "answer": "No. Completeness and factual verification are independent.",
    "fixes": [
      [
        "Missing API key",
        "Use the offline template mode or configure the optional provider locally; never share keys in code."
      ],
      [
        "Malformed JSON or rejected fields",
        "Inspect the validation error; a failed response must not be labelled successful AI generation."
      ],
      [
        "Local model unavailable",
        "Follow the Ollama instructions or use template mode; no paid call is necessary."
      ]
    ]
  },
  "pdf-rag": {
    "title": "Split text into overlapping chunks and retain page identity",
    "code": "words = \"one two three four five six seven eight nine ten\".split()\nsize, overlap = 4, 1\nstart = 0\npage = 3\nwhile start < len(words):\n    chunk = words[start:start + size]\n    print(f\"page={page}: {' '.join(chunk)}\")\n    if start + size >= len(words):\n        break\n    start += size - overlap",
    "output": "page=3: one two three four\npage=3: four five six seven\npage=3: seven eight nine ten",
    "explain": [
      "split creates a list of words from one illustrative page.",
      "Slicing takes at most size words from start. Joining converts them back into readable text.",
      "Advancing by size minus overlap repeats one word at a boundary. The break avoids an unnecessary final duplicate tail.",
      "The full project stores source page metadata with every chunk and uses a larger word window. The separate semantic version uses tokens rather than these word counts."
    ],
    "task": "What is the stride if size=140 and overlap=30?",
    "answer": "140−30=110 words.",
    "fixes": [
      [
        "No extracted text",
        "Use a permitted text-based PDF; scans need a separate approved OCR step."
      ],
      [
        "Wrong passage retrieved",
        "Inspect actual ranked excerpts, rephrase the question and check citations."
      ],
      [
        "Confidential file",
        "Keep indexes local and do not send excerpts to an optional provider without authorization."
      ]
    ]
  },
  "ai-research-assistant": {
    "title": "Verify quotation provenance before citing a source",
    "code": "sources = {\"DEMO-1\": \"Trees provide shade. Water can limit cooling.\",\n           \"DEMO-2\": \"Urban design affects local temperatures.\"}\nnotes = [(\"DEMO-1\", \"Trees provide shade.\"),\n         (\"DEMO-2\", \"Trees provide shade.\"),\n         (\"DEMO-3\", \"Cooling is guaranteed.\")]\nfor source_id, quote in notes:\n    valid = source_id in sources and quote in sources[source_id]\n    print(f\"{source_id}: {'accepted' if valid else 'rejected'}\")",
    "output": "DEMO-1: accepted\nDEMO-2: rejected\nDEMO-3: rejected",
    "explain": [
      "The dictionary maps fictional source IDs to source text. Each note pairs an ID with a proposed exact quotation.",
      "The and operator short-circuits: if an ID does not exist, the code does not try to look it up.",
      "The containment check tests quote provenance, not whether the original statement is scientifically true.",
      "The actual research workflow records source IDs, evidence and verification in a trace before generating its brief."
    ],
    "task": "Can an exact quotation from DEMO-1 still be misleading?",
    "answer": "Yes. It may be incomplete, outdated or unsupported; check context and independent evidence.",
    "fixes": [
      [
        "Wikipedia search fails",
        "Use the original classroom mode for offline practice; check network/rate limits for live mode."
      ],
      [
        "Quote rejected",
        "Find the exact original wording and source ID rather than fabricating a citation."
      ],
      [
        "No relevant evidence",
        "Narrow the question or report the evidence gap; do not force a confident conclusion."
      ]
    ]
  },
  "model-to-production": {
    "title": "Calculate two drift measurements",
    "code": "training_mean, training_sd = 50, 10\nbatch_mean = 57\nshift = abs(batch_mean - training_mean) / training_sd\nbefore = [0.7, 0.3]\nafter = [0.4, 0.6]\ntv = 0.5 * sum(abs(a - b) for a, b in zip(before, after))\nprint(f\"Standardized shift={shift:.2f}\")\nprint(f\"Numeric drift={shift >= 0.5}\")\nprint(f\"Total variation={tv:.2f}\")\nprint(f\"Categorical drift={tv >= 0.15}\")",
    "output": "Standardized shift=0.70\nNumeric drift=True\nTotal variation=0.30\nCategorical drift=True",
    "explain": [
      "The numeric change is measured in units of training standard deviation. The toy reference has nonzero spread.",
      "Total variation compares category proportions by summing absolute differences and dividing by two; both distributions sum to one.",
      "The comparisons use the documented educational thresholds. A flag is not proof of lower model accuracy.",
      "The actual drift script also checks missingness and data contracts, then reports findings without automatically retraining."
    ],
    "task": "If the new numeric mean is 53, is the threshold crossed?",
    "answer": "The standardized shift is 3/10=0.30, below 0.5.",
    "fixes": [
      [
        "HTTP 422",
        "Use examples/customer.json and inspect the response field errors; do not loosen validation blindly."
      ],
      [
        "Model fails to load",
        "Check trained version, metadata, hash and exact dependency versions."
      ],
      [
        "Rollback appears ineffective",
        "Stop and restart the service after switching; rebuild a Docker image if the configuration was copied into it."
      ]
    ]
  }
} as const;
