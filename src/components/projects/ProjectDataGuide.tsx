import React from 'react';
import { projectDataGuides } from '../../data/projectDataGuides';

export function ProjectDataGuide({projectId}: {projectId: string}) {
  const guide=projectDataGuides[projectId as keyof typeof projectDataGuides];
  if(!guide) return null;
  return (
    <section id="project-data-guide" data-project-data-guide={projectId} className="mt-10 scroll-mt-24 rounded-xl border border-indigo-200 bg-white p-4 sm:p-6">
      <h3 className="text-xl font-bold text-slate-950">Data dictionary and implementation walkthrough</h3>
      <p className="mt-3 text-sm leading-7 text-slate-700">{guide.source}</p>
      <h4 className="mt-6 text-lg font-bold text-indigo-950">Know what each field means</h4>
      <p className="mt-2 text-sm leading-6 text-slate-700">Read the names, types and roles before inspecting the source. Related fields are grouped where they share a purpose. A derived field is calculated from earlier inputs; a target is the answer used during training, not an input available for prediction.</p>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        {guide.fields.map(field=><div key={field.name} className="min-w-0 rounded-lg border border-slate-200 p-3">
          <dt className="break-words font-mono text-sm font-bold text-indigo-900">{field.name}</dt>
          <dd className="mt-1 text-xs font-semibold text-slate-600">{field.type}</dd>
          <dd className="mt-1 text-sm leading-6 text-slate-700">{field.meaning}</dd>
        </div>)}
      </dl>
      <div className="mt-5 rounded-lg bg-indigo-50 p-4">
        <p className="font-bold text-indigo-950">Follow one example record</p>
        <p className="mt-2 break-words text-sm leading-7 text-slate-800">{guide.example}</p>
      </div>
      <h4 className="mt-8 text-lg font-bold text-indigo-950">Trace the important functions</h4>
      <p className="mt-2 text-sm leading-6 text-slate-700">Open the original source files shown in the reading guide. Search for each named function or class, identify its arguments, read its operations in order, then follow its output into the next function. The descriptions summarize the implemented logic; the original handbook retains the complete code.</p>
      <ol className="mt-4 space-y-3">
        {guide.functions.map((fn,i)=><li key={fn.name} className="min-w-0 rounded-lg border border-slate-200 p-4">
          <p className="break-words font-mono text-sm font-bold text-indigo-950">{i+1}. {fn.name}</p>
          <dl className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
            <div><dt className="inline font-semibold text-slate-950">Input: </dt><dd className="inline">{fn.input}</dd></div>
            <div><dt className="inline font-semibold text-slate-950">What the code does: </dt><dd className="inline">{fn.operation}</dd></div>
            <div><dt className="inline font-semibold text-slate-950">Output: </dt><dd className="inline">{fn.output}</dd></div>
          </dl>
        </li>)}
      </ol>
      <h4 className="mt-8 text-lg font-bold text-indigo-950">Inspect intermediate execution results</h4>
      <p className="mt-2 text-sm leading-6 text-slate-700">Run the original handbook commands first. These checkpoints name actual project files, commands or application views to inspect. Your generated results are the evidence; no fabricated terminal output or model performance is asserted here.</p>
      <ol className="mt-4 space-y-3">
        {guide.checkpoints.map(([stage,artifact,meaning])=><li key={stage} className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
          <p className="text-sm font-bold text-emerald-950">{stage}</p>
          <p className="mt-1 break-all font-mono text-xs text-emerald-900">{artifact}</p>
          <p className="mt-2 text-sm leading-6 text-emerald-950">{meaning}</p>
        </li>)}
      </ol>
    </section>
  );
}
