import { PythonCodeRunner } from '../../components/interactive/PythonCodeRunner';
import { Callout } from '../../components/content/Callout';
import { CodeBlock } from '../../components/content/CodeBlock';
import { DataTable } from '../../components/content/DataTable';
import { FormulaBlock } from '../../components/content/FormulaBlock';
import { AgenticTutorialDiagram } from '../../components/diagrams/AgenticTutorialDiagrams';
import tutorials from './agenticTutorialLabs.json';

export type AgenticTutorialTopic = keyof typeof tutorials;

export function AgenticConceptExpansion({ topicId, title }: { topicId: AgenticTutorialTopic; title?: string }) {
  const lesson = tutorials[topicId];
  return <section data-agentic-concept-expansion={topicId} className="space-y-5">
    <h2>{title ?? lesson.title}</h2>
    {lesson.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    <DataTable title="Terms Used in This Example" headers={['Term', 'Meaning here']} rows={lesson.terms}/>
  </section>;
}

export function AgenticWorkedLab({ topicId, title }: { topicId: AgenticTutorialTopic; title?: string }) {
  const lesson = tutorials[topicId];
  if (!lesson) return null;
  const heading = title ?? `Hands-On Runnable Python Lab: ${lesson.labTitle}`;
  return (
    <section data-agentic-worked-lab={topicId} className="space-y-6">
      <h2 className="mb-4 text-2xl font-bold text-indigo-800">{heading}</h2>
      <p className="leading-relaxed text-slate-700">{lesson.setup}</p>
      <FormulaBlock expression={lesson.formula} explanation={lesson.formulaExplanation} />
      <ol className="list-decimal space-y-3 pl-6 text-slate-700">
        {lesson.steps.map((step) => (
          <li key={step} className="leading-relaxed">{step}</li>
        ))}
      </ol>
      <AgenticTutorialDiagram topicId={topicId} />
      <CodeBlock
        code={lesson.code}
        language="python"
        type="runnable"
        title="Complete Python Exercise"
        caption="Run with Python 3 using only its standard library. No API key, paid service or model download is required. Model proposals and external observations are explicitly simulated; the application logic really executes."
      />
      <PythonCodeRunner code={lesson.code} title="Run this teaching lab in your browser" showCode={false} description={topicId === 'durable-long-running-agents' ? 'The checkpoint database is temporary and lives inside this browser runtime. The example demonstrates closing and reopening a database, not persistence across page reloads.' : undefined} />
      <CodeBlock
        code={lesson.output}
        type="output"
        title="Output from This Exact Program"
        caption="Captured with Python 3.12. Fixture timings, prices and evaluation results are teaching inputs, not provider benchmarks."
      />
      <h3 className="text-xl font-bold text-[var(--lma-text-primary)]">What This Run Shows</h3>
      <ol className="list-decimal space-y-3 pl-6 text-slate-700">
        {lesson.notes.map((note) => (
          <li key={note} className="leading-relaxed">{note}</li>
        ))}
      </ol>
      <p className="leading-relaxed text-slate-700">{lesson.meaning}</p>
      <DataTable
        title="From the Exercise to an Application"
        headers={['Situation', 'Practical choice', 'Important qualification']}
        rows={lesson.choices}
      />
      <Callout role="warning" title="What This Exercise Does Not Prove">
        <p>{lesson.limit}</p>
      </Callout>
      <details className="not-prose rounded-xl border border-[var(--lma-border-default)] bg-slate-50/50 px-4 py-4">
        <summary className="cursor-pointer font-semibold leading-relaxed text-[var(--lma-brand-text)] hover:text-indigo-700">
          Experiment: {lesson.experiment}
        </summary>
        <p className="mt-3 leading-relaxed text-[var(--lma-text-secondary)]">{lesson.answer}</p>
      </details>
    </section>
  );
}
