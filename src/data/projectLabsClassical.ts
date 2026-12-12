export const classicalProjectLabs = {
  "titanic-survival": {
    "goal": "Learn binary classification by tracing one passenger from raw CSV to a saved prediction pipeline. A probability is a model estimate, not a statement about a real person's fate.",
    "flow": [
      "Passenger CSV",
      "Separate labels and features",
      "Training-only preprocessing",
      "Compare classifiers",
      "Tune on training folds",
      "Final test",
      "Saved pipeline → app"
    ],
    "terms": [
      [
        "Feature",
        "An input used to predict an outcome, such as Age."
      ],
      [
        "Label",
        "The known answer: Survived is 0 or 1."
      ],
      [
        "Stratification",
        "Keep class proportions approximately consistent across splits."
      ],
      [
        "Pipeline",
        "A sequence of fitted transformations and an estimator saved together."
      ]
    ],
    "steps": [
      {
        "title": "Read the seven inputs",
        "concept": "Pclass is ticket class, Sex and Embarked are categories, Age is years, SibSp counts siblings/spouses, Parch counts parents/children, Fare is ticket fare. The target Survived is never an input. Name and Ticket are not used by this particular model.",
        "example": "Illustrative passenger: Pclass=3, Sex=male, Age missing, SibSp=0, Parch=0, Fare=8, Embarked=S. The output is one survival-class estimate.",
        "action": "In src/train_model.py follow FEATURES and load_and_split(). Open the original CSV in a spreadsheet or pandas; inspect the column names, missingness and label counts.",
        "checkpoint": "You can distinguish all seven inputs from the target and identify the missing value."
      },
      {
        "title": "Separate training from the final exam",
        "concept": "A model learns from training rows; validation folds help compare settings; held-out test rows estimate performance after decisions are fixed. Stratifying preserves the survival proportion rather than sorting all survivors into one split.",
        "example": "891 × 0.2 = 178.2; the split uses 179 test rows and 712 training rows. Five-fold CV within the training rows repeatedly trains on roughly four fifths and validates on the remaining fifth.",
        "action": "Read load_and_split(), compare_models() and tune_winner(); trace X_train/y_train versus X_test/y_test. Do not choose a model from the final confusion matrix.",
        "checkpoint": "No test rows enter the preprocessing fit or parameter search."
      },
      {
        "title": "Turn messy fields into numeric vectors",
        "concept": "Median imputation replaces missing numeric values with a statistic fitted on training rows. Most-frequent imputation handles missing categories. One-hot encoding creates one indicator per learned category. StandardScaler centers and rescales numeric features.",
        "example": "Toy training ages 20, 30, 40 give median 30. A missing test age becomes 30; with training mean 30 and population standard deviation 8.165, age 40 scales to 1.225. For classes [1,2,3], class 3 becomes [0,0,1].",
        "action": "Inspect make_preprocessor(): Pipeline fits imputer before scaler, ColumnTransformer routes numeric and categorical columns, and handle_unknown='ignore' permits previously unseen categories.",
        "checkpoint": "You can explain why the scaler must not learn a new mean from a single passenger."
      },
      {
        "title": "Understand the five candidate classifiers",
        "concept": "Logistic regression maps a weighted sum through sigmoid. KNN predicts from nearby labelled rows. SVM seeks a large-margin separator (the RBF kernel supports curved boundaries). A tree splits rows to reduce impurity. A forest aggregates many trees.",
        "example": "Sigmoid of logit 1 is 1/(1+exp(-1)) ≈ 0.731. For a tree node with 6 survivors and 4 non-survivors, Gini=1−0.6²−0.4²=0.48. Splitting into two pure groups would reduce weighted impurity to zero.",
        "action": "Locate make_candidates() and compare_models(). For each estimator identify its main parameter (C, neighbors, depth or tree count) and why CV uses F1.",
        "checkpoint": "Explain why the highest training accuracy alone cannot select a model."
      },
      {
        "title": "Interpret performance with arithmetic",
        "concept": "The confusion matrix uses actual classes as rows and predicted classes as columns. Precision measures correct positive flags; recall measures recovered positives; F1 balances the two.",
        "example": "Toy TN=60, FP=10, FN=15, TP=15: accuracy=(60+15)/100=75%; precision=15/25=60%; recall=15/30=50%; F1=2×.6×.5/(.6+.5)=54.55%. These are teaching values, not project results.",
        "action": "Open the generated model_comparison.csv, tuning_results.csv and holdout confusion matrix. Recompute metrics using the actual counts printed by evaluate_final().",
        "checkpoint": "The handwritten arithmetic matches the reported values within rounding."
      },
      {
        "title": "From training to a browser prediction",
        "concept": "Persistence saves the fitted pipeline, not a new training algorithm. Inference is applying an already fitted model to a new row. Joblib files are executable serialization; load only your own trusted artifacts.",
        "example": "If an example returns probability 0.73 for class 1, that is an uncalibrated model score from historical training patterns. It does not establish that 73 out of 100 similar people would survive; that frequency interpretation requires a separate calibration check. It does not prove causation or guarantee a correct classification.",
        "action": "Read save_and_reload() then app.py; follow one form submission to the saved model. Repeat the same input after restarting the app and inspect the prediction.",
        "checkpoint": "You can identify the saved artifact and explain why the application must not fit again."
      }
    ],
    "files": [
      [
        "src/train_model.py",
        "load_and_split → make_preprocessor → compare_models → tune_winner → evaluate_final → save_and_reload."
      ],
      [
        "app.py",
        "Builds an input row and calls the saved pipeline."
      ],
      [
        "tests/test_project.py",
        "Checks the pipeline and prediction behavior; read each assertion as an expected condition."
      ]
    ],
    "checks": [
      [
        "Why not impute before splitting?",
        "The test statistic would influence the training representation."
      ],
      [
        "What does a 0.73 probability mean?",
        "A model estimate for the positive class, not certainty or causal evidence."
      ],
      [
        "How do you diagnose a different result?",
        "Verify dataset, seed, library versions and compare generated reports before retuning."
      ]
    ],
    "run": [
      "Download Kaggle train.csv into data/ after accepting the competition rules.",
      "python src/train_model.py",
      "python -m unittest discover -s tests -v",
      "python -m streamlit run app.py"
    ]
  },
  "house-price": {
    "goal": "Understand continuous-value regression from historical Ames Housing features to a dollar estimate; this is not a current market appraisal.",
    "flow": [
      "Ames data",
      "Engineer property features",
      "Split",
      "Fit preprocessing",
      "Compare regressors",
      "Tune",
      "Evaluate dollars",
      "App"
    ],
    "terms": [
      [
        "Regression",
        "Predict a number rather than a class."
      ],
      [
        "Residual",
        "Actual value minus predicted value."
      ],
      [
        "Regularization",
        "Penalizing model complexity or large coefficients."
      ],
      [
        "Holdout",
        "Rows reserved for final evaluation."
      ]
    ],
    "steps": [
      {
        "title": "Inspect the prediction contract",
        "concept": "The target is historical sale_price. Raw size, garage, basement, bathroom, year and quality fields describe the property. The training and application transformations must agree.",
        "example": "Built 1990, remodeled 2010, sold 2015 gives age 25 and years since remodel 5; two full baths and one half bath give 2.5 bathrooms. The dates are illustrative; use supported dates in the actual app.",
        "action": "Compare build_model_frame() in src/train_model.py with build_model_row() in app.py. Check that the same engineered columns reach the pipeline.",
        "checkpoint": "You can calculate all three derived features and explain why target price cannot enter X."
      },
      {
        "title": "Fit a simple line before complex models",
        "concept": "A linear coefficient expresses the change in predicted value per unit of the model input when other model inputs are held fixed. In this project's scaled linear pipelines, a one-unit change in a standardized numeric input represents one training standard deviation, not one raw square foot. Divide its coefficient by the fitted scale to express a slope per raw unit, holding other model inputs fixed. Ordinary least squares minimizes the sum of squared residuals.",
        "example": "Illustrative y=50,000+100×area predicts $200,000 for 1,500 sq ft; for an actual price $210,000 the residual is $10,000.",
        "action": "Read candidate_models(). Compare the linear regression baseline with more flexible models using the same evaluation data.",
        "checkpoint": "You can distinguish an estimated association from a guarantee about adding square footage."
      },
      {
        "title": "Handle missing values and categories",
        "concept": "Numeric imputation, category encoding and optional numeric scaling are fitted inside each candidate pipeline. Scaling matters for regularized linear models; tree splits generally do not require it.",
        "example": "A quality category of Good can be encoded as [0,1,0] if three categories were learned. If area mean=1500 and standard deviation=500, area 2000 has standardized value 1.",
        "action": "Trace make_preprocessor(scale_numeric) and make_pipeline(). Identify which columns are numeric and which are categorical.",
        "checkpoint": "The app supplies raw/derived fields, not manually scaled values."
      },
      {
        "title": "Compare regularization and ensembles",
        "concept": "Ridge adds a squared-weight penalty; Lasso adds an absolute-weight penalty and may set some coefficients to zero. Random Forest averages tree predictions; XGBoost adds trees to improve the ensemble's objective.",
        "example": "For weights [3,4], L1=7 and L2 squared sum=25. With coefficient 2 on the penalty, these add 14 or 50 respectively under the stated toy objectives; library scaling conventions differ.",
        "action": "Read candidate_models(), compare_models() and tuning_grid(). Review how cross-validation selects candidates and settings rather than the final holdout.",
        "checkpoint": "You can explain why regularization and extra trees can change bias and variance."
      },
      {
        "title": "Calculate error in the original units",
        "concept": "MAE averages absolute error; RMSE emphasizes large mistakes; R² compares squared error with a constant-mean reference on the evaluation rows.",
        "example": "Toy actual [100,200,300] and predicted [110,180,310] in thousands: errors [−10,20,−10]; MAE=40/3=13.33, MSE=600/3=200, RMSE=14.14; R²=1−600/20,000=0.97.",
        "action": "Inspect actual-versus-predicted evidence and final metrics. A residual plot against predictions can expose a curve or increasing spread.",
        "checkpoint": "Recompute at least one metric by hand; do not interpret R² as percent accuracy."
      },
      {
        "title": "Serve the same transformation",
        "concept": "The application builds the engineered row, then applies the fitted pipeline. Metadata provides valid categorical options and defaults; these are not the prediction itself.",
        "example": "If a user sets one property area larger, the output may rise or fall depending on the fitted model and interactions. Change only one field to isolate its effect locally.",
        "action": "Run the app, submit a valid property, then submit a different area. Inspect validation for impossible year ordering.",
        "checkpoint": "Explain the difference between the app's input validation and model prediction."
      }
    ],
    "files": [
      [
        "download_data.py",
        "Fetches the actual dataset into the documented parquet location."
      ],
      [
        "src/train_model.py",
        "Normalizes columns, creates features, builds candidates, compares and saves."
      ],
      [
        "app.py",
        "Constructs the model row and shows the historical price estimate."
      ]
    ],
    "checks": [
      [
        "Why use the same features during training and inference?",
        "The model was fitted on that input contract."
      ],
      [
        "Why do RMSE and MAE differ?",
        "Squaring makes large errors influence RMSE more."
      ],
      [
        "What if the prediction is negative or implausible?",
        "Inspect input range, training distribution and model limitations before trusting the estimate."
      ]
    ],
    "run": [
      "python download_data.py",
      "python src/train_model.py",
      "python -m pytest -q",
      "python -m streamlit run app.py"
    ]
  },
  "credit-card-fraud": {
    "goal": "Learn to detect rare positive cases and choose a decision rule without treating accuracy as the only measure.",
    "flow": [
      "Transactions",
      "Stratified split",
      "Fold-local resampling",
      "Compare by Average Precision",
      "Validation threshold",
      "Sealed test",
      "Review app"
    ],
    "terms": [
      [
        "Class imbalance",
        "One label is much rarer than the other."
      ],
      [
        "SMOTE",
        "Create synthetic minority training points by interpolation."
      ],
      [
        "Threshold",
        "Convert a score into a positive/negative decision."
      ],
      [
        "Average Precision",
        "A weighted summary of precision as recall increases."
      ]
    ],
    "steps": [
      {
        "title": "Read the anonymized transaction schema",
        "concept": "Time and Amount are interpretable original quantities; V1–V28 are anonymized transformed features, not named behaviors. Class is the label. Do not invent meanings for V variables.",
        "example": "With 492 positive cases out of 284,807, prevalence is 492/284807≈0.173%; predicting all legitimate gives 99.827% accuracy but detects zero fraud.",
        "action": "Read FEATURES, TARGET and load_data() in src/train_model.py; examine class counts.",
        "checkpoint": "You can explain why a high accuracy number can be useless."
      },
      {
        "title": "Keep test data separate",
        "concept": "The project separates training, validation and final test; model comparison uses training folds. Stratification reduces accidental loss of rare cases in each split.",
        "example": "A hypothetical 1,000-row dataset with 10 frauds split 70/15/15 might contain roughly 7/1–2/1–2 fraud cases. Actual integer counts depend on the split.",
        "action": "Trace split_data() and check actual label counts in each output split.",
        "checkpoint": "Validation labels select the threshold; test labels never do."
      },
      {
        "title": "Understand class weighting and SMOTE",
        "concept": "Class weighting gives minority-labelled training rows more influence on the fitting objective; it does not directly set the prediction threshold. SMOTE instead generates artificial minority observations between existing minority neighbors. Here the SMOTE pipeline scales numeric inputs before finding neighbors and fits resampling only inside training folds.",
        "example": "For minority feature vectors A=(2,4) and B=(6,8), interpolation with fraction 0.25 gives (3,5). That point is synthetic, not a newly observed transaction.",
        "action": "Read candidate_models(); identify the imbalanced-learn pipeline that applies SMOTE after splitting, never to validation/test rows.",
        "checkpoint": "Explain why oversampling before a split leaks near-duplicate information."
      },
      {
        "title": "Understand precision, recall and ranking",
        "concept": "Precision measures how many flagged cases are really fraud; recall measures how many frauds are flagged. A precision-recall curve changes the threshold; Average Precision summarizes ranking across recall increments.",
        "example": "Toy TP=80 FP=40 FN=20 TN=860 gives precision 80/120=66.67%, recall 80/100=80%, F1≈72.73%. Lowering the threshold can increase flags and may increase both TP and FP.",
        "action": "Open validation_thresholds.csv; read choose_threshold() and locate TARGET_RECALL=0.80. A target constraint is evaluated on validation, not guaranteed in production.",
        "checkpoint": "Compare at least two thresholds and explain the review workload trade-off."
      },
      {
        "title": "Interpret the sealed test",
        "concept": "A threshold is a decision policy; it is not the model's learned weights. This implementation keeps the exact model fitted on the training partition for validation-threshold selection, final test evaluation and saved inference. Refitting on training plus validation could change the score distribution and invalidate the selected threshold. Score the untouched test once and report limitations.",
        "example": "If missed fraud costs 100 units and unnecessary review costs 2, the toy policy above costs 20×100+40×2=2,080 units. These are hypothetical costs, not bank estimates.",
        "action": "Follow metrics_at_threshold() and save_figures(); compare confusion matrix and precision-recall curve against your arithmetic.",
        "checkpoint": "Do not retune after seeing test errors; propose a new validation experiment instead."
      },
      {
        "title": "Review a score safely",
        "concept": "The application is a teaching fraud-review tool. A high score is a reason to review, not proof of criminal activity, and model scores may be poorly calibrated.",
        "example": "A score 0.62 is flagged by threshold 0.60 but not by 0.70. Its value need not equal a reliable 62% probability of real fraud.",
        "action": "Run the app with the supplied demonstration records and inspect their output against the saved threshold.",
        "checkpoint": "Describe why human investigation and production monitoring would still be necessary."
      }
    ],
    "files": [
      [
        "download_data.py",
        "Obtains the public anonymized dataset."
      ],
      [
        "src/train_model.py",
        "Splits, compares models, selects threshold, evaluates and saves artifacts."
      ],
      [
        "app.py",
        "Uses the fitted model and stored threshold to present review flags."
      ]
    ],
    "checks": [
      [
        "Why not report only ROC-AUC?",
        "PR analysis focuses on positive-case retrieval and precision, particularly useful for rare labels."
      ],
      [
        "Where can SMOTE be fitted?",
        "Inside training folds only."
      ],
      [
        "Why might a high score still be legitimate?",
        "The classifier makes probabilistic estimates and false positives occur."
      ]
    ],
    "run": [
      "python download_data.py",
      "python src/train_model.py",
      "python -m pytest -q",
      "python -m streamlit run app.py"
    ]
  },
  "customer-segmentation": {
    "goal": "Turn transactions into customer behavior profiles and discover groups without predefined class labels.",
    "flow": [
      "Retail transactions",
      "Filter invalid orders",
      "Aggregate RFM",
      "Log and scale",
      "Compare clusters",
      "PCA display",
      "Name segments",
      "Saved model"
    ],
    "terms": [
      [
        "RFM",
        "Recency, frequency, monetary value."
      ],
      [
        "Centroid",
        "Mean position of points assigned to a K-Means cluster."
      ],
      [
        "Silhouette",
        "Compares within-cluster distance with distance to a neighboring cluster."
      ],
      [
        "PCA",
        "A linear projection onto directions of high variance."
      ]
    ],
    "steps": [
      {
        "title": "Build a clean customer record",
        "concept": "InvoiceNo identifies an order; Quantity×UnitPrice gives line value. Remove rows missing CustomerID, invoices beginning with C (case-insensitive), and nonpositive quantities or prices; aggregate retained purchases by CustomerID, not by individual item. Recency uses a fixed snapshot at midnight one calendar day after the latest retained purchase, not today's date.",
        "example": "Illustrative customer has two invoice IDs with three lines worth £20, £15 and £40. Frequency=2 distinct orders, monetary=£75. If most recent purchase was 5 days before reference date, recency=5.",
        "action": "Read clean_transactions() and build_rfm() in src/build_segments.py. Inspect one real customer and manually aggregate their retained rows.",
        "checkpoint": "One row per customer; two lines in one invoice count as one order."
      },
      {
        "title": "Make distances comparable",
        "concept": "Spending can be much larger numerically than frequency; log1p reduces skew and StandardScaler puts dimensions on comparable scales. Fit both according to the project workflow and reuse at inference.",
        "example": "Toy spend 99 becomes ln(1+99)=ln(100)≈4.605; if transformed mean is 4 and SD 0.5, standardized spend≈1.21.",
        "action": "Trace transform_rfm() and compare the real distributions before and after transformation.",
        "checkpoint": "Explain why unscaled monetary value could dominate distance."
      },
      {
        "title": "Perform one K-Means iteration",
        "concept": "K-Means assigns each point to its nearest centroid then replaces each centroid with the mean of assigned points, seeking lower within-cluster squared distance.",
        "example": "For 1-D points 1,2,8,9 and initial centers 1,8, assignments are {1,2} and {8,9}; updated centers are 1.5 and 8.5; total squared distance is 4×0.25=1.",
        "action": "Read compare_kmeans() and the final model fitting code. Interpret inertia and silhouette as different quantities.",
        "checkpoint": "You can compute a centroid without Python and explain why different initialization can matter."
      },
      {
        "title": "Compare clustering approaches",
        "concept": "K-Means prefers compact centroid-based groups; agglomerative clustering merges groups; DBSCAN connects sufficiently dense neighborhoods and may label points noise. There is no known correct class label.",
        "example": "For a toy point, mean distance to its own cluster a=2 and nearest other cluster b=5 gives silhouette (5−2)/5=0.6. A negative score suggests it may be closer to another cluster.",
        "action": "Inspect safe_silhouette() and real model comparison. DBSCAN noise and one-cluster solutions require care; compare only valid silhouette cases.",
        "checkpoint": "A high silhouette does not prove the segmentation is useful to a business."
      },
      {
        "title": "Read PCA and name groups",
        "concept": "PCA creates two display coordinates from transformed RFM, not two original business variables. Name segments from measured recency, orders and spend, not arbitrary cluster IDs.",
        "example": "Two profiles: A=(5 days,12 orders,£600) and B=(100 days,1 order,£20). A may be active/high-value, B inactive/low-frequency; these labels are interpretations, not model output classes.",
        "action": "Inspect build_segment_names() and the saved cluster profiles. Compare profiles with the PCA view and explain disagreements.",
        "checkpoint": "You can justify a segment name using evidence rather than cluster number."
      },
      {
        "title": "Assign a new customer",
        "concept": "The saved preprocessing and K-Means model must transform incoming RFM values in the same manner as training. A cluster assignment can change as new data arrives.",
        "example": "A new customer with recency 10, frequency 3, spend 90 enters the same transformation then nearest-centroid prediction; no historical transactions are invented.",
        "action": "Start the app and try two profiles. Compare with the saved profile table; check the allowed inputs.",
        "checkpoint": "Describe why assigning a segment is not predicting a verified customer personality."
      }
    ],
    "files": [
      [
        "download_data.py",
        "Fetches UCI transaction data."
      ],
      [
        "src/build_segments.py",
        "Cleans, aggregates, transforms, compares clusters, builds profiles and saves artifacts."
      ],
      [
        "app.py",
        "Uses saved transformations and model for new RFM profiles."
      ]
    ],
    "checks": [
      [
        "Why is frequency not line count?",
        "The feature counts distinct orders."
      ],
      [
        "Why do cluster labels change across runs?",
        "Numeric labels have no inherent semantics."
      ],
      [
        "What is PCA for here?",
        "Visualization in two dimensions, not a guarantee of separability."
      ]
    ],
    "run": [
      "python download_data.py",
      "python src/build_segments.py",
      "python -m pytest -q",
      "python -m streamlit run app.py"
    ]
  },
  "retail-forecasting": {
    "goal": "Learn time-series forecasting from the ground up: convert real invoices into an ordered daily series and predict one day ahead using only earlier information.",
    "flow": [
      "Raw invoice lines",
      "Positive UK daily totals",
      "Calendar with gaps",
      "Past-day features",
      "Chronological split",
      "Compare baseline and models",
      "Final 28-day evaluation",
      "Next-day dashboard"
    ],
    "terms": [
      [
        "Time series",
        "Observations ordered by date or time."
      ],
      [
        "Lag",
        "A value measured at an earlier time."
      ],
      [
        "Rolling mean",
        "Average of a moving window of observations."
      ],
      [
        "Seasonality",
        "A pattern repeating at a regular interval."
      ],
      [
        "Baseline",
        "A simple rule against which a learned model competes."
      ],
      [
        "Leakage",
        "Using information not available at the prediction time."
      ]
    ],
    "steps": [
      {
        "title": "Understand the business target and data",
        "concept": "The original UCI workbook has 541,909 transaction lines. InvoiceNo identifies an invoice, InvoiceDate gives time, Quantity is units, UnitPrice is price in GBP, Country identifies market. The project predicts gross positive UK order value, not profit, inventory demand or net revenue.",
        "example": "Illustrative Monday: UK order A 2×£10=£20; UK order B 3×£5=£15; a cancelled line −£10 and a non-UK line £8 are excluded. Monday target=£35.",
        "action": "Open src/forecast.py and read daily_revenue(). After python download_data.py, inspect data/Online Retail.xlsx and identify required columns.",
        "checkpoint": "You can reproduce one daily aggregate from the valid transaction rows."
      },
      {
        "title": "Clean invalid dates and build a complete calendar",
        "concept": "pd.to_datetime converts strings into timestamps; errors='coerce' marks invalid dates missing. Numeric conversion checks quantities and prices. Date normalization removes time of day. groupby adds values for each day; reindex introduces missing calendar days.",
        "example": "If Monday=35 and Wednesday=50 with Tuesday absent, the project's explicit calendar convention creates [35,0,50]. A zero could represent closure or missing data, not necessarily no demand.",
        "action": "Trace the boolean mask, groupby and reindex in daily_revenue(). Check that the resulting index is consecutive and sorted.",
        "checkpoint": "Explain the consequence of zero-filling and why an absent date must not silently shift a 7-day lag."
      },
      {
        "title": "Build lag features without peeking",
        "concept": "make_features() constructs lag_1, lag_7, lag_14 and lag_28 by shifting earlier values. It shifts by one before computing the 7- and 28-day rolling averages. Weekday and month are known before the predicted day.",
        "example": "For seven completed days [100,120,90,130,110,140,150], tomorrow's lag_1=150, lag_7=100, prior_7_mean=840/7=120. Tomorrow's actual value is unknown and excluded.",
        "action": "In a Python scratch file use a pandas Series with these seven numbers and a placeholder eighth day. Inspect s.shift(1).rolling(7).mean() on the eighth row.",
        "checkpoint": "You obtain 120; rolling directly over the unshifted target would include today's outcome."
      },
      {
        "title": "Split in time order",
        "concept": "Randomly shuffling dates can train on the future and validate on the past. The final 28 eligible dates form test, the prior 28 validation, and earlier rows training. The first 28 days cannot have all lag features.",
        "example": "For 140 consecutive daily totals, after removing the first 28 lag rows, 112 remain: 56 training, 28 validation, 28 test. This is illustrative arithmetic based on the actual split rule.",
        "action": "Read split_dates(). In artifacts/metrics.json inspect train_dates, val_dates and test_dates; check boundaries.",
        "checkpoint": "Training end precedes validation start; validation end precedes test start."
      },
      {
        "title": "Start with a seasonal naive forecast",
        "concept": "The same weekday last week (lag_7) is a simple repeat-seasonality baseline. It is a candidate, not an automatically inferior model.",
        "example": "Last Friday £100 predicts Friday £100. If observed Friday £125, absolute error is £25. If a trained model predicts £118, its error is £7 on this one day only.",
        "action": "Read train_and_evaluate(): chosen_mae begins with same_day_last_week. Compare each validation MAE before opening the final test report.",
        "checkpoint": "You can explain why a simple rule might win."
      },
      {
        "title": "Learn Ridge and histogram gradient boosting",
        "concept": "Ridge predicts a weighted sum of standardized features with an L2 penalty. Histogram gradient boosting builds a sequence of small trees using grouped feature values, each improving the current objective. The code clips negative predictions at zero because the target is nonnegative.",
        "example": "Toy baseline 100, model correction +12 then −3 gives 109. This illustrates additive correction, not the project's fitted values. A model estimate −5 is clipped to 0.",
        "action": "Read candidates(): Ridge(alpha=20) in a scaler pipeline; HistGradientBoosting uses fixed settings. Follow clone(candidate).fit and predict on validation rows.",
        "checkpoint": "Explain the difference between a fitted feature transformation and a model prediction."
      },
      {
        "title": "Measure MAE, RMSE and WAPE",
        "concept": "MAE is mean absolute error in pounds, RMSE is root mean squared error in pounds, WAPE is total absolute error divided by total absolute actual value (percentage). The implementation floors the denominator at 1e-9 to avoid division by zero. When total actual sales are zero, the returned number is only a numerical safeguard, not a meaningful percentage; report MAE in pounds instead. A near-zero denominator also makes percentage interpretation unstable.",
        "example": "Actual [100,125], predicted [110,100]: absolute errors [10,25]; MAE=17.5; RMSE=sqrt((100+625)/2)=19.04; WAPE=100×35/225=15.56%.",
        "action": "Read scores() and reproduce these numbers independently. Then use actual and predicted columns in artifacts/test_predictions.csv.",
        "checkpoint": "Your calculation agrees with the same formula; actual UCI results must come from executing train.py."
      },
      {
        "title": "Train the winner and inspect the saved report",
        "concept": "Selection uses validation MAE. If a learned candidate wins it is refitted on training plus validation; if baseline wins no fitted regression is necessary. The final test remains separate.",
        "example": "The saved forecast.joblib contains the selected model (possibly None for baseline) and winner. metrics.json records date windows and baseline/selected errors; next_day.json records the actual next forecast date and value.",
        "action": "Run python train.py then inspect the three reports and test_predictions.csv. Do not edit test dates to improve results.",
        "checkpoint": "Identify the actual selected method, its validation MAE and final test MAE."
      },
      {
        "title": "Understand one-day ahead versus multi-day forecasting",
        "concept": "During each held-out day, prior observed daily actuals supply lag values. This simulates repeated next-day predictions, not issuing a 28-day forecast at the start of the period. A recursive forecast would need earlier predictions as later inputs.",
        "example": "Tomorrow can use today's observed sales. Predicting seven days ahead today cannot use sales that have not yet happened. Feeding actual future sales into that forecast would leak.",
        "action": "Start app.py and inspect actual versus baseline versus model. Open next_day.json and compare its date to the final observed date.",
        "checkpoint": "Describe exactly what information is available at the time of each prediction."
      },
      {
        "title": "Troubleshoot and extend",
        "concept": "A missing workbook means download or extraction failed. A missing date, nonfinite or negative value, duplicate date, unsorted index or series shorter than 130 consecutive days causes make_features() to reject the input. A missing artifact means training did not finish.",
        "example": "If test data is used to choose lag_14 versus lag_7, the reported holdout is no longer independent; use validation to compare and reserve fresh dates for final evaluation.",
        "action": "Try another lag set in a separate copy using training/validation only. Keep original artifacts untouched. Review holidays, promotions and outages as unmodeled factors.",
        "checkpoint": "Explain why the chosen change might help and how you would test it fairly."
      }
    ],
    "files": [
      [
        "download_data.py",
        "Downloads and verifies the official UCI archive before extraction."
      ],
      [
        "src/forecast.py",
        "daily_revenue → make_features → split_dates → candidates/scores → train_and_evaluate; trace each returned table."
      ],
      [
        "train.py",
        "Loads the workbook and invokes the core training/evaluation workflow."
      ],
      [
        "app.py",
        "Reads generated artifacts and displays forecasts and comparisons."
      ],
      [
        "tests/test_forecast.py",
        "Checks calendar, leakage and model behavior with an explicitly fictional fixture, not real data accuracy."
      ]
    ],
    "checks": [
      [
        "What does shift(1) do before rolling?",
        "It excludes the date being predicted."
      ],
      [
        "What if the baseline wins?",
        "Use the baseline; added complexity is not automatically valuable."
      ],
      [
        "Can a zero-filled day prove the shop was closed?",
        "No, absence can also mean incomplete data."
      ],
      [
        "How do you make a 28-day future forecast?",
        "Define a different multi-step contract, avoid unavailable actuals, and evaluate that horizon separately."
      ]
    ],
    "run": [
      "python -m pytest -q",
      "python download_data.py",
      "python train.py",
      "python -m streamlit run app.py"
    ]
  },
  "movie-recommender": {
    "goal": "Understand how item similarity and ranking turn one selected movie into a list of suggestions, with clear limits on synthetic ratings.",
    "flow": [
      "Movie metadata + ratings",
      "Latest interactions",
      "Popularity baseline",
      "Content vectors",
      "Movie-user matrix",
      "Hybrid score",
      "Held-out ranking",
      "App"
    ],
    "terms": [
      [
        "Content filtering",
        "Compare known attributes of items."
      ],
      [
        "Collaborative filtering",
        "Use patterns of user-item interactions."
      ],
      [
        "Sparse matrix",
        "Store only nonzero entries and their positions."
      ],
      [
        "Cold start",
        "Little or no interaction history for a new item/user."
      ]
    ],
    "steps": [
      {
        "title": "Understand each rating record",
        "concept": "user_id and movie_id identify a rating event, title/genre/release_year describe the movie, rating is its score, rated_at orders interactions. The CC0 teaching dataset contains synthetic ratings, not Netflix records.",
        "example": "If U1 rates M1 3 then 5 later, latest_interactions keeps 5. Missing ratings are absent observations, not real zero-star reviews.",
        "action": "Read load_data() and latest_interactions() in src/build_recommender.py. Check movie metadata is consistent across records.",
        "checkpoint": "Explain why duplicate interactions could bias popularity."
      },
      {
        "title": "Calculate a fairer popularity baseline",
        "concept": "A movie with one high rating is uncertain. The code shrinks mean ratings toward the overall mean with a 25-rating prior.",
        "example": "Movie mean=5 with 5 ratings and global mean=3.5: weighted score=(5×5+25×3.5)/30=3.75. A movie with 100 ratings at 4.2 becomes (100×4.2+25×3.5)/125=4.06.",
        "action": "Read build_popularity(); compare scores with count and mean in the real outputs.",
        "checkpoint": "Explain why a movie with a perfect single rating need not rank first."
      },
      {
        "title": "Build content vectors and measure cosine",
        "concept": "Each movie has two labels: genre and release decade. MultiLabelBinarizer creates a multi-hot vector; L2 normalization gives unit length. Cosine compares directions.",
        "example": "A=[1,1,0], B=[1,0,1]: dot=1; norms=sqrt(2) each; cosine=1/2=0.5. A with itself gives 1. No plot-text embedding is used.",
        "action": "Read build_content() and neighbor_scores(); use a hand-labelled three-feature vocabulary for your own calculation.",
        "checkpoint": "You can explain why sharing genre but not decade produces partial similarity."
      },
      {
        "title": "Build a collaborative matrix",
        "concept": "Rows represent movies and columns users; observed ratings become sparse nonzero cells. Item-item cosine compares rating vectors; this is not latent matrix factorization.",
        "example": "Movie A=[5,4,0] and B=[4,5,0]: dot=40, norms=sqrt(41) each, cosine=40/41≈0.976. Zero represents an unobserved entry in this representation, not a dislike.",
        "action": "Follow build_collaborative(); inspect csr_matrix construction and the ID-to-index mappings.",
        "checkpoint": "Explain why a dense matrix would waste memory when most pairs are missing."
      },
      {
        "title": "Combine scores and handle unknown items",
        "concept": "Hybrid scoring uses 0.45 content + 0.55 collaborative similarity; deterministic secondary keys break ties. Unknown seed movies get the popularity fallback.",
        "example": "Candidate content=0.8, collaborative=0.4 gives 0.45×0.8+0.55×0.4=0.58. Compare with another candidate content=0.2, collaborative=0.9 →0.585.",
        "action": "Read recommend(), recommend_or_fallback() and popularity_recommendations(); trace why a returned row ranked above another.",
        "checkpoint": "You can compute a hybrid score and describe why popularity is safer than invented similarity."
      },
      {
        "title": "Evaluate ranking rather than appearance",
        "concept": "Leave-one-out hides the latest rating for up to 120 deterministically selected users with at least three distinct rated movies, then rebuilds the rating-based signals. It uses the latest remaining movie as a seed and excludes known-rated titles. Hit Rate@10 measures whether the hidden item appears in the first ten, regardless of its rating. This is a per-user holdout, not a global chronological backtest: other users' later interactions may remain in training. It does not establish future-time recommendation accuracy or personalized satisfaction.",
        "example": "For 20 users with 6 hits, Hit Rate@10=6/20=0.30. This is illustrative, not the model's actual measured result.",
        "action": "Run build_recommender.py; inspect outputs/holdout_hit_rate.json and try the same movie under different methods.",
        "checkpoint": "Report the measured ranking result and its synthetic-data limitations."
      }
    ],
    "files": [
      [
        "download_data.py",
        "Fetches the teaching ratings dataset."
      ],
      [
        "src/build_recommender.py",
        "Builds popularity, content and collaborative representations; ranks and evaluates."
      ],
      [
        "app.py",
        "Selects a movie/method and displays ranked results."
      ]
    ],
    "checks": [
      [
        "Does cosine measure movie quality?",
        "No, similarity in the chosen representation."
      ],
      [
        "Does zero mean a user disliked the movie?",
        "No; missing ratings are unobserved."
      ],
      [
        "What if there is no seed?",
        "Use the explicit popularity fallback."
      ]
    ],
    "run": [
      "python download_data.py",
      "python src/build_recommender.py",
      "python -m pytest -q",
      "python -m streamlit run app.py"
    ]
  }
} as const;
