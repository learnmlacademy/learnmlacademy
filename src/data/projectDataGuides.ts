export const projectDataGuides = {
  "titanic-survival": {
    "source": "Official Kaggle Titanic training data. Download after accepting the competition rules; do not redistribute. The target is available in train.csv, not the competition test.csv.",
    "fields": [
      {
        "name": "Pclass",
        "type": "Category (1/2/3)",
        "meaning": "Ticket class; encoded as a category."
      },
      {
        "name": "Sex",
        "type": "Category",
        "meaning": "Recorded sex in historical passenger data."
      },
      {
        "name": "Age",
        "type": "Numeric, years",
        "meaning": "May be missing; training-fitted median imputation."
      },
      {
        "name": "SibSp",
        "type": "Integer count",
        "meaning": "Siblings/spouses aboard."
      },
      {
        "name": "Parch",
        "type": "Integer count",
        "meaning": "Parents/children aboard."
      },
      {
        "name": "Fare",
        "type": "Numeric",
        "meaning": "Recorded ticket fare."
      },
      {
        "name": "Embarked",
        "type": "Category",
        "meaning": "Port of embarkation; may be missing."
      },
      {
        "name": "Survived",
        "type": "Label 0/1",
        "meaning": "Training outcome, never a predictor."
      }
    ],
    "example": "Illustrative row: Pclass=3, Sex=male, Age missing, SibSp=0, Parch=0, Fare=8, Embarked=S, Survived=0. This is not a copied passenger record.",
    "functions": [
      {
        "name": "load_and_split()",
        "input": "CSV with features and Survived",
        "operation": "Validate dataset; separate predictors from label; stratify the 80/20 split.",
        "output": "Training and sealed test partitions."
      },
      {
        "name": "make_preprocessor()",
        "input": "Numeric and categorical columns",
        "operation": "Fit median/mode imputers, StandardScaler and one-hot encoding on training folds.",
        "output": "ColumnTransformer that can transform new rows."
      },
      {
        "name": "compare_models()",
        "input": "Training features and labels",
        "operation": "Evaluate candidate classifier pipelines using cross-validation.",
        "output": "Mean CV F1 scores for model selection."
      },
      {
        "name": "tune_winner()",
        "input": "Selected model and training rows",
        "operation": "Search candidate hyperparameters on training folds.",
        "output": "Fitted search result and chosen settings."
      },
      {
        "name": "evaluate_final()",
        "input": "Final pipeline and test partition",
        "operation": "Predict, count mistakes and calculate classification metrics.",
        "output": "Held-out results and confusion matrix."
      },
      {
        "name": "save_and_reload()",
        "input": "Fitted pipeline",
        "operation": "Persist and reload model and transforms together.",
        "output": "Reusable model artifact."
      }
    ],
    "checkpoints": [
      [
        "Before training",
        "data/train.csv",
        "Confirm all seven named predictors and Survived exist; don't copy test.csv into this path."
      ],
      [
        "After cross-validation",
        "outputs/model_comparison.csv",
        "Read F1 and variability rather than choosing the largest training accuracy."
      ],
      [
        "After tuning",
        "outputs/tuning_results.csv",
        "Read candidate settings and CV results; do not adjust using test labels."
      ],
      [
        "After inference",
        "Original app evidence and final metrics",
        "Compare one valid form prediction with the actual saved pipeline. The historical label is not a causal explanation."
      ]
    ]
  },
  "house-price": {
    "source": "Ames Housing parquet produced by the project's downloader. Column names below use the normalized names created by normalize_columns().",
    "fields": [
      {
        "name": "gr_liv_area",
        "type": "Numeric, sq ft",
        "meaning": "Above-ground living area."
      },
      {
        "name": "garage_cars",
        "type": "Count",
        "meaning": "Garage car capacity."
      },
      {
        "name": "garage_area",
        "type": "Numeric, sq ft",
        "meaning": "Garage floor area."
      },
      {
        "name": "total_bsmt_sf",
        "type": "Numeric, sq ft",
        "meaning": "Total basement area."
      },
      {
        "name": "full_bath / half_bath",
        "type": "Counts",
        "meaning": "Inputs to total_bathrooms."
      },
      {
        "name": "bedroom_abv_gr",
        "type": "Count",
        "meaning": "Above-ground bedrooms."
      },
      {
        "name": "fireplaces",
        "type": "Count",
        "meaning": "Number of fireplaces."
      },
      {
        "name": "year_built / year_remod_add / year_sold",
        "type": "Years",
        "meaning": "Inputs to house_age_at_sale and years_since_remodel."
      },
      {
        "name": "lot_area",
        "type": "Numeric, sq ft",
        "meaning": "Lot area."
      },
      {
        "name": "neighborhood / house_style",
        "type": "Categories",
        "meaning": "Location and dwelling style."
      },
      {
        "name": "kitchen_qual / overall_qual",
        "type": "Categories",
        "meaning": "Quality ratings; handled by categorical preprocessing."
      },
      {
        "name": "sale_price",
        "type": "Numeric, USD",
        "meaning": "Regression target; historical price."
      }
    ],
    "example": "Illustrative raw fields: year_built=2000, year_remod_add=2008, year_sold=2010, full_bath=2, half_bath=1. Derived age=10, time since remodel=2, bathrooms=2.5. Other required inputs must still be supplied.",
    "functions": [
      {
        "name": "normalize_column_name() / normalize_columns()",
        "input": "Raw dataset column names",
        "operation": "Standardize names into lowercase underscore form.",
        "output": "Consistent schema."
      },
      {
        "name": "build_model_frame()",
        "input": "Normalized raw property records",
        "operation": "Validate required fields, coerce numbers and derive age and bathroom features.",
        "output": "14 model features plus sale_price."
      },
      {
        "name": "make_preprocessor()",
        "input": "Numeric and categorical feature groups",
        "operation": "Impute, encode categories and optionally scale numeric features.",
        "output": "Fitted preprocessing stage inside pipeline."
      },
      {
        "name": "candidate_models() / compare_models()",
        "input": "Training rows",
        "operation": "Build regressors and compare validation errors.",
        "output": "Cross-validation comparison."
      },
      {
        "name": "tuning_grid() / main()",
        "input": "Selected estimator and training rows",
        "operation": "Search settings, evaluate the sealed test and save the final pipeline.",
        "output": "Dollar-error metrics and reusable model."
      },
      {
        "name": "build_metadata()",
        "input": "Training schema and metrics",
        "operation": "Record the information required by the application.",
        "output": "App metadata alongside model."
      }
    ],
    "checkpoints": [
      [
        "Download",
        "data/ames_housing.parquet",
        "Inspect dataset shape and names before selecting features."
      ],
      [
        "Compare",
        "outputs/model_comparison.csv",
        "Read cross-validated error values; smaller error is better."
      ],
      [
        "Train",
        "models/house_price_pipeline.joblib",
        "Model and preprocessing must be loaded together."
      ],
      [
        "Predict",
        "outputs/prediction_examples.csv",
        "Compare examples with the displayed prediction, not with a current home appraisal."
      ]
    ]
  },
  "credit-card-fraud": {
    "source": "Public anonymized card transaction dataset downloaded by the project. Never infer original customer attributes from transformed features.",
    "fields": [
      {
        "name": "Time",
        "type": "Numeric",
        "meaning": "Elapsed time recorded by the dataset."
      },
      {
        "name": "V1–V28",
        "type": "Numeric",
        "meaning": "28 anonymized transformed features, not separately named real-world behaviors."
      },
      {
        "name": "Amount",
        "type": "Numeric",
        "meaning": "Transaction amount."
      },
      {
        "name": "Class",
        "type": "Label 0/1",
        "meaning": "0 legitimate, 1 fraud; not an input to the classifier."
      }
    ],
    "example": "Illustrative partial row: Time=120, Amount=25, Class=0. All V1 through V28 are required; arbitrary values are not authentic transactions.",
    "functions": [
      {
        "name": "load_data()",
        "input": "Verified parquet",
        "operation": "Validate feature schema and separate Class.",
        "output": "Predictors and labels."
      },
      {
        "name": "split_data()",
        "input": "Predictors and labels",
        "operation": "Create stratified train, validation and test partitions.",
        "output": "Separate datasets with minority examples."
      },
      {
        "name": "candidate_models()",
        "input": "Training rows",
        "operation": "Construct classifiers and fold-local resampling alternatives.",
        "output": "Candidate pipelines."
      },
      {
        "name": "compare_models()",
        "input": "Training folds",
        "operation": "Compare Average Precision rather than only accuracy.",
        "output": "Model comparison report."
      },
      {
        "name": "choose_threshold()",
        "input": "Validation labels and scores",
        "operation": "Evaluate precision and recall and apply target-recall policy.",
        "output": "Stored cutoff."
      },
      {
        "name": "metrics_at_threshold()",
        "input": "Fixed cutoff and test scores",
        "operation": "Count false positives and false negatives.",
        "output": "Final classification metrics."
      }
    ],
    "checkpoints": [
      [
        "Download",
        "data/creditcard.parquet",
        "Confirm Time, Amount, V1–V28 and Class."
      ],
      [
        "Compare",
        "outputs/model_comparison.csv",
        "Inspect ranking metrics."
      ],
      [
        "Decide",
        "outputs/validation_thresholds.csv",
        "Understand threshold versus recall/precision."
      ],
      [
        "Serve",
        "models/fraud_detector.joblib",
        "Stored model and cutoff are required; a flag is not proof of fraud."
      ]
    ]
  },
  "customer-segmentation": {
    "source": "Retail transactions downloaded by the project; the learning unit changes from individual order lines to a single row per customer.",
    "fields": [
      {
        "name": "CustomerID",
        "type": "Identifier",
        "meaning": "Groups purchases; missing IDs are excluded."
      },
      {
        "name": "InvoiceNo",
        "type": "Identifier",
        "meaning": "Distinct order count; C-prefixed cancellation invoices excluded."
      },
      {
        "name": "InvoiceDate",
        "type": "Timestamp",
        "meaning": "Latest purchase and reference date."
      },
      {
        "name": "Quantity",
        "type": "Numeric count",
        "meaning": "Positive units only."
      },
      {
        "name": "UnitPrice",
        "type": "Numeric, GBP",
        "meaning": "Positive price per unit."
      },
      {
        "name": "recency_days",
        "type": "Derived count",
        "meaning": "Days since latest retained purchase, relative to snapshot."
      },
      {
        "name": "frequency_orders",
        "type": "Derived count",
        "meaning": "Number of distinct invoices."
      },
      {
        "name": "monetary_value",
        "type": "Derived, GBP",
        "meaning": "Sum of retained line revenue."
      },
      {
        "name": "items_bought / average_order_value",
        "type": "Derived statistics",
        "meaning": "Additional profile information; not extra K-Means inputs."
      }
    ],
    "example": "Illustrative retained lines for one customer: invoice A contains £20 and £15; invoice B contains £40. Frequency=2, monetary=£75, average order value=£37.50.",
    "functions": [
      {
        "name": "clean_transactions()",
        "input": "Raw retail rows",
        "operation": "Filter missing customer IDs, cancellations and nonpositive values; multiply quantity by price.",
        "output": "Valid order lines with revenue."
      },
      {
        "name": "build_rfm()",
        "input": "Clean order lines",
        "operation": "Group by customer; use latest purchase; snapshot is final retained date plus one day.",
        "output": "Customer-level RFM and profile fields."
      },
      {
        "name": "transform_rfm()",
        "input": "RFM features",
        "operation": "Apply log transform and standardization.",
        "output": "Comparable numeric coordinates and scaler."
      },
      {
        "name": "compare_kmeans()",
        "input": "Transformed coordinates",
        "operation": "Compare cluster counts using clustering diagnostics.",
        "output": "Candidate k comparison."
      },
      {
        "name": "safe_silhouette()",
        "input": "Coordinates and labels",
        "operation": "Handle cases where a meaningful silhouette cannot be calculated.",
        "output": "Valid diagnostic or no score."
      },
      {
        "name": "build_segment_names()",
        "input": "Measured cluster profiles",
        "operation": "Interpret groups based on their actual behavior.",
        "output": "Readable segment names."
      }
    ],
    "checkpoints": [
      [
        "Aggregate",
        "data/online_retail.parquet",
        "Inspect transaction identifiers before aggregation."
      ],
      [
        "Select k",
        "outputs/kmeans_k_comparison.csv",
        "Compare inertia and silhouette; don't treat either as business ground truth."
      ],
      [
        "Interpret",
        "outputs/segment_profiles.csv",
        "Explain RFM patterns using original-unit values."
      ],
      [
        "Reuse",
        "models/customer_segmenter.joblib",
        "Use the saved transforms and fitted model for new RFM profiles."
      ]
    ]
  },
  "retail-forecasting": {
    "source": "Official UCI Online Retail workbook. The implementation models positive UK order value per calendar day, not net revenue.",
    "fields": [
      {
        "name": "InvoiceNo",
        "type": "Identifier",
        "meaning": "Exclude cancellation invoices."
      },
      {
        "name": "InvoiceDate",
        "type": "Timestamp",
        "meaning": "Normalize to calendar day."
      },
      {
        "name": "Quantity / UnitPrice",
        "type": "Numeric",
        "meaning": "Positive units × positive unit price gives GBP line value."
      },
      {
        "name": "Country",
        "type": "Category",
        "meaning": "Retain United Kingdom rows."
      },
      {
        "name": "lag_1, lag_7, lag_14, lag_28",
        "type": "Derived, GBP",
        "meaning": "Observed earlier daily totals."
      },
      {
        "name": "prior_7_mean / prior_28_mean",
        "type": "Derived, GBP",
        "meaning": "Trailing means excluding the target day."
      },
      {
        "name": "weekday / month",
        "type": "Calendar integers",
        "meaning": "Date information known in advance."
      },
      {
        "name": "target",
        "type": "Daily GBP",
        "meaning": "Positive gross order value on predicted day."
      }
    ],
    "example": "Illustrative day: two UK retained lines £20 and £15 → £35. A day with no retained rows is filled with zero under the project's convention.",
    "functions": [
      {
        "name": "daily_revenue()",
        "input": "Raw workbook transactions",
        "operation": "Convert timestamps and numeric fields; filter; sum valid lines by date; fill calendar gaps.",
        "output": "Sorted consecutive daily series."
      },
      {
        "name": "make_features()",
        "input": "Consecutive daily values",
        "operation": "Use shift before rolling; append weekday/month; drop incomplete lag rows.",
        "output": "Feature table and target."
      },
      {
        "name": "split_dates()",
        "input": "Feature table",
        "operation": "Last 28 days test, preceding 28 validation, remaining earlier days train.",
        "output": "Chronological windows."
      },
      {
        "name": "candidates() / scores()",
        "input": "Features, model settings and predictions",
        "operation": "Compare Ridge, histogram gradient boosting and last-week baseline with error metrics.",
        "output": "Validation MAE and other evaluation values."
      },
      {
        "name": "train_and_evaluate()",
        "input": "Daily series and output destination",
        "operation": "Select by validation; refit learned winner on train+validation; evaluate held-out days.",
        "output": "Saved method, predictions, metrics and next-day forecast."
      }
    ],
    "checkpoints": [
      [
        "Download",
        "data/Online Retail.xlsx",
        "Use the verified downloader."
      ],
      [
        "Train",
        "artifacts/metrics.json",
        "Inspect chronological date windows and selected method."
      ],
      [
        "Evaluate",
        "artifacts/test_predictions.csv",
        "Compare actual, selected and last-week values for each test date."
      ],
      [
        "Forecast",
        "artifacts/next_day.json",
        "Check the prediction date follows the final observation; not a 28-day future forecast."
      ]
    ]
  },
  "movie-recommender": {
    "source": "CC0 synthetic teaching ratings. Do not mistake these fictional interactions for real platform user behavior.",
    "fields": [
      {
        "name": "user_id / movie_id",
        "type": "Identifiers",
        "meaning": "Identify the rater and rated movie."
      },
      {
        "name": "title / genre",
        "type": "Text/categories",
        "meaning": "Movie identity and genre."
      },
      {
        "name": "release_year",
        "type": "Integer",
        "meaning": "Converted to decade for content matching."
      },
      {
        "name": "rating",
        "type": "Numeric",
        "meaning": "Observed rating on the teaching scale."
      },
      {
        "name": "rated_at",
        "type": "Timestamp",
        "meaning": "Select latest user-movie interaction."
      },
      {
        "name": "weighted_score",
        "type": "Derived numeric",
        "meaning": "Popularity score shrunk toward global mean."
      },
      {
        "name": "content_score / collaborative_score",
        "type": "Derived similarity",
        "meaning": "Genre/decade and movie-user vector comparisons."
      },
      {
        "name": "score",
        "type": "Derived numeric",
        "meaning": "Ranking score for the chosen method."
      }
    ],
    "example": "Illustrative record: U1 rated M1, genre Adventure, year 2012, rating 4, on 2025-01-01. A later rating by U1 for M1 replaces the earlier interaction.",
    "functions": [
      {
        "name": "load_data() / latest_interactions()",
        "input": "Rating CSV",
        "operation": "Validate metadata, parse types, retain latest user-movie pairs.",
        "output": "Movies and deduplicated interactions."
      },
      {
        "name": "build_popularity()",
        "input": "Interactions and movies",
        "operation": "Shrink average rating with the 25-rating prior.",
        "output": "Weighted popularity table."
      },
      {
        "name": "build_content()",
        "input": "Movie metadata",
        "operation": "Encode genre and decade and normalize vectors.",
        "output": "Sparse content matrix and neighbor model."
      },
      {
        "name": "build_collaborative()",
        "input": "User-movie ratings",
        "operation": "Map IDs to sparse movie-by-user rows.",
        "output": "Rating matrix and neighbor model."
      },
      {
        "name": "recommend() / recommend_or_fallback()",
        "input": "Seed movie and requested method",
        "operation": "Combine or select similarity; rank with stable ties; fall back if unknown.",
        "output": "Ordered recommendations."
      },
      {
        "name": "evaluate_leave_one_out()",
        "input": "Ratings and movies",
        "operation": "Hide latest interaction before fitting relevant signals; measure hits among recommendations.",
        "output": "Held-out Hit Rate@10."
      }
    ],
    "checkpoints": [
      [
        "Input",
        "data/movie-ratings.csv",
        "Inspect rating and timestamp schema."
      ],
      [
        "Evaluate",
        "outputs/holdout_hit_rate.json",
        "Compare methods on the stated holdout protocol."
      ],
      [
        "Rank",
        "Original recommendation application",
        "Compare returned content and collaborative components for one title."
      ],
      [
        "Limit",
        "Project evidence",
        "Synthetic ratings do not establish production recommender performance."
      ]
    ]
  },
  "disaster-tweets": {
    "source": "Kaggle disaster tweet competition train.csv; accept its rules. The original classifier uses classical text features, not a Transformer.",
    "fields": [
      {
        "name": "text",
        "type": "String",
        "meaning": "Raw message; the model's input."
      },
      {
        "name": "target",
        "type": "Label 0/1",
        "meaning": "Disaster-related language annotation, not a verified event."
      },
      {
        "name": "id / keyword / location",
        "type": "Optional competition columns",
        "meaning": "Not predictors in this implementation."
      },
      {
        "name": "normalized text",
        "type": "Derived string",
        "meaning": "Links/handles stripped, lowercase, whitespace collapsed, hashtag words retained."
      },
      {
        "name": "TF-IDF columns",
        "type": "Derived sparse features",
        "meaning": "Training-learned word unigrams and bigrams."
      },
      {
        "name": "probability / threshold",
        "type": "Derived numbers",
        "meaning": "Estimated class-1 score and validation-selected cutoff."
      }
    ],
    "example": "Original fictional sentence: 'NOT flooding @user #weather' becomes 'not flooding weather'. No real emergency or actual dataset label is asserted.",
    "functions": [
      {
        "name": "clean_text()",
        "input": "Raw string",
        "operation": "Remove URL/mentions, replace hashtag marker, lowercase and collapse whitespace.",
        "output": "Normalized text."
      },
      {
        "name": "validate_data()",
        "input": "CSV",
        "operation": "Check labels, drop conflicting and duplicate normalized rows.",
        "output": "Unique usable texts."
      },
      {
        "name": "split_rows()",
        "input": "Clean labelled rows",
        "operation": "Stratify and assert no overlapping texts.",
        "output": "Train, validation and test sets."
      },
      {
        "name": "candidates()",
        "input": "Training text",
        "operation": "Fit TF-IDF within logistic-regression and Naive Bayes pipelines.",
        "output": "Candidate fitted classifiers."
      },
      {
        "name": "train_and_evaluate()",
        "input": "Split rows",
        "operation": "Select model/threshold on validation F1, refit on train+validation and evaluate test.",
        "output": "Saved pipeline, cutoff and metrics."
      },
      {
        "name": "classify()",
        "input": "New message and bundle",
        "operation": "Clean, transform with saved vocabulary, score and compare cutoff.",
        "output": "Class prediction and estimated probability."
      }
    ],
    "checkpoints": [
      [
        "Input",
        "data/train.csv",
        "Inspect text and target; do not use fictional fixture as Kaggle data."
      ],
      [
        "Train",
        "artifacts/metrics.json",
        "Read dataset label, selected method and final test values."
      ],
      [
        "Review",
        "artifacts/test_predictions.csv",
        "Inspect mistakes locally; don't publish restricted messages."
      ],
      [
        "Serve",
        "artifacts/model.joblib",
        "Load only trusted generated artifacts."
      ]
    ]
  },
  "digit-recognizer": {
    "source": "scikit-learn load_digits contains 1,797 original grayscale digit images of shape 8×8; no external download or account needed.",
    "fields": [
      {
        "name": "images",
        "type": "Array (1797,8,8)",
        "meaning": "Pixel intensities 0–16 before normalization."
      },
      {
        "name": "target",
        "type": "Integer array",
        "meaning": "Digit labels 0–9."
      },
      {
        "name": "train_x / val_x / test_x",
        "type": "Image arrays",
        "meaning": "Separate datasets with normalized float32 pixels."
      },
      {
        "name": "Tensor",
        "type": "Shape (N,1,8,8)",
        "meaning": "Batch, channel, height, width."
      },
      {
        "name": "logits",
        "type": "Shape (N,10)",
        "meaning": "Unnormalized scores from final layer."
      },
      {
        "name": "probabilities",
        "type": "10 numbers per image",
        "meaning": "Softmax of logits at inference."
      }
    ],
    "example": "Illustrative pixel row [0,4,8,16] becomes [0,0.25,0.5,1] after division by 16.",
    "functions": [
      {
        "name": "load_splits()",
        "input": "Built-in images and labels",
        "operation": "Normalize and perform two stratified splits.",
        "output": "1,149 train, 288 validation, 360 test images."
      },
      {
        "name": "to_tensor()",
        "input": "Array of normalized images",
        "operation": "Validate shape and range; cast float32 and insert channel.",
        "output": "Tensor (N,1,8,8)."
      },
      {
        "name": "DigitCNN.forward()",
        "input": "Image tensor",
        "operation": "Apply two convolution/ReLU/pool blocks and dense layers.",
        "output": "Ten logits per image."
      },
      {
        "name": "fit()",
        "input": "Training and validation splits",
        "operation": "Shuffle batches, compute cross-entropy, backpropagate and update Adam.",
        "output": "Learned weights and history; current train_loss stores the final mini-batch loss."
      },
      {
        "name": "load_model()",
        "input": "Saved state_dict",
        "operation": "Create matching architecture, restore weights and use evaluation mode.",
        "output": "Inference-ready CNN."
      },
      {
        "name": "prepare_uploaded_image() / predict()",
        "input": "Permitted single-digit image",
        "operation": "Validate, convert to bright-ink grayscale 8×8 and normalize; compute softmax.",
        "output": "Predicted digit and ten probabilities."
      }
    ],
    "checkpoints": [
      [
        "Train",
        "artifacts/digits-cnn.pt",
        "Confirm actual saved weights exist."
      ],
      [
        "Evaluate",
        "artifacts/metrics.json",
        "Read measured test accuracy and 10×10 matrix; don't mistake last-batch loss for epoch mean."
      ],
      [
        "Upload",
        "Original app preview",
        "Compare original and transformed 8×8 image."
      ],
      [
        "Interpret",
        "Probability display",
        "Phone photos can differ from training images; a high probability is not certainty."
      ]
    ]
  },
  "ai-content-creator": {
    "source": "User-provided campaign facts and draft text, not a training dataset. The exact Pydantic contracts are defined in src/studio.py.",
    "fields": [
      {
        "name": "brand / audience / brief",
        "type": "Strings",
        "meaning": "Campaign identity, intended audience and approved facts."
      },
      {
        "name": "kind / operation / tone",
        "type": "Enumerations",
        "meaning": "Content format, create/rewrite/summarize, and writing tone."
      },
      {
        "name": "call_to_action",
        "type": "String",
        "meaning": "Requested action."
      },
      {
        "name": "draft / must_include",
        "type": "Optional strings",
        "meaning": "Existing text and required phrase."
      },
      {
        "name": "max_words",
        "type": "Integer 30–250",
        "meaning": "Requested body limit."
      },
      {
        "name": "headline / body / call_to_action",
        "type": "Output strings",
        "meaning": "Generated or template content."
      },
      {
        "name": "target_audience / tone / caveat",
        "type": "Output fields",
        "meaning": "Audience, style and limitations."
      },
      {
        "name": "source_mode",
        "type": "Output enumeration",
        "meaning": "Template demo, OpenAI API or Local Ollama."
      }
    ],
    "example": "Fictional campaign brief: Sunrise Books holds a free reading club Saturday at 10 AM. Do not add an unprovided discount or venue. The app requires the remaining validated form fields.",
    "functions": [
      {
        "name": "ContentRequest",
        "input": "Form values",
        "operation": "Validate required fields, types, allowed options and lengths.",
        "output": "Structured request."
      },
      {
        "name": "build_messages()",
        "input": "Validated request and source mode",
        "operation": "Construct instructions and quote user data in a JSON configuration.",
        "output": "Message list."
      },
      {
        "name": "template_preview()",
        "input": "Validated request",
        "operation": "Create rule-based text without a model call.",
        "output": "Explicitly labelled offline result."
      },
      {
        "name": "generate_with_openai()",
        "input": "Request and configured client",
        "operation": "Request JSON, validate the exact seven output fields, then reject mismatched source mode, tone or excessive body word count. Audience matching and required phrases are separate review checks.",
        "output": "ContentResult or clear error."
      },
      {
        "name": "review_content()",
        "input": "Request and result",
        "operation": "Check body word count, requested tone, exact audience, required phrase in headline/body and presence of a call to action. These checks do not verify claims or guarantee that the wording is persuasive.",
        "output": "Checklist findings, not fact-checking."
      },
      {
        "name": "export_record()",
        "input": "Request and result",
        "operation": "Serialize reviewable draft data.",
        "output": "Downloadable record; human review still required."
      }
    ],
    "checkpoints": [
      [
        "Offline",
        "python demo.py",
        "Confirm template origin before using real model options."
      ],
      [
        "Validate",
        "python -m pytest -q",
        "Offline schema and mocked provider tests do not need paid calls."
      ],
      [
        "Inspect",
        "Application output and JSON export",
        "Confirm exact fields and source_mode."
      ],
      [
        "Review",
        "Human factual check",
        "Do not publish automatically; verify facts and rights."
      ]
    ]
  },
  "pdf-rag": {
    "source": "Text-based PDF pages from the original sample generator or permitted local uploads. This dictionary describes the lexical project; the semantic handbook uses its own index.",
    "fields": [
      {
        "name": "filename",
        "type": "String",
        "meaning": "Original safe filename."
      },
      {
        "name": "page",
        "type": "Integer, 1-based",
        "meaning": "Original PDF page assigned during extraction."
      },
      {
        "name": "id / chunk_number",
        "type": "Identifiers",
        "meaning": "Unique passage ID and sequence within page."
      },
      {
        "name": "text",
        "type": "String",
        "meaning": "Extracted passage."
      },
      {
        "name": "score",
        "type": "Numeric",
        "meaning": "Retrieval similarity, not proof of answer."
      },
      {
        "name": "question",
        "type": "String",
        "meaning": "User query."
      },
      {
        "name": "citations / hits / mode",
        "type": "Answer metadata",
        "meaning": "Supporting IDs, retrieved passages and answer source mode."
      }
    ],
    "example": "Illustrative chunk from page 3: 'Notify the university within 48 hours.' The original fictional sample PDF should be inspected to confirm wording and context.",
    "functions": [
      {
        "name": "read_pdf()",
        "input": "PDF bytes and filename",
        "operation": "Check file signature/limits, extract text page by page and preserve provenance.",
        "output": "Document digest and page-aware chunks."
      },
      {
        "name": "split_page()",
        "input": "Text of one page",
        "operation": "Normalize whitespace and create overlapping word windows.",
        "output": "Passages within one page."
      },
      {
        "name": "RagIndex",
        "input": "Passages and metadata",
        "operation": "Fit lexical TF-IDF and retrieve by cosine similarity. Saving stores JSON passages, vocabulary and IDF weights plus sparse NPZ vectors; loading refits from saved passages to verify vocabulary, weights and vector consistency before using stored vectors.",
        "output": "Ranked hits and persisted index."
      },
      {
        "name": "has_enough_evidence()",
        "input": "Hits and question",
        "operation": "Require a top-hit cosine score of at least 0.025 plus at least 40% coverage of non-stopword query terms (at least two matched terms if the query has four or more, otherwise at least one). This is a lexical heuristic, not a proof of entailment.",
        "output": "Decision to answer or abstain."
      },
      {
        "name": "extractive_answer() / generate_answer()",
        "input": "Retrieved passages",
        "operation": "Return the closest passage offline or request a cloud summary of retrieved excerpts. Numeric citation markers must be in range; missing or out-of-range markers trigger extractive fallback. Valid markers alone do not verify every generated claim.",
        "output": "Answer or abstention."
      },
      {
        "name": "cited_sources()",
        "input": "Answer with hit metadata",
        "operation": "Resolve citations to source records.",
        "output": "Inspectable page references."
      }
    ],
    "checkpoints": [
      [
        "Create",
        "python scripts/make_sample_pdf.py",
        "Generate the original known-answer document."
      ],
      [
        "Index",
        "python scripts/index_and_ask.py",
        "Check page 3 cancellation citation."
      ],
      [
        "Verify",
        "python -m pytest -q",
        "Check retrieval, persistence and mocked provider behavior."
      ],
      [
        "Question",
        "Application evidence panel",
        "Compare quoted text to the source page; test an unsupported question."
      ]
    ]
  },
  "ai-research-assistant": {
    "source": "Original classroom notes or bounded English Wikipedia extracts. These are source records, not an independent scientific evidence database.",
    "fields": [
      {
        "name": "question / mode",
        "type": "String and mode",
        "meaning": "Research query and offline/live origin."
      },
      {
        "name": "source_id / title / url",
        "type": "Source metadata",
        "meaning": "Reference used to trace the source."
      },
      {
        "name": "text / origin",
        "type": "Source content and provenance",
        "meaning": "Retrieved excerpt or original teaching note."
      },
      {
        "name": "exact_quote",
        "type": "String",
        "meaning": "Selected verbatim sentence."
      },
      {
        "name": "matching_words / score",
        "type": "Terms and integer",
        "meaning": "Lexical relevance heuristic."
      },
      {
        "name": "plan / sources / notes / verified_notes",
        "type": "State lists",
        "meaning": "Intermediate research records."
      },
      {
        "name": "report / audit",
        "type": "Text and trace",
        "meaning": "Final report and recorded workflow events."
      }
    ],
    "example": "Illustrative note: source_id DEMO-1, exact_quote 'Trees can shade sidewalks and walls, reducing the sunlight that heats those surfaces.' The source is an original classroom note, not a scientific publication.",
    "functions": [
      {
        "name": "validate_question() / keywords()",
        "input": "Question string",
        "operation": "Normalize and validate bounded question; extract meaningful terms.",
        "output": "Searchable question and lexical terms."
      },
      {
        "name": "search_sources()",
        "input": "Question and source mode",
        "operation": "Discover bounded source candidates.",
        "output": "Candidate records, not verified claims."
      },
      {
        "name": "read_source()",
        "input": "Candidate",
        "operation": "Read original classroom content or a bounded API extract.",
        "output": "Source record."
      },
      {
        "name": "take_notes()",
        "input": "Question and sources",
        "operation": "Split each source into sentences, require at least 40 characters and a keyword match, choose the highest-overlap sentence per source (longer sentence breaks a tie), then rank the notes by score and source ID.",
        "output": "Notes with source IDs and lexical scores."
      },
      {
        "name": "verify_notes()",
        "input": "Notes and sources",
        "operation": "Check that the source ID exists, the exact nonempty quote occurs in that source, the score equals the number of matching words and every listed matching word occurs in the quote. This verifies provenance, not factual truth.",
        "output": "Verified notes."
      },
      {
        "name": "write_report() / run_research()",
        "input": "State and question",
        "operation": "Construct cited brief and orchestrate explicit stages.",
        "output": "Final report and trace."
      }
    ],
    "checkpoints": [
      [
        "Demo",
        "python demo.py",
        "Observe original classroom sources and state trace."
      ],
      [
        "Test",
        "python -m pytest -q",
        "Review provenance and network-error tests."
      ],
      [
        "Inspect",
        "Original evidence tab",
        "Trace a report sentence to the actual source."
      ],
      [
        "Export",
        "Markdown or JSON evidence",
        "Retain origin information; authentic quotation does not guarantee truth."
      ]
    ]
  },
  "model-to-production": {
    "source": "Checksum-verified IBM Telco churn data. The training/inference feature contract uses eight inputs; API validation is defined in api/schemas.py.",
    "fields": [
      {
        "name": "tenure",
        "type": "Integer, months",
        "meaning": "API accepts 0–120."
      },
      {
        "name": "MonthlyCharges",
        "type": "Numeric",
        "meaning": "API range 0–500."
      },
      {
        "name": "TotalCharges",
        "type": "Numeric or null",
        "meaning": "Required key; null uses fitted training median; range 0–50000 otherwise."
      },
      {
        "name": "Contract",
        "type": "Category",
        "meaning": "Month-to-month, One year, Two year."
      },
      {
        "name": "PaymentMethod",
        "type": "Category",
        "meaning": "Electronic check, Mailed check, Bank transfer (automatic), Credit card (automatic)."
      },
      {
        "name": "InternetService",
        "type": "Category",
        "meaning": "DSL, Fiber optic or No."
      },
      {
        "name": "OnlineSecurity / TechSupport",
        "type": "Categories",
        "meaning": "Yes, No, No internet service; cross-field consistency enforced."
      },
      {
        "name": "Churn",
        "type": "Training label",
        "meaning": "Historical outcome, excluded from API inputs."
      },
      {
        "name": "predicted_class / churn_probability",
        "type": "Response fields",
        "meaning": "Estimated stay/churn class and probability."
      },
      {
        "name": "model_version / inference_latency_ms",
        "type": "Response metadata",
        "meaning": "Active artifact version and measured inference-only latency."
      }
    ],
    "example": "Actual repository example file examples/customer.json: tenure=12, MonthlyCharges=70.0, TotalCharges=840.0, Contract=Month-to-month, PaymentMethod=Electronic check, InternetService=Fiber optic, OnlineSecurity=No, TechSupport=No.",
    "functions": [
      {
        "name": "read_dataset() / split_data()",
        "input": "Verified Telco CSV",
        "operation": "Validate data and create stratified train/holdout partitions.",
        "output": "Training and test rows."
      },
      {
        "name": "make_pipeline() / train()",
        "input": "Training rows and version",
        "operation": "Fit preprocessing and logistic regression; persist immutable artifact and metadata.",
        "output": "Versioned model."
      },
      {
        "name": "Customer schema",
        "input": "POST request JSON",
        "operation": "Validate exact names, types, values and service consistency.",
        "output": "Accepted input or HTTP 422."
      },
      {
        "name": "Model loader",
        "input": "Configured model version",
        "operation": "Validate artifact and compatible environment at startup.",
        "output": "Loaded pipeline and metadata."
      },
      {
        "name": "predict()",
        "input": "Customer and LoadedModel",
        "operation": "Build one ordered DataFrame row; get positive class probability; compare threshold and measure inference latency.",
        "output": "Prediction response."
      },
      {
        "name": "Drift and switching tools",
        "input": "Batch and version config",
        "operation": "Compare batches of at least 50 rows against the training reference: numeric mean shift >=0.5 training standard deviations or missing-rate change >=0.10 flags drift; categorical total variation >=0.15 warns. A constant reference uses equality rather than division by zero. Validate version switches and restart the service to activate.",
        "output": "Drift report and reproducible rollback."
      }
    ],
    "checkpoints": [
      [
        "Train",
        "python -m src.train --version v1",
        "Check immutable model version and evaluation output."
      ],
      [
        "Serve",
        "GET /health and GET /model-info",
        "Check active version and readiness."
      ],
      [
        "Predict",
        "POST /predict with examples/customer.json",
        "Read class, probability, version and latency."
      ],
      [
        "Validate",
        "Invalid JSON test and version verification",
        "Confirm 422 and restored v1 predictions after rollback."
      ]
    ]
  }
} as const;
