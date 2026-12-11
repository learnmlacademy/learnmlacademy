import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Code2,
  Construction,
  Download,
  Hammer,
  Layers3,
  Wrench,
} from 'lucide-react';
import { projectPortfolio, type ProjectPortfolioItem } from '../data/projectPortfolio';
import { getTopicById } from '../data/curriculum';

const projectPreparation = ['what-is-ml', 'python-for-ml', 'supervised-learning-intro'];
const projectLevels = ['All', 'Beginner', 'Intermediate', 'Advanced'] as const;
type ProjectLevelFilter = 'All' | ProjectPortfolioItem['level'];

export function ProjectsPage() {
  const [levelFilter, setLevelFilter] = useState<ProjectLevelFilter>('All');
  const visibleProjects = projectPortfolio.filter(project => levelFilter === 'All' || project.level === levelFilter);
  const firstProject = projectPortfolio.find(project => project.id === 'titanic-survival' && project.status === 'ready');
  useEffect(() => {
    document.title = '12 Machine Learning Projects with Source Code | LearnMLAcademy';
    const description =
      'Build 12 Python machine learning and AI projects with step-by-step handbooks, downloadable source code, datasets, tests, and working applications.';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description);
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://www.learnmlacademy.com/projects';
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="border-b border-violet-200 bg-gradient-to-br from-violet-50 via-white to-sky-100">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-100 px-3 py-1 text-xs font-black tracking-wide text-violet-800">
              <Hammer className="h-4 w-4" aria-hidden="true" />
              HANDS-ON PROJECT HANDBOOKS
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Build projects you have actually heard of
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">
              These are not short demo notebooks. Each handbook is designed to take you from an empty folder to a working application with exact tools, commands, files, checks, troubleshooting and a final result you can show.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                [String(projectPortfolio.length), 'recognizable projects'],
                ['Step by step', 'open → click → run → check'],
                ['Real tools', 'clearly listed before you start'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl border border-violet-200 bg-white p-4 shadow-sm">
                  <div className="text-xl font-black text-violet-800">{value}</div>
                  <div className="mt-1 text-xs font-semibold text-slate-600">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          <strong>Project naming note:</strong> familiar product names such as Netflix, ChatGPT, Amazon or Perplexity are used only to make the learning goal immediately recognizable. LearnMLAcademy is not affiliated with those companies.
        </div>

        <section aria-labelledby="first-project-heading" className="mb-6 grid gap-4 rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-5 sm:p-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-violet-800">Start here</p>
            <h2 id="first-project-heading" className="mt-2 text-xl font-black text-slate-950">Building your first ML project?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">Try the Titanic prediction handbook after learning the basics. You will work through a classification problem and build a small prediction application. Follow its dataset instructions and execution requirements.</p>
            {firstProject && <Link to={`/projects/${firstProject.id}`} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-violet-700 px-4 py-2 text-sm font-bold text-white hover:bg-violet-800">Start: {firstProject.shortTitle} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
          </div>
          <div className="rounded-xl border border-violet-100 bg-white p-4">
            <p className="font-bold text-slate-900">New to Python or machine learning?</p>
            <p className="mt-1 text-sm text-slate-700">These introductory lessons can help you prepare. They are starting points, not an exhaustive prerequisite list.</p>
            <ul className="mt-3 space-y-2">
              {projectPreparation.map(id => {
                const topic = getTopicById(id);
                return topic ? <li key={id}><Link to={`/learn/${id}`} className="inline-flex min-h-9 items-center gap-2 text-sm font-semibold text-violet-800 hover:underline"><BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />{topic.subtopic.title}</Link></li> : null;
              })}
            </ul>
            <Link to="/curriculum" className="mt-2 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-violet-800 hover:underline">Browse full curriculum <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </section>

        <section aria-labelledby="project-learning-path" className="mb-6 rounded-2xl border border-indigo-200 bg-white p-5 sm:p-6">
          <h2 id="project-learning-path" className="text-xl font-black text-slate-950">Your project learning journey</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">New to AI? Follow the suggested sequence. Start with each project's beginner concept lab, work through the calculations, then use the original handbook to build and test the application. You can also choose any project independently.</p>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['Machine learning foundations',['titanic-survival','house-price','customer-segmentation']],
              ['Applied machine learning',['credit-card-fraud','retail-forecasting','movie-recommender']],
              ['NLP and deep learning',['disaster-tweets','digit-recognizer']],
              ['Generative AI and RAG',['ai-content-creator','pdf-rag']],
              ['Research workflows and MLOps',['ai-research-assistant','model-to-production']],
            ].map(([stage,ids],index)=><li key={index} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-bold text-indigo-900">{index+1}. {stage}</p>
              <ul className="mt-2 space-y-2">{(ids as string[]).map(id=>{
                const project=projectPortfolio.find(p=>p.id===id);
                return project ? <li key={id}><a href={'/projects/'+id+'#project-concept-lab'} className="text-sm font-semibold text-indigo-700 underline underline-offset-2">{project.title}</a></li> : null;
              })}</ul>
            </li>)}
          </ol>
        </section>
        <section data-portfolio-guide aria-labelledby="portfolio-guide-heading" className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 id="portfolio-guide-heading" className="text-xl font-black text-slate-950">Machine learning projects with Python source code</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Choose a project based on the skill you want to demonstrate. Each handbook includes its source ZIP and instructions for obtaining the required data. Some datasets need a separate account or download; optional hosted AI services may have their own charges.</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[
              {title: "First prediction model", text: "Practice cleaning data, separating training and test examples, and explaining prediction errors.", ids: ["titanic-survival", "house-price"]},
              {title: "Real-world data and evaluation", text: "Show that you can handle rare events or time-ordered data, and justify an evaluation metric or baseline.", ids: ["credit-card-fraud", "retail-forecasting"]},
              {title: "AI applications and deployment", text: "Demonstrate evidence-based document answers or serve a trained model with validation and tests.", ids: ["pdf-rag", "model-to-production"]},
            ].map(group => (
              <div key={group.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="font-bold text-slate-900">{group.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{group.text}</p>
                <ul className="mt-3 space-y-2">{group.ids.map(id => {
                  const project = projectPortfolio.find(item => item.id === id);
                  return project ? <li key={id}><Link to={`/projects/${id}`} className="text-sm font-semibold text-indigo-700 underline underline-offset-2">{project.shortTitle}</Link></li> : null;
                })}</ul>
              </div>
            ))}
          </div>
          <h3 className="mt-5 font-bold text-slate-900">How to make a project your own</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">After reproducing a handbook, change one meaningful part of the experiment and compare results on appropriate evaluation data. Record the dataset source, setup commands, baseline, chosen metric, results, limitations and tests in your own README. Share your original work and credit any reused sources; do not publish restricted datasets or API credentials.</p>
        </section>
        <section aria-label="Filter project handbooks" className="mb-5 rounded-2xl border border-slate-200 bg-white p-4">
          <p className="font-bold text-slate-900">Find a project at your level</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {projectLevels.map(level => (
              <button key={level} type="button" aria-pressed={levelFilter === level} onClick={() => setLevelFilter(level)} className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-700 ${levelFilter === level ? "border-violet-700 bg-violet-700 text-white" : "border-slate-200 bg-white text-slate-800 hover:border-violet-500"}`}>
                {level} ({level === "All" ? projectPortfolio.length : projectPortfolio.filter(project => project.level === level).length})
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-600" role="status">Showing {visibleProjects.length} of {projectPortfolio.length} handbooks</p>
        </section>
        <div className="grid gap-5 lg:grid-cols-2">
          {visibleProjects.map(project => (
            <article key={project.id} className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 bg-gradient-to-br from-white to-indigo-50/50 p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-black text-white">
                    PROJECT {projectPortfolio.findIndex(item => item.id === project.id) + 1}
                  </span>
                  <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-[11px] font-bold text-indigo-800">
                    {project.level}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                    <Clock3 className="h-3 w-3" aria-hidden="true" />
                    {project.buildTime}
                  </span>
                  {project.status === 'ready' ? (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-black text-emerald-800">
                      HANDBOOK V1 READY
                    </span>
                  ) : (
                    <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-black text-amber-900">
                      BUILDING NEXT
                    </span>
                  )}
                </div>
                <h2 className="mt-4 text-xl font-black leading-snug text-slate-950 sm:text-2xl">{project.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{project.description}</p>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-2 text-sm font-black text-slate-900">
                    <Construction className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                    What the student builds
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{project.build}</p>
                </div>

                <div className="mt-5">
                  <div className="flex items-center gap-2 text-sm font-black text-slate-900">
                    <Wrench className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                    Tools You Will Use
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {project.tools.map(tool => (
                      <span key={tool} className="rounded-lg border border-indigo-100 bg-indigo-50 px-2.5 py-1.5 text-xs font-bold text-indigo-800">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex items-center gap-2 text-sm font-black text-slate-900">
                    <Layers3 className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                    {project.topics ? 'Topics Covered' : 'Chapters covered'}
                  </div>
                  <p className="mt-2 text-xs leading-5 text-slate-500">{(project.topics ?? project.chapters).join(' · ')}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {project.status === 'ready' ? (
                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-black text-white transition hover:bg-indigo-700"
                    >
                      Start the handbook
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : (
                    <div className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-500">
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      Full handbook will follow the Titanic template
                    </div>
                  )}
                  {project.status === 'ready' && (
                    <a href={`/project-starters/${project.id}.zip`} download={`${project.id}-starter.zip`}
                       className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 text-sm font-bold text-indigo-900 hover:bg-indigo-100">
                      <Download className="h-4 w-4" aria-hidden="true" />
                      Download source ZIP
                    </a>
                  )}
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-500">Starter ZIP contains real source and tests, not models or data. Open its START_HERE.txt first.</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-black text-emerald-950">The handbook standard</h2>
              <p className="mt-1 text-sm leading-6 text-emerald-900">
                Every finished project will include environment setup, exact folder structure, commands to run, complete code, expected outputs, checkpoints, common errors, final application, deployment guidance, interview questions and real screenshots captured from the actual tools used.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
