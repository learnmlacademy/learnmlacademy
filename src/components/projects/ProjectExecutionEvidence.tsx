import React from 'react';

type Capture = { file: string; alt: string; caption: string };
type Evidence = { run: string; note: string; captures: Capture[] };

const evidence: Record<string, Evidence> = {
  'digit-recognizer': {
    run: '47649813517',
    note: 'A fresh 15-epoch CNN training run with the built-in scikit-learn digits dataset. The demonstration uploads a held-out dataset image enlarged for display, not a new phone photograph.',
    captures: [
      { file: 'desktop-01-ready.png', alt: 'Digit Recognizer with held-out accuracy and upload control', caption: 'After training, launch the app. Check the held-out accuracy and choose an image to upload.' },
      { file: 'desktop-02-result.png', alt: 'Original digit image, preprocessed image, prediction of 5 and probability chart', caption: 'Compare the original and resized input. In this run the model predicts 5; inspect all ten class scores.' },
      { file: 'mobile-03-evidence.png', alt: 'Digit 5 prediction and probability chart at a narrow browser width', caption: 'On a narrow screen, scroll down to the chart. The highest softmax score is not a calibrated probability of being correct.' },
    ],
  },
  'ai-content-creator': {
    run: '47649330533',
    note: 'This is the real Streamlit application in its deterministic offline template mode. No LLM was called and no factual verification by an AI provider is implied.',
    captures: [
      { file: 'desktop-01-ready.png', alt: 'Content studio with the sample writing brief and generation controls', caption: 'Select the offline template engine, review the sample organization, audience and brief, then create content.' },
      { file: 'desktop-02-result.png', alt: 'Content studio generated draft and review section', caption: 'Read the generated template draft and compare its headline, body and call to action with the brief.' },
      { file: 'desktop-03-evidence.png', alt: 'Content studio automatic editorial checks and download controls', caption: 'Inspect the editorial checks and export options. Passing format checks does not establish factual accuracy.' },
      { file: 'mobile-03-evidence.png', alt: 'Content studio editorial checks at a narrow browser width', caption: 'The same review controls can be reached by scrolling on a narrow screen.' },
    ],
  },
  'ai-research-assistant': {
    run: '47649330533',
    note: 'Classroom mode uses original teaching notes, not independent scientific publications. The screenshots demonstrate the real application workflow and its traceable citations, not live research or LLM synthesis.',
    captures: [
      { file: 'desktop-01-ready.png', alt: 'Research assistant with question input and classroom source controls', caption: 'Enter the sample question and run research with classroom mode enabled.' },
      { file: 'desktop-02-result.png', alt: 'Research assistant cited research brief tab', caption: 'Open the cited research brief. Follow the source markers from a claim to the original evidence.' },
      { file: 'desktop-03-evidence.png', alt: 'Research assistant original evidence tab with quotations and source identifiers', caption: 'Review original quotations and source identifiers before accepting a claim.' },
      { file: 'mobile-03-evidence.png', alt: 'Research assistant source evidence on a narrow screen', caption: 'Use the original evidence tab on a narrow screen and inspect the source identifiers.' },
    ],
  },
  'pdf-rag': {
    run: '47649330533',
    note: 'The included original teaching PDF is indexed using the offline word-based TF-IDF retrieval mode. This is not the separate semantic embedding project or an OpenAI-generated summary.',
    captures: [
      { file: 'desktop-01-ready.png', alt: 'PDF RAG application with sample document indexing and question input', caption: 'Enable the included example policy, check that it has been indexed and choose a sample question.' },
      { file: 'desktop-02-result.png', alt: 'PDF RAG retrieved answer and verified page citation section', caption: 'Submit the question, read the retrieved answer and compare it with the verified page citation.' },
      { file: 'mobile-03-evidence.png', alt: 'PDF RAG verified source pages on a narrow browser screen', caption: 'Scroll to the verified source pages to inspect the exact passage. Unsupported answers should not be treated as evidence.' },
    ],
  },
  'titanic-survival': {
    run: '47760085645',
    note: "The public Data Science Dojo mirror was used for this run, not an authenticated Kaggle download. The estimates describe associations in historical data, not an individual's actual fate.",
    captures: [
      { file: 'desktop-01-ready.png', alt: "Passenger profile form", caption: "Enter ticket class, recorded sex, age, family counts, fare and boarding port. Keep the inputs unchanged for the first experiment." },
      { file: 'desktop-02-result.png', alt: "Passenger survival prediction and saved-pipeline input table", caption: "Press Predict survival. Inspect the model estimate and the exact seven input fields passed to the saved pipeline. This is not a calibrated guarantee." },
      { file: 'mobile-02-result.png', alt: "Survival estimate and input row at narrow viewport", caption: "Scroll to the result and compare it with the desktop run. Change one input at a time to investigate model sensitivity." },
    ],
  },
  'house-price': {
    run: '47759405240',
    note: "The fitted pipeline uses the documented historical Ames Housing dataset, not current property market prices.",
    captures: [
      { file: 'desktop-01-ready.png', alt: "House price property input form", caption: "Review the default area, garage, bathroom and year inputs. Continue through the categorical fields before submitting." },
      { file: 'desktop-02-result.png', alt: "Historical sale price estimate", caption: "Select Estimate sale price. The result is generated by the saved preprocessing and regression pipeline, not a professional appraisal." },
      { file: 'mobile-02-result.png', alt: "Sale price result at narrow viewport", caption: "Scroll to the estimate. Change one feature and compare the two predicted prices in dollars." },
    ],
  },
  'credit-card-fraud': {
    run: '47759405240',
    note: "Uses a verified holdout example from the public anonymized historical OpenML dataset. This is not a live payment-security system.",
    captures: [
      { file: 'desktop-01-ready.png', alt: "Transaction selection and threshold display", caption: "Choose a held-out example and inspect its transaction amount, time and decision threshold." },
      { file: 'desktop-02-result.png', alt: "Fraud score, model decision and historical label", caption: "Score the transaction. Compare the score with the threshold, then compare the decision with the historical label to identify a true or false positive or negative." },
      { file: 'mobile-02-result.png', alt: "Fraud score and historical label on a narrow screen", caption: "Scroll to the result. A model flag requires review; a score below the threshold does not prove a transaction is safe." },
    ],
  },
  'customer-segmentation': {
    run: '47760085645',
    note: "Uses real UCI Online Retail data and RFM clustering, not Amazon data or its production algorithms.",
    captures: [
      { file: 'desktop-01-ready.png', alt: "RFM inputs and measured segment profile table", caption: "Enter recency in days, completed order frequency and historical monetary value. Compare the profile table before predicting." },
      { file: 'mobile-02-result.png', alt: "Assigned customer segment, cluster ID and profile table", caption: "Find customer segment. Inspect the assigned cluster and its measured profile; the business name is an interpretation of RFM statistics." },
    ],
  },
  'retail-forecasting': {
    run: '47759405240',
    note: "The dashboard evaluates historical positive UK order value, not net revenue. Predictions are one day ahead with observed lag values.",
    captures: [
      { file: 'desktop-01-ready.png', alt: "Forecast dashboard showing model selection and validation results", caption: "Check the selected model and validation MAE before interpreting the held-out results." },
      { file: 'desktop-02-result.png', alt: "Chronological test metrics and daily forecast results", caption: "Inspect the untouched 28-day test errors. Lower MAE and RMSE indicate smaller errors in pounds; WAPE measures total absolute error relative to total observed value." },
      { file: 'desktop-03-evidence.png', alt: "Actual, predicted and last-week values on the chart", caption: "Compare the three series over the same dates. Large gaps reveal where predictions miss actual values." },
      { file: 'mobile-03-evidence.png', alt: "Forecast chart at narrow viewport", caption: "Scroll to the chart to inspect the same historical test period. It is not a recursive month-ahead forecast." },
    ],
  },
  'movie-recommender': {
    run: '47759405240',
    note: "The movie titles and ratings are synthetic CC0 teaching data. The recommendation algorithms are real but do not reproduce Netflix's production system.",
    captures: [
      { file: 'desktop-01-ready.png', alt: "Movie selection and recommendation method controls", caption: "Select a movie and Hybrid ranking, then choose how many recommendations to return." },
      { file: 'desktop-02-result.png', alt: "Ranked recommendations for the selected movie", caption: "Select Recommend movies and examine the returned titles. Hybrid ranking combines content similarity and audience-rating similarity." },
      { file: 'mobile-03-evidence.png', alt: "Recommendation table on a narrow viewport", caption: "Compare the displayed ranks and scroll within the table as needed. Try a different recommendation method to see how the ranking changes." },
    ],
  },
  'disaster-tweets': {
    run: '47760085645',
    note: "This actual app was trained on the original fictional 40-example teaching fixture, NOT the authenticated Kaggle competition dataset. Scores are demonstration results, not Kaggle performance or emergency verification.",
    captures: [
      { file: 'desktop-01-ready.png', alt: "Disaster language classifier with fictional example and fixture provenance", caption: "Enter a fictional message and note the training-data description. This fixture is for checking the code path only." },
      { file: 'desktop-02-result.png', alt: "Model score and disaster-language classification", caption: "Select Classify to see the model score and assigned language class. A prediction does not establish that an event actually happened." },
      { file: 'mobile-02-result.png', alt: "Disaster language result and emergency-use warning", caption: "Compare literal and figurative messages. The classifier is not an emergency alert or fact-checking service." },
    ],
  },
  'model-to-production': {
    run: '47759405240',
    note: "The screenshots show the actual local Docker service using the v1 model after rollback. No public deployment of the prediction API or credentials are involved.",
    captures: [
      { file: 'desktop-01-ready.png', alt: "Swagger API documentation showing prediction endpoint", caption: "Open the local /docs page and locate POST /predict. The request body must match the API schema." },
      { file: 'desktop-02-result.png', alt: "Swagger response from actual Docker prediction service", caption: "Use Try it out and Execute with the included example customer. Confirm HTTP 200, the predicted class, model version and score." },
      { file: 'desktop-03-evidence.png', alt: "Actual model-info JSON from local API", caption: "Open /model-info to inspect the active model version. This confirms the version served by the running container." },
      { file: 'mobile-02-result.png', alt: "API prediction response at narrow viewport", caption: "Inspect the response fields on a narrow screen. The service still needs authentication and operational safeguards before public use." },
    ],
  },
};

export function ProjectExecutionEvidence({ projectId }: { projectId: string }) {
  const project = evidence[projectId];
  if (!project) return null;
  return (
    <section aria-labelledby="project-execution-evidence-heading" className="mx-auto my-10 max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <h2 id="project-execution-evidence-heading" className="text-2xl font-extrabold text-slate-950">What a successful project run looks like</h2>
        <p className="mt-3 text-sm leading-6 text-slate-700">Actual application screenshots captured in a clean learner environment using the downloadable starter package. {project.note}</p>
        <p className="mt-2 text-sm leading-6 text-slate-700">Captured {Number(project.run) >= 47700000000 ? '7 December 2026' : '6 December 2026'} in Chromium at desktop (1440 × 1000) and narrow (390 × 844) viewport widths. <a className="font-semibold text-indigo-800 underline" href={'https://github.com/learnmlacademy/learnmlacademy/actions/runs/' + project.run}>View the verification run</a>.</p>
        <div className="mt-6 space-y-6">
          {project.captures.map((capture, i) => {
            const mobile = capture.file.startsWith('mobile-');
            const src = '/project-execution-evidence/' + projectId + '/' + capture.file;
            return (
              <figure key={capture.file} className="rounded-xl border border-slate-200 p-3 sm:p-4">
                <a href={src} className="block focus-visible:ring-2 focus-visible:ring-indigo-600" aria-label={'Open full-size screenshot: ' + capture.alt}>
                  <img src={src} alt={capture.alt} width={mobile ? 390 : 1440} height={mobile ? 844 : 1000} loading="lazy" decoding="async" className={'mx-auto h-auto max-w-full rounded border border-slate-200 ' + (mobile ? 'w-auto' : 'w-full')} />
                </a>
                <figcaption className="mt-3 text-sm leading-6 text-slate-700"><strong>Step {i + 1}.</strong> {capture.caption} Select the image to view it at full size.</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
