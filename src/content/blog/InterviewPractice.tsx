import React from 'react';
import { Link } from 'react-router-dom';

type Exercise = {
  title: string;
  question: string;
  reasoning: string[];
  followUp: string;
  answer: string;
  practice: [string, string];
};

export function InterviewPractice({ title, question, reasoning, followUp, answer, practice }: Exercise) {
  return (
    <section className="space-y-5 rounded-2xl border border-indigo-200 bg-white p-5 text-slate-800 sm:p-7">
      <p className="text-xs font-bold uppercase tracking-wider text-indigo-800">Mock interview · Worked example</p>
      <h2 className="text-2xl font-bold text-slate-950">{title}</h2>
      <blockquote className="border-l-4 border-indigo-500 pl-4 leading-relaxed">{question}</blockquote>
      <h3 className="text-lg font-semibold">One way to answer</h3>
      {reasoning.map(step => <p key={step} className="leading-relaxed">{step}</p>)}
      <details className="rounded-xl border border-indigo-100 bg-indigo-50 px-4">
        <summary className="cursor-pointer py-4 font-semibold text-indigo-950">{followUp}</summary>
        <p className="pb-4 leading-relaxed">{answer}</p>
      </details>
      <Link className="inline-flex min-h-11 items-center font-semibold text-indigo-800 underline underline-offset-4"
        to={practice[0]}>{practice[1]}</Link>
    </section>
  );
}
