import React from 'react';
import { HandbookCode } from './HandbookPrimitives';
import { projectPractice } from '../../data/projectPractice';

export function ProjectPractice({projectId}: {projectId: string}) {
  const exercise = projectPractice[projectId as keyof typeof projectPractice];
  if (!exercise) return null;
  return (
    <section id="project-practice" data-project-practice={projectId} className="mt-10 scroll-mt-24 rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 sm:p-6">
      <h3 className="text-xl font-bold text-slate-950">Your first runnable mini-lab</h3>
      <p className="mt-2 text-sm leading-6 text-slate-700">Practice the underlying idea before running the full application. This independent exercise uses illustrative data and only Python's standard library. It does not train or evaluate the actual project model, modify datasets, require a network connection or incur API costs.</p>
      <h4 className="mt-5 text-lg font-bold text-indigo-950">{exercise.title}</h4>
      <p className="mt-2 text-sm leading-6 text-slate-700">In VS Code, open a scratch folder separate from the downloaded project. Create a file named practice.py, copy the code below into it and save. Open Terminal → New Terminal in that folder. Use the installed Python version to run the file. If you normally use py on Windows or python3 on macOS/Linux, use that command instead of python.</p>
      <HandbookCode title="practice.py — complete independent exercise" language="python" type="runnable" code={exercise.code} />
      <HandbookCode title="Run from the scratch folder" language="bash" type="runnable" code="python practice.py" />
      <HandbookCode title="Expected output for the fixed example" language="text" type="output" code={exercise.output} />
      <h4 className="mt-6 font-bold text-slate-950">Read the code in small pieces</h4>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-700">
        {exercise.explain.map((item,i)=><li key={i}>{item}</li>)}
      </ol>
      <div className="mt-5 rounded-lg border border-indigo-200 bg-white p-4">
        <p className="font-bold text-indigo-950">Predict → edit → run → explain</p>
        <p className="mt-2 text-sm leading-6 text-slate-700">{exercise.task}</p>
        <details className="mt-3"><summary className="cursor-pointer font-semibold text-indigo-800">Show the worked answer</summary><p className="mt-2 text-sm leading-6 text-slate-700">{exercise.answer}</p></details>
      </div>
      <h4 className="mt-6 font-bold text-slate-950">Troubleshoot the full project</h4>
      <dl className="mt-3 space-y-2">
        {exercise.fixes.map(([issue,fix])=><div key={issue} className="rounded-lg border border-slate-200 bg-white p-3"><dt className="font-semibold text-slate-900">{issue}</dt><dd className="mt-1 text-sm leading-6 text-slate-700">{fix}</dd></div>)}
      </dl>
    </section>
  );
}
