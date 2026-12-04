import React, { useState } from 'react';
import { projectVisuals, calculateProjectVisual } from '../../data/projectVisuals.mjs';

export function ProjectInteractiveVisual({ projectId }: { projectId: string }) {
  return <InteractiveLab key={projectId} projectId={projectId} />;
}
function InteractiveLab({projectId}: {projectId:string; key?:string}) {
  const lab = projectVisuals[projectId as keyof typeof projectVisuals];
  const defaults = lab?.controls.map(control=>control.initial) ?? [];
  const [values,setValues] = useState<number[]>(defaults);
  const result = lab && calculateProjectVisual(projectId,values);
  if (!lab || !result) return null;
  return (
    <section id="project-interactive-lab" data-project-interactive={projectId} className="mt-10 scroll-mt-24 rounded-xl border border-indigo-200 bg-white p-4 sm:p-6">
      <h3 className="text-xl font-bold text-slate-950">Interactive mathematics lab</h3>
      <h4 className="mt-4 text-lg font-bold text-indigo-950">{lab.title}</h4>
      <p className="mt-2 text-sm leading-7 text-slate-700">{lab.concept}</p>
      <p className="mt-3 rounded-lg bg-slate-100 p-3 text-sm font-semibold leading-6 text-slate-900">{lab.formula}</p>
      <p className="mt-4 text-sm text-slate-700">Predict the result, move a slider, and explain the change. Calculations run in your browser using teaching inputs, not a trained model.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {lab.controls.map((control,i)=><label key={control.label} className="block rounded-lg border border-slate-200 p-3 text-sm font-semibold text-slate-800">
          <span className="flex flex-wrap items-center justify-between gap-2"><span>{control.label}</span><span className="font-mono text-indigo-800">{Number(values[i].toFixed(2))}{control.unit}</span></span>
          <input type="range" min={control.min} max={control.max} step={control.step} value={values[i]} onChange={event=>setValues(previous=>previous.map((v,j)=>i===j?Number(event.target.value):v))} className="mt-3 block w-full accent-indigo-700" />
          <span className="mt-1 flex justify-between text-xs font-normal text-slate-600"><span>{control.min}</span><span>{control.max}</span></span>
        </label>)}
      </div>
      <button type="button" onClick={()=>setValues(defaults)} className="mt-4 min-h-11 rounded-lg border border-indigo-200 px-4 text-sm font-semibold text-indigo-900 hover:bg-indigo-50">Reset example</button>
      <div className="mt-5 rounded-xl border border-indigo-100 bg-indigo-50 p-4" aria-live="polite" aria-atomic="true">
        <p className="font-bold text-indigo-950">Live calculation</p>
        <div className="mt-2 space-y-2">{result.lines.map((line,i)=><p key={i} className="break-words text-sm leading-6 text-slate-800">{line}</p>)}</div>
      </div>
      {result.grid && <figure className="mt-5 rounded-lg border border-slate-200 p-3">
        <div className="grid grid-cols-3 gap-2 sm:gap-5">
          {([['Input pixels',result.grid.pixels],['Filter weights',result.grid.filter],['Products',result.grid.products]] as const).map(([label,cells])=><div key={label}>
            <p className="mb-2 text-center text-xs font-bold text-slate-800">{label}</p>
            <div className="grid grid-cols-3 gap-1">{cells.map((value,i)=><div key={i} className="flex aspect-square items-center justify-center rounded border border-slate-200 text-xs font-semibold sm:text-sm" style={{backgroundColor:value<0?'#fee2e2':value>0?'#dbeafe':'#f8fafc',color:'#0f172a'}}>{value}</div>)}</div>
          </div>)}
        </div>
        <figcaption className="mt-2 text-xs leading-5 text-slate-600">Multiply corresponding cells, then add all nine products. The filter has zero bias.</figcaption>
      </figure>}
      {result.chunks && <figure className="mt-5 rounded-lg border border-slate-200 p-3">
        <div className="space-y-2">
          {result.chunks.map(([start,end],i)=><div key={i}>
            <p className="text-xs font-semibold text-slate-800">Chunk {i+1}: words {start}–{end}</p>
            <div className="mt-1 grid grid-cols-[repeat(20,minmax(0,1fr))] gap-px" aria-hidden="true">{Array.from({length:20},(_,j)=><span key={j} className={'h-5 rounded-sm '+(j+1>=start&&j+1<=end?'bg-indigo-600':'bg-slate-100')}/>)}</div>
          </div>)}
        </div>
        <figcaption className="mt-2 text-xs leading-5 text-slate-600">Each cell represents one word position on the same page. Repeated filled positions show overlap.</figcaption>
      </figure>}
      {result.bars.length>0 && <figure className="mt-5 space-y-3 rounded-lg border border-slate-200 p-4">
        {result.bars.map(item=><div key={item.label}>
          <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-800"><span>{item.label}</span><span className="font-mono">{Number(item.value.toFixed(3))}</span></div>
          <div className="mt-1 h-3 overflow-hidden rounded bg-slate-100" aria-hidden="true"><div className="h-full rounded bg-indigo-600" style={{width:Math.max(0,Math.min(100,item.value/item.max*100))+'%'}}/></div>
          <p className="mt-1 text-xs text-slate-600">Scale: 0–{item.max}</p>
        </div>)}
        <figcaption className="text-xs leading-5 text-slate-600">Illustrative quantities, with the scale printed for each bar.</figcaption>
      </figure>}
      <details className="mt-5 rounded-lg border border-slate-200 p-3">
        <summary className="cursor-pointer text-sm font-bold text-indigo-900">{lab.question}</summary>
        <p className="mt-2 text-sm leading-6 text-slate-700">{lab.answer}</p>
      </details>
    </section>
  );
}
