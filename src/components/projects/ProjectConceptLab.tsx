import React from 'react';
import { classicalProjectLabs } from '../../data/projectLabsClassical';
import { advancedProjectLabs } from '../../data/projectLabsAdvanced';
import { ProjectPractice } from './ProjectPractice';
import { ProjectInteractiveVisual } from './ProjectInteractiveVisual';
import { ProjectDataGuide } from './ProjectDataGuide';
import { ProjectMastery } from './ProjectMastery';

type Lab = {
  goal: string;
  flow: readonly string[];
  terms: readonly (readonly [string,string])[];
  steps: readonly {title:string; concept:string; example:string; action:string; checkpoint:string}[];
  files: readonly (readonly [string,string])[];
  checks: readonly (readonly [string,string])[];
  run: readonly string[];
};
const labs: Record<string, Lab> = {...classicalProjectLabs, ...advancedProjectLabs};

function ConceptFigure({projectId}: {projectId:string}) {
  if (projectId === 'digit-recognizer') return (
    <figure className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
      <p className="font-bold text-indigo-950">Visualize the real DigitCNN layer shapes</p>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[['Input','1 × 8 × 8',8,1],['Convolution + ReLU','16 × 8 × 8',8,3],['Max pooling','16 × 4 × 4',4,3],['Convolution + pooling','32 × 2 × 2',2,4]].map(([name,shape,side,depth],i)=>{
          const n=Number(side), d=Number(depth);
          return <div key={i} className="rounded-lg border border-indigo-100 bg-white p-3 text-center">
            <svg viewBox="0 0 86 80" className="mx-auto h-20 w-full max-w-28" aria-hidden="true">
              {Array.from({length:d},(_,z)=><rect key={z} x={13+z*4} y={18-z*3} width="54" height="54" fill="#c7d2fe" stroke="#6366f1"/>)}
              {Array.from({length:n*n},(_,j)=><rect key={j} x={13+(d-1)*4+(j%n)*54/n} y={18-(d-1)*3+Math.floor(j/n)*54/n} width={54/n-.5} height={54/n-.5} fill={(j*7+i*3)%5<2?'#4338ca':'#e0e7ff'}/>)}
            </svg>
            <p className="mt-2 text-xs font-bold text-slate-900">{name}</p><p className="text-xs text-slate-600">{shape}</p>
          </div>;
        })}
      </div>
      <p className="mt-3 rounded-lg bg-white p-3 text-sm text-slate-800">32 × 2 × 2 = 128 flattened values → 64 hidden units → 10 raw class scores (logits) → softmax during prediction.</p>
      <figcaption className="mt-2 text-xs leading-5 text-slate-700">Architecture matches the checked-in DigitCNN source. Colored cells are illustrative, not captured learned activations or measured probabilities.</figcaption>
    </figure>
  );
  if (projectId === 'retail-forecasting') return (
    <figure className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
      <p className="font-bold text-indigo-950">Which values are available before tomorrow?</p>
      <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
        {[100,120,90,130,110,140,150].map((v,i)=><div key={i} className="rounded-lg bg-white p-2 text-center text-xs"><p className="text-slate-600">t−{7-i}</p><div className="flex h-16 items-end justify-center" aria-hidden="true"><div className="w-5 rounded-t bg-indigo-500" style={{height:v/150*56}}/></div><strong>£{v}</strong></div>)}
        <div className="rounded-lg border-2 border-dashed border-indigo-400 bg-white p-2 text-center text-xs"><p>t (next day)</p><div className="flex h-16 items-center justify-center text-2xl font-black text-indigo-800">?</div><strong>Unknown</strong></div>
      </div>
      <p className="mt-3 text-sm">lag_1 = £150 · lag_7 = £100 · prior_7_mean = £120. The unknown target is not a feature.</p>
      <figcaption className="mt-2 text-xs text-slate-700">Illustrative daily sales, not actual UCI observations or fitted predictions.</figcaption>
    </figure>
  );
  if(projectId==='disaster-tweets') return (
    <figure className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
      <p className="font-bold text-indigo-950">From a sentence to numeric features</p>
      <div className="mt-3 space-y-2 text-sm">
        {[['Raw text','NOT flooding @user #weather'],['Cleaned text','not flooding weather'],['Unigrams','not | flooding | weather'],['Bigrams','not flooding | flooding weather'],['Model input','TF-IDF vector using the fitted training vocabulary'],['Output','Estimated class-1 score → stored threshold → 0 or 1']].map(([k,v])=><div key={k} className="rounded-lg bg-white p-3"><strong>{k}: </strong><span>{v}</span></div>)}
      </div>
      <figcaption className="mt-2 text-xs text-slate-700">Fictional sentence; no fitted model score or real emergency is asserted.</figcaption>
    </figure>
  );
  return null;
}

export function ProjectConceptLab({ projectId }: {projectId:string}) {
  const lab=labs[projectId];
  if(!lab) return null;
  return (
    <section id="project-concept-lab" aria-labelledby="project-concept-lab-title" data-project-concept-lab={projectId} className="mx-auto my-10 max-w-6xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-indigo-200 bg-white p-5 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wide text-indigo-700">Beginner learning lab · {lab.steps.length} guided lessons</p>
        <h2 id="project-concept-lab-title" className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">Understand every stage before you build</h2>
        <p className="mt-3 leading-7 text-slate-700">{lab.goal}</p>
        <p className="mt-2 text-sm leading-6 text-slate-600">Use this companion alongside the full original handbook. Follow its exact setup and downloadable source; the small calculations below are illustrative unless explicitly identified as source-derived facts. Return to the original steps for complete executable files and authentic evidence.</p>
        <figure className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="font-bold text-slate-950">Project data-flow diagram</p>
          <ol className="mt-3 flex flex-wrap gap-2" aria-label="Ordered project stages">
            {lab.flow.map((item,i)=><li key={item} className="flex max-w-full items-center gap-2"><span className="rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm font-semibold text-indigo-950">{i+1}. {item}</span>{i<lab.flow.length-1 && <span aria-hidden="true" className="text-indigo-600">→</span>}</li>)}
          </ol>
          <figcaption className="mt-3 text-xs leading-5 text-slate-600">Follow the numbered stages to understand how information moves through the implemented project.</figcaption>
        </figure>
        <h3 className="mt-8 text-xl font-bold text-slate-950">Vocabulary you need before starting</h3>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          {lab.terms.map(([term,meaning])=><div key={term} className="rounded-lg border border-slate-200 p-3"><dt className="font-bold text-indigo-900">{term}</dt><dd className="mt-1 text-sm leading-6 text-slate-700">{meaning}</dd></div>)}
        </dl>
        <nav aria-label="Beginner lab sections" className="mt-6 flex flex-wrap gap-2 text-sm">
          {[['#project-practice','Python practice'],['#project-interactive-lab','Interactive mathematics'],['#project-data-guide','Data and code'],['#project-mastery','Assignments and interviews']].map(([href,label])=><a key={href} href={href} className="inline-flex min-h-11 items-center rounded-lg border border-indigo-200 bg-indigo-50 px-3 font-semibold text-indigo-900">{label}</a>)}
        </nav>
        <h3 className="mt-8 text-xl font-bold text-slate-950">Jump to a guided learning step</h3>
        <ol className="mt-3 grid gap-2 sm:grid-cols-2">
          {lab.steps.map((step,i)=><li key={step.title}><a href={'#project-concept-step-'+(i+1)} className="block rounded-lg border border-slate-200 p-3 text-sm font-semibold text-indigo-800 hover:bg-indigo-50 focus-visible:outline-2">{i+1}. {step.title}</a></li>)}
        </ol>
        <div className="mt-6"><ConceptFigure projectId={projectId}/></div>
        <div className="mt-8 space-y-5">
          {lab.steps.map((step,i)=><section key={step.title} id={'project-concept-step-'+(i+1)} className="scroll-mt-24 rounded-xl border border-slate-200 p-4 sm:p-6">
            <h3 className="text-lg font-bold text-slate-950">{i+1}. {step.title}</h3>
            <p className="mt-3 leading-7 text-slate-700">{step.concept}</p>
            <div className="mt-4 rounded-lg bg-indigo-50 p-4"><p className="font-bold text-indigo-950">Work through the example</p><p className="mt-2 text-sm leading-7 text-slate-800">{step.example}</p></div>
            <p className="mt-4 text-sm leading-7 text-slate-700"><strong className="text-slate-950">Do this in your project:</strong> {step.action}</p>
            <p className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm leading-6 text-emerald-950"><strong>Check before continuing:</strong> {step.checkpoint}</p>
          </section>)}
        </div>
        <ProjectPractice projectId={projectId} />
        <ProjectInteractiveVisual projectId={projectId} />
        <ProjectDataGuide projectId={projectId} />
        <h3 className="mt-8 text-xl font-bold text-slate-950">Source file reading guide</h3>
        <dl className="mt-3 space-y-2">
          {lab.files.map(([file,why])=><div key={file} className="rounded-lg border border-slate-200 p-3"><dt className="break-all font-mono text-sm font-bold text-indigo-900">{file}</dt><dd className="mt-1 text-sm leading-6 text-slate-700">{why}</dd></div>)}
        </dl>
        <h3 className="mt-8 text-xl font-bold text-slate-950">Run and inspect the real project</h3>
        <p className="mt-2 text-sm leading-6 text-slate-700">First download and unzip the complete source using the original handbook, open the folder containing requirements.txt in VS Code, create the documented virtual environment and install its dependencies. Run the following steps from that folder, one at a time, in the activated environment. Where activation is blocked, use the explicit environment Python shown in the original setup guide. Do not run later commands until the previous step succeeds.</p>
        <ol className="mt-4 list-decimal space-y-2 pl-5">
          {lab.run.map(item=><li key={item} className="rounded-md bg-slate-100 p-2 text-sm"><code className="whitespace-pre-wrap break-words">{item}</code></li>)}
        </ol>
        <h3 className="mt-8 text-xl font-bold text-slate-950">Teach it back — mastery questions</h3>
        <div className="mt-3 space-y-3">
          {lab.checks.map(([question,answer])=><details key={question} className="rounded-lg border border-slate-200 p-3"><summary className="cursor-pointer text-sm font-bold text-indigo-900">{question}</summary><p className="mt-3 text-sm leading-6 text-slate-700">{answer}</p></details>)}
        </div>
        <ProjectMastery projectId={projectId} />
        <p className="mt-6 text-sm leading-6 text-slate-600">If a command fails, stop and read the original traceback, verify the current folder and Python environment, and use the existing handbook's troubleshooting section. Keep the original project and artifacts intact when experimenting. <a href="#project-build-checkpoints" className="font-semibold text-indigo-800 underline">Continue to your build checklist.</a></p>
      </div>
    </section>
  );
}
