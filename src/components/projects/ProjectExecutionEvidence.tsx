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
};

export function ProjectExecutionEvidence({ projectId }: { projectId: string }) {
  const project = evidence[projectId];
  if (!project) return null;
  return (
    <section aria-labelledby="project-execution-evidence-heading" className="mx-auto my-10 max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <h2 id="project-execution-evidence-heading" className="text-2xl font-extrabold text-slate-950">What a successful project run looks like</h2>
        <p className="mt-3 text-sm leading-6 text-slate-700">Actual application screenshots captured in a clean learner environment using the downloadable starter package. {project.note}</p>
        <p className="mt-2 text-sm leading-6 text-slate-700">Captured 6 December 2026 in Chromium at desktop (1440 × 1000) and narrow (390 × 844) viewport widths. <a className="font-semibold text-indigo-800 underline" href={'https://github.com/learnmlacademy/learnmlacademy/actions/runs/' + project.run}>View the verification run</a>.</p>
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
