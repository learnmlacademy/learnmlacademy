import React from 'react';
import { projectMastery } from '../../data/projectMastery';

export function ProjectMastery({projectId}: {projectId:string}) {
  const lab=projectMastery[projectId as keyof typeof projectMastery];
  if(!lab) return null;
  return (
    <section id="project-mastery" data-project-mastery={projectId} className="mt-10 scroll-mt-24 rounded-xl border border-indigo-200 bg-white p-4 sm:p-6">
      <h3 className="text-xl font-bold text-slate-950">Independent project mastery and interview preparation</h3>
      <p className="mt-3 text-sm leading-7 text-slate-700">Complete the original build first. Try these assignments in a separate experimental copy; keep the reference source, data and artifacts unchanged. Write down your hypothesis, method, observed results and limitations before revealing the suggested solution.</p>
      <h4 className="mt-6 text-lg font-bold text-indigo-950">Practical assignments with worked solutions</h4>
      <ol className="mt-4 space-y-3">
        {lab.assignments.map(([title,task,solution],i)=><li key={title} className="rounded-lg border border-slate-200 p-4">
          <p className="font-bold text-slate-950">{i+1}. {title}</p>
          <p className="mt-2 text-sm leading-7 text-slate-700">{task}</p>
          <details className="mt-3 rounded-lg bg-indigo-50 p-3"><summary className="cursor-pointer text-sm font-semibold text-indigo-900">Check your approach and solution</summary><p className="mt-2 text-sm leading-7 text-slate-800">{solution}</p></details>
        </li>)}
      </ol>
      <h4 className="mt-8 text-lg font-bold text-indigo-950">Interview questions and suggested answers</h4>
      <div className="mt-4 space-y-2">
        {lab.interviews.map(([question,answer])=><details key={question} className="rounded-lg border border-slate-200 p-3">
          <summary className="cursor-pointer text-sm font-semibold text-indigo-900">{question}</summary>
          <p className="mt-2 text-sm leading-7 text-slate-700">{answer}</p>
        </details>)}
      </div>
      <h4 className="mt-8 text-lg font-bold text-indigo-950">From local demonstration to deployment readiness</h4>
      <p className="mt-2 text-sm leading-6 text-slate-700">Start with the original project's exact local execution instructions. The following is a readiness checklist, not a claim that the learning application has been approved for production or deployed to a cloud provider.</p>
      <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-slate-700">{lab.deploy.map((point,i)=><li key={i}>{point}</li>)}</ol>
      <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-950">Before any external deployment, verify data and model licensing, environment compatibility, secret management, authentication, costs, error handling, monitoring and the relevant safety limitations. Local execution is sufficient for the learning objectives; paid hosting is optional and not required.</p>
      <h4 className="mt-8 text-lg font-bold text-indigo-950">Inspect the existing application evidence</h4>
      <figure className="mt-4 rounded-lg border border-slate-200 p-3">
        <a href={'/project-handbooks/'+lab.evidence[0]} target="_blank" rel="noreferrer" className="text-sm font-semibold text-indigo-800 underline">Open original application screenshot in a new tab</a>
        <figcaption className="mt-2 text-sm leading-6 text-slate-700">{lab.evidence[1]}</figcaption>
      </figure>
      <h4 className="mt-8 text-lg font-bold text-indigo-950">Prepare your reproducibility report</h4>
      <p className="mt-2 text-sm leading-7 text-slate-700">Record the source revision, Python version, dependency installation result, dataset origin, exact commands, measured results and a limitation. Capture your own genuine terminal and browser screenshots after successful execution. Do not paste secrets, private records or restricted training data into a portfolio report.</p>
      <p className="mt-3 text-sm leading-7 text-slate-700">Your explanation should answer: What problem did I solve? What does the model or workflow receive? Which stages learn parameters or retrieve evidence? How did I verify the result? What would fail on different inputs, and what should I improve?</p>
    </section>
  );
}
