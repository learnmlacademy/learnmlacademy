import { InterviewPractice } from './InterviewPractice';
import React from 'react';
import { Link } from 'react-router-dom';

export function AIEngineeringMLOpsInterviewPrepContent() {
  const phases = [
    {
      phase: 'Phase 1',
      title: 'ML Systems & Data Pipelines',
      items: [
        'Explain the path from raw data to features, training, validation, registry and production inference.',
        'Know the difference between batch, online and streaming inference and the latency requirements that drive each choice.',
        'Understand data validation, feature consistency, training-serving skew and reproducible datasets.',
        'Be ready to discuss orchestration, retries, idempotency and backfills in production pipelines.',
        'Know when a feature store is useful and when it adds unnecessary operational complexity.',
      ],
    },
    {
      phase: 'Phase 2',
      title: 'Experimentation, CI/CD & Deployment',
      items: [
        'Track experiments with parameters, metrics, artifacts, code version and data lineage.',
        'Explain model registries, promotion stages and how you decide whether a model is ready for production.',
        'Know unit tests, data tests, model tests and integration tests for an ML delivery pipeline.',
        'Understand canary releases, shadow deployments, blue-green deployment and rollback strategies.',
        'Be able to discuss containers, infrastructure configuration and environment reproducibility without tying the answer to one cloud.',
      ],
    },
    {
      phase: 'Phase 3',
      title: 'Monitoring, Drift & Reliability',
      items: [
        'Separate system monitoring from data-quality monitoring and model-performance monitoring.',
        'Know data drift, concept drift and model decay and why they require different responses.',
        'Discuss latency, throughput, error rates, cost, feature availability and prediction-quality signals.',
        'Explain alert thresholds, dashboards, incident response and when automated retraining is unsafe.',
        'Prepare an example where the model is technically healthy but the business KPI still degrades.',
      ],
    },
    {
      phase: 'Phase 4',
      title: 'ML System Design Interviews',
      items: [
        'Clarify scale, latency, freshness, availability, privacy and business metrics before drawing architecture.',
        'Design the offline training path and online serving path separately, then connect them through shared data contracts.',
        'Discuss model choice only after defining constraints; simpler models often win when latency or explainability matters.',
        'Include monitoring, feedback loops, retraining triggers, rollback and failure handling in the design.',
        'Practise systems such as recommendations, fraud detection, ranking, forecasting and LLM/RAG services.',
      ],
    },
  ];

  return (
    <div className="space-y-8">
      <p className="text-xl text-slate-600 leading-relaxed">
        AI Engineering and MLOps interviews test whether you can move beyond a notebook and design reliable systems. Prepare to connect data, training, deployment, monitoring and operational trade-offs.
      </p>

      {phases.map((phase) => (
        <section key={phase.phase} className="border-l-4 border-indigo-500 bg-white rounded-r-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full">{phase.phase}</span>
            <h2 className="font-bold text-slate-900 text-xl">{phase.title}</h2>
          </div>
          <ul className="space-y-2">
            {phase.items.map((item, index) => (
              <li key={index} className="flex items-start gap-2 text-slate-700 text-sm leading-relaxed">
                <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <InterviewPractice
        title={"Would you roll back a model before labels arrive?"}
        question={"A new classifier receives 10% of requests. Its positive prediction rate jumps from 4% to 12%. True outcomes arrive a week later. What can you decide in the next ten minutes?"}
        reasoning={[
          "I would first confirm what the two percentages compare. If the canary receives mostly new users and the old system serves returning users, the populations may explain the gap. I want both models to score the same sample in shadow mode, with only one result affecting the customer.",
          "Suppose each model scores the same 1,000 requests. The old model flags 40 and the new one flags 120. That is 80 additional reviews per 1,000 requests, or an eight percentage point increase. It is not evidence that accuracy fell. If reviewers can handle only 60 cases, it is enough evidence to halt expansion.",
          "I would compare missing values, feature ranges, category mappings and timestamps by model version. For one disagreeing request, I would reconstruct its inputs at decision time and compare the online transformation with the training pipeline. A new default value replacing a missing income field could shift scores even if the model weights were unchanged.",
          "If the review queue is already at risk, I would return traffic to the known working model and its compatible preprocessing version. I would preserve the affected request IDs, version identifiers and aggregate diagnostics according to the retention policy. Once the labels arrive I can compare error rates on the same cohort and check whether the rollback addressed the actual cause."
        ]}
        followUp={"What evidence would justify resuming the rollout?"}
        answer={"Reproduce the incident on a fixed sample, correct the transformation and confirm that the test now passes. Run a small canary again with explicit limits for queue volume, latency and missing inputs. Wait for outcome metrics before declaring the new model more accurate."}
        practice={["/learn/ml-monitoring-drift", "Distinguish operational drift from model quality"]}
      />

      <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-2">Continue with MLOps & production interview scenarios</h3>
        <p className="text-slate-600 text-sm mb-4">
          Use the dedicated interview lesson for production debugging questions, then practise full ML system-design scenarios.
        </p>
        <Link to="/learn/mlops-production-interview" className="inline-flex items-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700">
          MLOps Interview Scenarios →
        </Link>
      </div>
    </div>
  );
}
