# LearnMLAcademy search and discovery release

14 December 2026 · [Baseline 11ab472](https://github.com/learnmlacademy/learnmlacademy/commit/11ab472821586868a9ad3ed71e7f3b2ab78ca8ad) · [Implementation 75c12d7](https://github.com/learnmlacademy/learnmlacademy/commit/75c12d75bf70b879f1562c1ed8c2c80cdf02f9cc) · [PR #177](https://github.com/learnmlacademy/learnmlacademy/pull/177)

[Page audit CSV](seo-page-audit.csv) records the final title, description, H1, H2 and H3 counts, canonical URL, robots directive and change flags for every sitemap entry. The heading tests separately check the rendered H1–H6 hierarchy. The inventory comes from the curriculum, portfolio, blog registry, routes and production HTML.

## 17 December 2026 · Visible lesson video previews

[PR #192](https://github.com/learnmlacademy/learnmlacademy/pull/192) · [Player update d45008a](https://github.com/learnmlacademy/learnmlacademy/commit/d45008a4a1bac6ab991092efc94ebcc7bdce71e2) · [Merge 8f4b5fb](https://github.com/learnmlacademy/learnmlacademy/commit/8f4b5fbfff1a95cc4a10c77ef0acf311f2fb0e62) · [Deployment](https://vercel.com/machinelearningacademy83-3506s-projects/learnmlacademy/7cd3AhT9jcG9DxX8RRL6MSUBeeVH)

The earlier lesson layout displayed a list of controls until someone selected a video. All 23 mapped lessons now show a large inline poster and play button below the introduction on first render. Selecting any of the 34 videos loads the privacy-enhanced player in the same space. Closing it restores the preview. The seven multipart lessons keep their numbered controls. The other 144 lessons have no video element.

The build requests each first video's original thumbnail from YouTube and serves it from the LearnMLAcademy site. If unavailable, it generates a cover with the lesson title. The development server uses those covers. The production check found 23 original thumbnails and 0 generated covers. All 167 live lesson documents matched the author's video mapping. The sitemap matched the local build.

All six GitHub workflows and Vercel preview passed. TypeScript, build, discovery, 192 exact preservation comparisons, nine approved source-pinned corrections and 48 preservation guardrails passed. Local Chromium exercised all 34 selections at 360 and 1440 px with isolated frames. Selenium tested visible image loading, activating the preview, switching between three parts, stable height and closing with Enter at 390 and 1440 px. On production, Chromium decoded all 23 thumbnails and made no YouTube requests until selection. Selecting the EDA preview loaded the first video’s correct title and duration. The test network blocked the media stream, so continuous playback remains unverified.

Mobile Lighthouse lab results with the generated covers are below. None of the three initial loads contacted YouTube. These measurements do not establish field performance or ranking changes.

| Lesson | Performance | Accessibility | Best practices | SEO | CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| /learn/what-is-ml | 94 | 100 | 100 | 100 | 0.001 |
| /learn/eda | 88 | 100 | 100 | 100 | 0.000 |
| /learn/linear-regression | 78 | 100 | 100 | 100 | 0.000 |

Files changed were `src/components/lesson/LessonVideos.tsx`, `scripts/video-posters.ts`, `vite.config.ts`, `scripts/verify-discovery.mjs`, `scripts/browser_smoke.py` and this report. The order of the entries in `src/data/lessonVideos.json` controls the preview and part sequence.

## 16 December 2026 · Lesson videos

[PR #190](https://github.com/learnmlacademy/learnmlacademy/pull/190) · [Video mapping and player](https://github.com/learnmlacademy/learnmlacademy/commit/865a56f03fe966eb04daed2ec34a9cd359bab0dc) · [Accessibility fixes](https://github.com/learnmlacademy/learnmlacademy/commit/ccc783001b84ba37aa7589497ba68d9c5e3c6284) · [Merge 4146e16](https://github.com/learnmlacademy/learnmlacademy/commit/4146e169f1baab368b36c1ba22a96cc5b9875265) · [Deployment](https://vercel.com/machinelearningacademy83-3506s-projects/learnmlacademy/9dGgqyiHExxdPEspk2mFSnZHny2u)

| Coverage | Before | After |
| --- | ---: | ---: |
| Lessons with a YouTube player | 0 | 23 |
| Unique video links | 0 | 34 |
| Multipart lessons | 0 | 7 |
| Indexable routes | 201 | 201 |

The author supplied a workbook and a matching list of links. All 34 public oEmbed records matched the LearnMLAcademy channel, the video ID and the lesson topic. All 34 privacy-enhanced embed documents responded. EDA's third video omits the part number in its YouTube title. The workbook and the author's list both place it third.

- [Reinforcement learning](https://www.learnmlacademy.com/learn/reinforcement-learning-intro), [EDA](https://www.learnmlacademy.com/learn/eda), encoding categorical data and feature engineering each have three parts.
- Bias–variance, data visualization and linear regression each have two parts.
- Sixteen lessons have one video. The 144 other lessons have no player.

Prerendered HTML contains a YouTube watch link for every part. Selecting a part loads one privacy-enhanced player. Switching parts replaces it, and closing it or leaving the lesson removes it. The site allows frames only from www.youtube-nocookie.com. The privacy notice describes the connection. The 23 changed lessons received revision dates in the sitemap, visible byline area and lesson schema. No video publication dates were inferred.

**Verification**

- TypeScript, the full build, 201 prerendered routes, 192 exact preservation checks, nine source-pinned lesson corrections and all 48 preservation guardrails passed. The six GitHub workflows and Vercel preview passed on the final PR commit.
- At 360 and 1440 px, Chromium tested every mapped control against the workbook order using isolated frames. It verified one player at a time, removal on keyboard close and reset on lesson navigation. Selenium also checked EDA at two widths. The real player loaded the expected EDA title and duration. The test network blocked streaming from Google’s media hosts, so continuous playback remains unverified.
- Lighthouse identified a video button name mismatch and existing unlabeled slope and intercept controls on Linear Regression. The corrected pages scored 100 for accessibility, best practices and SEO. Mobile lab performance was 79 for What is Machine Learning, 92 for EDA and 75 for Linear Regression. None requested YouTube resources on initial load.
- The production sitemap matched the build. All 167 live lesson documents were checked against the supplied mapping, including 34 ordered video links across 23 lessons and 144 lessons without videos. These results do not establish indexing or ranking changes.

**Maintenance**

Use the lesson URL slug as the key in `src/data/lessonVideos.json`. Keep each part in viewing order, with one YouTube ID and a short label that describes the topic. Verify the owner, title and order against the supplied URLs. Update only the affected revision dates. No workbook or sharing parameters belong in the published mapping.

**Files changed**

- `public/sitemap.xml`
- `scripts/browser_smoke.py`
- `scripts/verify-discovery.mjs`
- `src/components/interactive/EquationExplorer.tsx`
- `src/components/lesson/LessonHeader.tsx`
- `src/components/lesson/LessonVideos.tsx`
- `src/data/lessonVideos.json`
- `src/pages/legal/PrivacyPolicyPage.tsx`
- `src/utils/revisionDates.ts`
- `tests/run-seo-schema-checks.ts`
- `vercel.json`
- `docs/SEO-DEVELOPMENT.md`

## 16 December 2026 · Authorship, revisions and browser security

[PR #188](https://github.com/learnmlacademy/learnmlacademy/pull/188) · [Implementation f7f8b6f](https://github.com/learnmlacademy/learnmlacademy/commit/f7f8b6fa07d48984b24e862a16bb49b18b37068a) · [Merge 7437a99](https://github.com/learnmlacademy/learnmlacademy/commit/7437a994024d8daf6defee8e5d7e15fd007bfb3d) · [Vercel deployment](https://vercel.com/machinelearningacademy83-3506s-projects/learnmlacademy/Gf78cvFUXXBtyJvhYyqYJnDVPA6Q)

| Check | Baseline 5407aaa | Release |
| --- | --- | --- |
| Visible personal byline and matching Person author | 0 | 167 lessons and 11 posts |
| Sitemap entries with verified lastmod | 49 of 201 | 164 of 201 |
| Latest verified revision | 16 October | 16 December |
| Main document policy | Report only, inline scripts allowed | Enforced, inline scripts and event handlers blocked |
| Incorrect project source folders in llms-full.txt | 3 | 0 |
| Real parameterized Python lessons | 5 | 5, now checked during prerender verification |

The owner confirmed that Prateek Sharan wrote the lessons and blog posts. Each byline links to his About profile. LearnMLAcademy remains the publisher. The project handbooks retain organization credit. The original biography is intact. The homepage now describes interactive Python labs. Titanic shows 19 guided steps with saved checkpoints, based on its numbered sections. No completion time was estimated.

Revision evidence comes from first-parent merges into main. The registry cites lesson commits, including the 49 browser lab additions on 8 December, subsequent worked examples and corrections, and section links added to Apriori, scikit-learn and interview strategy in #182. The 12 handbook walkthroughs changed in #163–165. Seven posts gained worked examples or a revised RAG pipeline in #184. The generator uses those 145 lesson, 12 handbook and seven post dates in the sitemap and article schema. It leaves 37 URLs without a revision date, including the separate semantic RAG extension. Blog publication dates are preserved. A sitewide byline or build alone does not change a revision date.

The site policy allows element-level style attributes for React diagrams and charts. The 404 stylesheet is external. The Python worker retains its separate jsDelivr and WebAssembly policy. Five lessons use the legacy wrapper with real execution enabled. Chromium ran both local and production versions of gradient descent, linear regression, logistic regression, decision trees and KNN and returned actual Python output for each. No simulated exercise required migration.

### Release verification

- TypeScript, production build, 201 prerendered routes, 17 modules, 80 quizzes, heading hierarchy, all 12 project mini-labs and the full quality suite passed. The preservation suite passed 192 exact comparisons, nine approved source-pinned corrections and all 48 guardrail tests. The first run flagged a rewritten About paragraph. The original was restored and the confirmed attribution was added separately.
- Local Chromium checked 201 URLs at 375 px with one H1, correct bylines, no main-content overflow, no page exceptions and no CSP violations. The Google Analytics script loaded after consent. The test intercepted the measurement request locally.
- All 16 GitHub workflows and the Vercel preview passed before merge. On production, 201 raw HTML pages matched the built metadata, author links, revision labels, schema and CSP. All 60 redirects, six supporting files including the sitemap and worker, and one missing-page 404 passed. Both formerly disputed lesson URLs still serve their own content.

Local mobile Lighthouse 13.8.0 measured one run per URL. Each scored 100 for accessibility, best practices and SEO with zero measured layout shift. Gradient descent had the highest total blocking time. These lab results vary by machine and load.

| Route | Performance | Largest contentful paint | Total blocking time |
| --- | ---: | ---: | ---: |
| / | 85 | 0.92 s | 590 ms |
| /learn/gradient-descent | 78 | 0.93 s | 970 ms |
| /blog/what-is-rag | 98 | 1.03 s | 160 ms |
| /projects/titanic-survival | 95 | 1.07 s | 250 ms |

### Scope and open items

Ten PDF handbooks remain tracked in the public repository. The newsletter function depends on them. A private storage migration requires a configured private destination, a tested download path and a separate decision about historical copies. Removing current files would break downloads and leave earlier copies accessible. YouTube work was deferred at this stage and resumed in PR #190.

The connected Vercel account could not access the deployment configuration, so production Redis configuration is unverified. The public site checks establish current delivery. They cannot establish Google's crawl date, index verdict, ranking gains or field Core Web Vitals. The last available Search Console comparison predates this release.

### Changed files

- `public/404.css`
- `public/404.html`
- `public/llms-full.txt`
- `public/sitemap.xml`
- `scripts/browser_smoke.py`
- `scripts/generate-seo-assets.ts`
- `scripts/verify-discovery.mjs`
- `scripts/verify-prerender.mjs`
- `src/components/lesson/LessonHeader.tsx`
- `src/data/projectPortfolio.ts`
- `src/pages/AboutPage.tsx`
- `src/pages/BlogPostPage.tsx`
- `src/pages/HomePage.tsx`
- `src/utils/pageMetadata.ts`
- `src/utils/revisionDates.ts`
- `src/utils/seo.ts`
- `tests/run-seo-schema-checks.ts`
- `vercel.json`
- `vite.config.ts`
- `docs/SEO-DEVELOPMENT.md`

## 16 December 2026 GitHub project distribution

[Project files and changes](https://github.com/learnmlacademy/learnmlacademy/commit/6ff4d221be6079dbef35a340a07df4ef65023342) · [PR #186](https://github.com/learnmlacademy/learnmlacademy/pull/186) · [Project downloads](../README.md#four-standalone-python-projects) · [Practice guides](../README.md#practice-guides)

[Release projects-2026-12-16](https://github.com/learnmlacademy/learnmlacademy/releases/tag/projects-2026-12-16) points to the validated [merge bb24e7c](https://github.com/learnmlacademy/learnmlacademy/commit/bb24e7c9e51708d88ce9c1b3a6c5fbf3974fe69b). The PR passed preservation, dependency audit, Lighthouse and Vercel preview checks. Public checks verified all 29 linked resources and source files on main, including byte comparisons for all eight packages and the checksum list. The GitHub release, repository landing page and all five rendered guides returned HTTP 200 without authentication.

The [Vercel deployment](https://vercel.com/machinelearningacademy83-3506s-projects/learnmlacademy/DbJhJpHYT4JPoGmgNdugyEGKuXhi) passed all eight follow-up checks covering the homepage, project index, four handbooks, sitemap and an unknown lesson. No application routes changed.

The distribution scope is the existing LearnMLAcademy GitHub repository. GitHub integration permissions prevented creating new hosted repositories, editing the repository description and setting topics. The release upload endpoint declined binary uploads, so the files live in a versioned directory under Git. Each project has an independent single-commit Git bundle and an equivalent ZIP. The main website history and private Search Console data are excluded from the downloads. No third-party posting or paid services are involved.

- Added a root README with three browser experiments and links to the corresponding handbooks. Five guides under `docs/practice/` cover stale agent memory, MCP access checks, RAG diagnosis, model rollback and fraud thresholds under a review limit.
- `scripts/package-project-release.py` prepares new exports in a fresh directory. `downloads/projects-2026-12-16/` contains eight downloads and their SHA-256 checksums. The ignore exception applies only to bundles in this directory.
- Five checks in `tests/test_seo_tools.py` passed. Every ZIP and Git clone matched the tested project files. Fresh clones passed 82 Python tests across four projects. The FastAPI suite still emitted one Starlette test client deprecation warning.
- Search Console had finalized data through 14 December when checked. A single private review is scheduled for 31 December to compare 21–27 December with 7–13 December. The review should separate ranking movements from changes in query mix. No ranking improvement or new referring domain is assumed.

## 16 December 2026 editorial and distribution follow-up

[PR #184](https://github.com/learnmlacademy/learnmlacademy/pull/184) · [Implementation and changed files](https://github.com/learnmlacademy/learnmlacademy/commit/24b01e3dd02f5e724126799a39c7c70f3090423d) · [Merge ad76fc7](https://github.com/learnmlacademy/learnmlacademy/commit/ad76fc7bf978bebeb663ed71f8b3ffb160f960b1)

### Findings and decisions

- The sales forecasting and interview preparation strategy URLs both had complete, self-canonical lessons in production. Redirecting them would remove valid pages. An invented path served HTTP 404 and noindex.
- The Python RAG article and curriculum lesson had different uses. No overlapping queries were found in the available Search Console sample. Some queries are withheld, so the evidence cannot exclude overlap in the future. Preserve both URLs and link between them. The lesson teaches concepts and the article now emphasizes implementation and testing.
- Corrected five older title and description pairs and the Open Graph site name that prerendering had restored on 191 pages. Updated consent, disclosure, contact and privacy copy. Removed an unsupported collective byline. The linked publisher is LearnMLAcademy. The verified founder is identified separately in visible links and publisher schema. No personal authorship or publication date was inferred for a lesson.
- Six interview guides now include a new decision scenario, a worked answer, an expandable follow-up and a related practice link. Examples cover fraud review capacity, loss versus accuracy, image fine-tuning, retrieval failures, booking timeouts and model rollback. Their titles and descriptions identify the exercise. All 11 reading estimates now come from rendered articles at 200 words per minute including code. The six guides changed from 14–15 minutes to four minutes each. Practice takes additional time.
- Replaced obsolete RAG imports and the sample contact address. A day-60 cutoff answers a day-90 question. The unsupported parking question demonstrates abstention. The three printed outputs were reproduced from the prerendered Python cells using Python 3.12, LangChain components and FAISS. The optional generation path was tested with a simulated chat model. No paid service was called.
- The Agent Memory caption had been repeated in a screen-reader description. The description now explains the diagram separately. The visible caption remains intact.

### Verification

All 14 PR workflows and the Vercel preview passed. The local TypeScript check, production build, 201-page discovery scan, quality suite, preservation checks and 48 preservation test cases passed. The manifest stayed unchanged. The editorial migration pins six exact text replacements and seven example hashes. Deleting each replacement in a separate local test caused 13 of 13 failures as expected.

The refreshed [page audit](seo-page-audit.csv) retains 201 canonical URLs, 167 lessons, 17 modules and 12 handbooks. The link check reached every URL and verified 475 fragment targets. A 375 px Chromium pass found no title, description or canonical mismatch and no horizontal page overflow. A separate 360 px pass checked all 11 articles and keyboard interaction on the six exercises.

| Local mobile Lighthouse sample | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Agentic AI interview guide | 93 | 100 | 100 | 100 |
| RAG Python article | 97 | 100 | 100 | 100 |
| Agent Memory | 91 | 100 | 100 | 100 |

These are lab samples. Field Core Web Vitals, backlink totals and ranking gains remain unverified.

Vercel [deployed the merge](https://vercel.com/machinelearningacademy83-3506s-projects/learnmlacademy/42R6d9bJPRoxRxt1dvszf1CXnDch). All 266 production checks passed. The 201 HTML pages matched the release build for titles, descriptions, canonicals, H1s, robots tags, article schema, Open Graph site names and study path labels. All 60 redirects reached their declared targets. The sitemap, robots.txt and both llms files matched. An unknown lesson returned 404 and noindex. The independent production smoke test found 201 unique titles and verified 12 project handbooks and 12 ZIP downloads. All 11 articles passed the 360 px interaction checks again on the public site.

### Weekly comparison and project exports

[Tool changes 14ff53e](https://github.com/learnmlacademy/learnmlacademy/commit/14ff53e4a451d29081d4edffaff78a5ecff43f6c) · [PR #185](https://github.com/learnmlacademy/learnmlacademy/pull/185) · `scripts/compare-search-weeks.py`, `scripts/export-standalone-projects.py`, `tests/test_seo_tools.py`

The latest finalized Search Console date at review was 14 December, before this release. The two complete weeks ending 6 and 13 December show that project impressions fell while average position improved. Query mix can change both numbers. Check repeated page and query pairs during the first full week of 21–27 December once finalized, then compare longer windows. Track CTR for positions 4–20 and visibility for positions 15–35 separately. Keep site data and keyword exports private.

The comparison script accepts two English Search Console page CSVs covering the same filters and duration. It computes CTR from totals and weights position by impressions. Missing groups stay blank. The export script checks the source ZIP hashes and writes independent project folders with diagrams and links to the matching handbook. It requires a new output directory. These commands run from the repository root.

```sh
python3 scripts/compare-search-weeks.py ../previous/Pages.csv ../latest/Pages.csv
python3 scripts/export-standalone-projects.py ../standalone-projects
python3 tests/test_seo_tools.py
```

Three offline tool tests passed. The comparison reproduced the seven weekly group totals from 194 and 178 page rows. Each starter ran in a separate environment. PDF RAG passed 10 tests, research passed 12, content creation passed 14 and model serving passed 46. A Starlette test client dependency emitted a deprecation warning. The three Streamlit demos produced results in mobile Chromium. FastAPI served valid predictions and rejected invalid input over local HTTP after version switching. Docker was outside this verification.

At the end of [the tooling merge](https://github.com/learnmlacademy/learnmlacademy/commit/fd4dcb97c587da3a43c8ce39a22e9da79566a1d4) the drafts were private. The GitHub distribution update above records their subsequent publication. YouTube mapping remains deferred. No recurring background job was created.

## 15 December 2026 search follow-up

[PR #182](https://github.com/learnmlacademy/learnmlacademy/pull/182) · [Section navigation 7a52506](https://github.com/learnmlacademy/learnmlacademy/commit/7a52506240662dedc23c6c775044cc4ef3c70f1e) · [Scroll timing d7d23a0](https://github.com/learnmlacademy/learnmlacademy/commit/d7d23a0b77e07e78f473c04d8521022513813071) · [Progress restoration 5145102](https://github.com/learnmlacademy/learnmlacademy/commit/51451025a1c5c5992b401900812a146171fd7aa2)

### Search evidence

Windsor.ai returned finalized Google Search Console data through 13 December. The fresh-data option also returned provisional results for 14 December and part of 15 December. The initial releases on these dates leave no complete finalized day for measuring a ranking change. No gains are attributed to the releases.

Comparing the two preceding complete weeks, 30 November–6 December and 7–13 December, impressions increased and average position improved while clicks and CTR declined. The query mix changed substantially. Scikit-learn tutorials, the Apriori algorithm and improving ML skills were visible in the 4–20 position band with no recorded clicks on their respective lessons during the latest complete week. Recent traffic counts and raw query exports stay private.

The three lessons already covered the requested tasks. Their section links lost their position when opened directly. With a 375 px viewport the first scikit-learn workflow began about 4,457 px below the top and runnable examples began about 20,654 px down. The revised headers keep the original goals and add nine links to the existing lesson sections. The links use stable heading IDs in the static HTML, and the lesson restores focus after a direct visit. Titles, descriptions, canonicals and lesson text remain unchanged.

### Page stability and tests

A Lighthouse sample on the interview strategy page exposed an intermittent footer shift. On a cold load, restoring saved progress could replace the prerendered article with a loading screen. React now treats progress restoration as a transition so it can keep the article visible. A new browser check confirms that a returning learner sees saved completion without the page loading screen.

| Measurement | Before | After |
| --- | ---: | ---: |
| Valid internal fragment targets | 465 | 474 |
| Visits showing the footer briefly at the top of the lesson | 8 of 9 | 0 of 9 |
| Median layout shift in the same local stress test | 0.603 | 0.016 |

The stress test used Chromium at 412 × 820 px with cache disabled and 4× CPU slowdown. It measured three visits to each lesson immediately before and after the progress change. The browser recorded layout shifts without recent input during the initial 2.6 seconds after load. Field Core Web Vitals remain unverified.

Local mobile Lighthouse 13.8.0 on the final build scored 86 for scikit-learn, 92 for Apriori and 94 for interview preparation. CLS was 0, 0.010 and 0.010 respectively. All three scored 100 for accessibility, best practices and SEO. These are individual lab runs.

TypeScript, production build, discovery, prerender and preservation passed with the existing 192 exact comparisons, nine approved lesson checks and 48 preservation cases. Selenium verified navigation, saved progress, plots and quiz feedback at 390 and 1,440 px. The shared section tests check both heading focus and the fragment-free canonical. An intermittent Apriori scroll issue appeared after the progress change. Restoring the section after the table of contents mounted kept the Python heading in view on 10 consecutive mobile reloads.

### Verification on main

[PR #182](https://github.com/learnmlacademy/learnmlacademy/pull/182) merged as [3b8b483](https://github.com/learnmlacademy/learnmlacademy/commit/3b8b48313efc2be669b5cee693333c248d251503) after the Vercel preview and all six workflows passed, including [browser QA](https://github.com/learnmlacademy/learnmlacademy/actions/runs/49585659244), [content preservation](https://github.com/learnmlacademy/learnmlacademy/actions/runs/49585659245) and [Lighthouse](https://github.com/learnmlacademy/learnmlacademy/actions/runs/49585659412). The local 375 px browser sweep of 201 canonical pages found no title, description or canonical mismatch, no horizontal overflow and no browser exception.

The [production deployment](https://vercel.com/machinelearningacademy83-3506s-projects/learnmlacademy/bwMxMRMc4ayqTQP3jUafdDadyWrn) was checked starting at 16:29 UTC on 15 December. All nine shortcuts and their unique H2 targets matched the release HTML. Live Chromium followed each link with the keyboard and reloaded it at 375 and 1,366 px. All 36 checks passed for URL fragment, canonical, focus, visibility and overflow.

### Measurement plan

Compare 16–22 December with 7–13 December once the full week is finalized. For a longer view compare 16 December–12 January with 16 November–13 December. Exclude both rollout days. Track the same landing page and query together, with separate device and country checks. Compare CTR, clicks and average position alongside impressions to distinguish a change in exposure from a change in response. Search Console does not measure section clicks.

### Changed files

- Lesson navigation and focus — `src/components/lesson/LessonHeader.tsx`, `src/components/lesson/LessonShell.tsx`, `src/components/layout/AppLayout.tsx`
- Heading destinations — `src/content/python/ScikitLearnContent.tsx`, `src/content/unsupervised/AprioriContent.tsx`, `src/content/interview/CareerInterviewContent.tsx`, `src/content/interview/careerInterviewLessonData.ts`
- Progress, verification and report — `src/context/ProgressContext.tsx`, `scripts/browser_smoke.py`, `docs/SEO-DEVELOPMENT.md`

## 15 December 2026 lesson metadata and performance

[PR #180](https://github.com/learnmlacademy/learnmlacademy/pull/180) · [Implementation a561ff6](https://github.com/learnmlacademy/learnmlacademy/commit/a561ff62f3c5cbcb74b8797e1366e28571f1cc8a) · [Baseline 3bd5c8f](https://github.com/learnmlacademy/learnmlacademy/commit/3bd5c8f0052b7c26e43c9cfe0e7ee24aaffda6f1)

### Search coverage

The second pass changed 140 descriptions and 137 titles. The three title assertions for feature selection, pretraining and fine-tuning, and agent evaluation remain intact. All 167 lesson descriptions and 164 lesson titles now differ from the original 11ab472 baseline. The [201-page CSV](seo-page-audit.csv) uses the original 11ab472 comparison for its change flags. All 201 titles, descriptions and self-canonical URLs are unique. No lesson URLs, H1–H6 outlines or indexing directives changed in this pass.

Search Console supplied page and query evidence for a subset of lessons in the 4–20 position band. For other lessons, the rendered examples, learning goals, exercises and headings guided the wording. This avoided implying search demand for topics outside the export.

| Observed gap | How the existing page addresses it |
| --- | --- |
| Feature selection and extraction appeared together in searches | Explain how selecting inputs differs from creating new features with PCA in the description. Preserve the existing comparison heading. |
| Searches for moving averages covered both rolling windows and statistical models | Distinguish smoothing with SMA, WMA and EMA from MA(q). The exponential smoothing page names Holt, Holt-Winters and the Python example. |
| General questions about neural networks and data visualization | Describe the prediction path from inputs to errors and the chart choice for different numbers of variables. |
| Readers comparing learning methods | Separate batch and online training from the decision between batch and online inference. Distinguish bias and variance from their effects on fit. |
| Generic lab descriptions repeated activities from unrelated lessons | Name the actual calculation, model decision or practice task, including attention weights, retrieval checks, risk controls and deployment choices. |
| Project and interview titles did not indicate the task or extent of practice | Describe a specific outcome, such as a six-month retail forecast. Use exercise counts only where the existing lesson lists them. |

No additional landing pages were needed. A query about managed training services does not establish that the academy offers those services. The relevant lesson continues to teach SFT, preference feedback and LoRA. Reassess the feature selection title after enough post-release data accumulates, before changing any title contract.

### Loading and preservation

A lesson previously requested a 399,851-byte JavaScript question bank. Vite now emits 167 independently cached quiz modules of 1,468–4,027 bytes each. The shared quiz interface loads the current module on direct visits and after in-app navigation. The app uses the complete metadata registry without sending a second copy of the legacy descriptions.

Generative AI, LLM and agent tutorial data now load by subject. Fourteen Generative AI charts reserve their existing height and request the plotting code within 600 px of the viewport. Chart headings and explanations remain in the static HTML. The original JS budget caught a 486 KiB combined module during development. Separating the subject datasets brought the largest module to 406 KiB under the unchanged 480 KiB limit.

- Local TypeScript, production build, prerender, sitemap and discovery checks, project checks and quality tests passed. All 201 pages were reachable, with 8,568 internal page links, 17 module anchors, 14 study paths and 60 redirects. Heading checks found no violations.
- The preservation suite passed 192 exact comparisons, nine source-pinned lesson checks and all 48 test cases. Independent comparisons with the last deployed build found identical article text, quiz text and heading markup on 167/167 lessons.
- The build now loads each emitted quiz and compares the complete result, including answers and explanations, with the reviewed source. Desktop and mobile Selenium checks exercise the deferred plot, client navigation and answer feedback.
- At 375 px, Chromium visited all 201 pages after hydration. There were zero title, description or canonical mismatches with the static HTML, zero browser exceptions and zero horizontal overflow.
- A separate browser test covered all 14 deferred plots at 375 and 1,366 px. In all 28 visits the expected quiz loaded, the plot appeared on scroll, its reserved height held, and submitting an answer produced feedback.

### Mobile Lighthouse comparison

Medians of three local runs per build, using Chromium 156, Lighthouse 13.8.0 and Vite preview. The baseline uses the previous responsive production build. Each row compares the same URL before and after the change. Script sizes are decoded JavaScript bytes requested on entry, before scrolling to the chart. The three other Lighthouse categories scored 100 in every run.

| Lesson | JavaScript bytes | Performance | LCP (ms) | Total blocking time (ms) | CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| Generative AI introduction | 2,109,055 → 1,117,723 | 82 → 94 | 919 → 985 | 726 → 283 | 0.001 → 0.001 |
| Deep Learning introduction | 1,183,861 → 799,999 | 91 → 92 | 917 → 912 | 385 → 346 | 0.001 → 0.001 |
| Neural networks | 1,150,748 → 765,525 | 93 → 89 | 914 → 913 | 336 → 433 | 0 → 0 |
| RAG | 1,612,144 → 1,081,868 | 93 → 93 | 915 → 913 | 334 → 334 | 0.005 → 0.005 |

Generative AI used 47% less JavaScript on entry. Its median LCP increased by 66 ms while blocking time fell. The initial neural networks comparison showed higher blocking time despite smaller scripts. The largest tasks involved the page and React work. To check repeatability, six additional paired runs alternated build order for this lesson. Across all nine runs per build the performance median was 90 → 91, with overlapping ranges of 85–94 and 86–95. Median blocking time was 413 → 378 ms and LCP was 916 → 914 ms. The 33% script reduction was consistent. There is no clear score change for this page.

### Release verification

The [first CI browser run](https://github.com/learnmlacademy/learnmlacademy/actions/runs/49487793716) reached the deferred plot and grading checks on desktop and mobile, then timed out in a separate lesson check waiting for an offscreen SVG. The [browser test correction](https://github.com/learnmlacademy/learnmlacademy/commit/677c34bb6ddf0e3aeba958ed885d0c80f3180984) scrolls into the chart and requires a visible SVG with positive width and height in both journeys. Both checks passed locally at 390 and 1,440 px.

[PR #180](https://github.com/learnmlacademy/learnmlacademy/pull/180) merged into main as [b203208](https://github.com/learnmlacademy/learnmlacademy/commit/b2032082b324eb32bb9bb4580948e601fb62d534) after all six workflows and the Vercel preview check passed on [28c91c2](https://github.com/learnmlacademy/learnmlacademy/commit/28c91c29301920ce9a66a06199220ea028334806). This includes the [full browser rerun](https://github.com/learnmlacademy/learnmlacademy/actions/runs/49490494462), [content preservation](https://github.com/learnmlacademy/learnmlacademy/actions/runs/49490494507), [Lighthouse](https://github.com/learnmlacademy/learnmlacademy/actions/runs/49490494591) and [Modern AI browser Python](https://github.com/learnmlacademy/learnmlacademy/actions/runs/49490494490).

Vercel reported a successful [production deployment](https://vercel.com/machinelearningacademy83-3506s-projects/learnmlacademy/8nWxKzBRxAB2ZuGAcv1bzLyEM4K3). Public verification on www.learnmlacademy.com began on 15 December 2026 at 08:03 UTC.

| Public check | Verified result |
| --- | --- |
| Compare title, description, canonical, H1, robots, structured data and study path labels to the release build | All 201 pages returned 200 and matched |
| Sitemap and crawler directives | sitemap.xml and robots.txt returned 200 and matched |
| Aliases and unknown URLs | All 60 returned 308 to the expected destination. A missing lesson returned 404 with noindex |
| Generated text indexes | llms.txt and llms-full.txt matched byte for byte |
| Production smoke test | 201 unique titles, 12 handbooks and 12 starter ZIPs passed |
| Load a lesson, scroll to the plot, answer a quiz and check the explanation | All 14 chart lessons passed in Chromium at 375 and 1,366 px, for 28 live visits |

### Outstanding measurements

- Search Console was available through 12 December at the time of the morning check. The later search follow-up above covers the newly finalized day. The initial deployment was on 14 December. Traffic, CTR, positions and indexing effects after either release cannot yet be established. When complete data is available, compare equal 28-day periods, keeping page, query, country and device consistent. Review the four target URL groups above and the feature selection and forecasting comparisons separately.
- Public PageSpeed returned 429 and the Chrome UX Report service returned 403. GSC Wizard required an active subscription. No paid access was added. Real-user LCP, INP and CLS are unverified. Lab blocking time does not measure field INP.
- Both HTTP and Chromium checks returned 999 for LinkedIn and 503 for the Amazon India product without an affiliate parameter. The destinations remain unconfirmed. All 87 rendered Amazon recommendations retain their disclosure and sponsored link attribute.
- Video matching remains deferred at the owner's request. No new videos or video schema were published.

### Files in the follow-up

- Search copy and generated indexes — `src/utils/lessonMetadata.ts`, `public/llms.txt`, `public/llms-full.txt`
- Quiz loading — `scripts/lesson-quizzes.ts`, `src/lesson-quizzes.d.ts`, `src/components/QuizSection.tsx`, `vite.config.ts`
- Plots — `src/components/diagrams/DeferredChart.tsx`, `src/components/diagrams/GenAIInteractiveCharts.tsx`, `src/components/diagrams/chartParts.ts`
- Tests and documentation — `scripts/browser_smoke.py`, `scripts/verify-prerender.mjs`, `docs/seo-page-audit.csv`, `docs/SEO-DEVELOPMENT.md`

## 14 December 2026 initial implementation

### What changed

| Measure | Baseline | Release |
| --- | ---: | ---: |
| Lessons / curriculum modules / project handbooks | 167 / 17 / 12 | 167 / 17 / 12 |
| Canonical pages with HTML / sitemap URLs | 201 / 201 | 201 / 201 |
| Unique titles / descriptions / self-canonicals | 201 / 201 / 201 | 201 / 201 / 201 |
| Titles / descriptions differing after hydration at 375 px | 5 / 16 | 0 / 0 |
| Pages unreachable by following links from home | 0 | 0 |
| Unique internal page-to-page links, excluding self-links | 8,500 | 8,568 |
| Curriculum module anchors | 0 | 17 |
| Named study paths / participating pages | 0 / 0 | 14 / 52 |
| Lesson aliases handled by a permanent server redirect | 41 | 60 |
| Lessons with repeated breadcrumb URLs | 167 | 0 |
| Lesson quizzes marked as FAQ pages | 167 | 0 |
| Broken project repository paths in JSON-LD | 2 | 0 |
| Eager home page JavaScript, raw bytes | 578,842 | 492,048 |

The site has 167 lessons, 11 blog posts and 23 other pages. The last group includes 12 catalogued handbooks and a separate semantic PDF RAG extension. No new indexable pages were added. Sitemaps retain only the 49 previously verified lesson revision dates.

### Search intent and teaching

The Search Console property was read through Windsor.ai for 14 November–11 December 2026. The site totals matched the owner’s baseline. Review covered 233 page rows and 2,722 page–query pairs, prioritizing high impressions, low clicks and positions 4–20. Traffic figures and exports stay out of this public repository. Page and query totals should not be added together.

- **Frequent itemsets and rules.** The Apriori and association rule pages both advertised distance calculations and cluster visuals. Apriori now describes pruning, minimum support, mlxtend and FP-Growth. The rules page teaches interpretation through support, confidence and lift. The study path distinguishes products bought together from customer segmentation.
- **Getting started with scikit-learn.** A vague toolkit title hid a complete model workflow. The revised snippet and learning goals identify the split, pipeline, prediction and tuning steps. The path connects these to a Titanic classifier and Python interview practice.
- **Improving ML skills.** The interview preparation lesson attracted a broader skills query. Its snippet now presents the actual weekly practice plan and keeps the interview context. General career guidance remains on existing roadmap pages. No duplicate skills landing page was added.
- **Model evaluation.** The split, confusion matrix, ROC and cross-validation pages now distinguish how to split data, read errors, choose a threshold and check reliability. Related project and interview links give readers concrete ways to use each skill.

In total, 27 lesson descriptions, the home description and the blog index description changed. Titles changed on 28 pages. Seven lesson headers received specific learning goals. The nine approved corrections and their pinned metadata source remain unmodified. New copy lives in a separate registry consumed by the browser, prerenderer and generated text indexes.

### Technical and editorial work

- The server and client use the same metadata definitions. In-app route changes refresh the canonical URL, social cards, image, section and JSON-LD, including removal of previous article data on navigation to a collection. Blog dates render in UTC.
- The previous fallback returned a successful homepage response on arbitrary URLs. All supported pages have clean HTML paths. Known aliases redirect directly. A dedicated noindex error document gives missing pages a route back to the curriculum.
- Project schema now uses actual evidence images, portfolio levels when available and correct Titanic and house price directory names. Removed blanket time estimates, the duplicate site entity and the search action that treated search strings as lesson slugs. The site identifies the documented founder. Editorial responsibility is attributed to LearnMLAcademy without assuming individual authorship. Lessons link to corrections and About explains how to reproduce and report an issue.
- Breadcrumbs link to focusable curriculum modules. Mobile improvements cover wrapping, 44 px completion targets, code grids and viewport height. The interview handbook fragment has a destination before the interactive drawer opens. The eager bundle no longer includes a large diagram dependency on unrelated routes.

### Public benchmark

These observations come from the rendered source of each linked page on 14 December. This was a qualitative navigation and teaching comparison. No competitor text, designs or ranking estimates were imported.

| Page reviewed | Observed approach | Application here |
| --- | --- | --- |
| [GeeksforGeeks](https://www.geeksforgeeks.org/machine-learning/machine-learning-tutorial/) | Numbered modules group foundations, Python, maths and data work | Direct links back to the learner’s module |
| [Krish Naik](https://www.krishnaik.in/) | A starting-point prompt and a visible instructor identity | Clarify publisher, founder and the route to report errors |
| [Scaler Topics](https://www.scaler.com/topics/machine-learning/) | Question-led links progress from definitions to algorithms | Name the decision or task taught on each priority page |
| [Machine Learning Mastery](https://machinelearningmastery.com/start-here/) | Starting guides organized by problem and experience | Link a decision to its practice project and review material |
| [Analytics Vidhya](https://www.analyticsvidhya.com/blog/2017/09/common-machine-learning-algorithms/) | Contents and algorithm comparisons tie categories to examples | Distinguish related methods in snippets and link comparisons |
| [W3Schools](https://www.w3schools.com/python/python_ml_getting_started.asp) | Sequential Python examples and previous/next navigation | Preserve the existing lesson sequence and connect examples to runnable projects |

### Initial verification

- Clean npm install, TypeScript via `npm run lint`, Vite production build with the runner config loader, prerender and full `npm run build` passed. All 201 rendered outlines were clean. The project portfolio and 12 independent Python mini-labs passed.
- `npm run verify:discovery` runs during the build. It checks crawler access, indexability, unique descriptions, H1 counts, internal links and files, 465 distinct fragment targets, page reachability, module links, reciprocal study paths, images, breadcrumb validity, project folders and redirect destinations.
- Content preservation passed for 192 routes under exact comparison and nine under existing source-pinned structural and quiz checks. All 48 positive and negative test cases passed. An initial edit to the shared pinned registry invalidated the existing approvals. Restoring the original file and keeping the nine entries unchanged resolved this without changing the manifest or exceptions.
- Chromium verified the mobile metadata of all 201 pages. The added Selenium journey checks lesson → project → lesson → curriculum without a reload, including the project image, canonical, schema cleanup and module focus. It exposed a scrolling effect returning a browser promise as a React cleanup and focus being reset after navigation. Both were fixed.
- The full local Selenium run on the implementation build passed for 12 handbooks on desktop and mobile, 167 lesson routes at 390 px, project ZIP integrity, progress and feedback, 172 browser Python runs and five parameterized examples. The initial local run stopped at a Pyodide certificate error. An isolated Chromium profile using the environment’s trusted CA resolved it. No TLS checks or test assertions were disabled.
- The external HTTP(S) check covered 48 distinct destinations. 46 resolved successfully including redirects. LinkedIn returned HTTP 999, and the Amazon India book page returned 503 when checked without affiliate tracking. Neither automated result establishes that the link is dead. Both existing links were retained for manual review.

### Local mobile Lighthouse 13.8.0

One simulated mobile run per route per build, Chromium 156 on Vite preview. LCP and total blocking time (TBT) are in milliseconds. All five pages scored 100 for accessibility, best practices and SEO on both runs.

| Route | Performance | LCP | CLS | TBT |
| --- | --- | --- | --- | --- |
| Home | 79 → 89 | 930 → 913 | 0 → 0 | 898 → 452 |
| Apriori | 88 → 97 | 917 → 1,026 | 0 → 0.005 | 474 → 206 |
| Train/test split | 78 → 92 | 921 → 921 | 0.002 → 0.005 | 981 → 346 |
| Projects | 99 → 100 | 930 → 919 | 0 → 0 | 123 → 50 |
| Generative AI introduction | 78 → 80 | 916 → 918 | 0.001 → 0.001 | 1,024 → 855 |

The eager byte count sums the entry script and module preloads in the built home page. Lab timing varies with host load. Apriori LCP increased in this sample, and the generative AI route still has substantial blocking time. These runs establish no field INP, ranking, CTR or traffic gain. Compare equivalent Search Console periods after recrawling and look at real-user LCP, CLS and INP as data becomes available.

### Additional responsive checks

The browser sweep measured the inner scrolling region, which can be clipped even when the document width looks correct. At 375 px, the curriculum and Titanic project overflowed by 214 px and 388 px respectively in the original build. Both now fit. After allowing lazy content to settle, three more examples needed adjustments.

| Lesson | Issue at 375 px | Fix |
| --- | --- | --- |
| Cross-validation | 282 px overflow in the five-fold diagram | Scale all five columns with the available width |
| Exploratory data analysis | 105 px overflow in the code and plot grid | Start the grid with one flexible column |
| Multi-armed bandits | 52 px overflow in the Python explanations | Stack code and explanation on small screens and wrap long code |

Chromium checks at 320, 375, 390, 768, 1,024 and 1,440 px measured zero overflow on all three revised pages. A separate comparison of the text in each of the 167 rendered lesson articles against the original build found no differences. The responsive changes are [6028d51](https://github.com/learnmlacademy/learnmlacademy/commit/6028d5187b28b71003982a48d5c47498d9bfb5ad) and [3468f3c](https://github.com/learnmlacademy/learnmlacademy/commit/3468f3ca5e316193dc4fe395f4bab39cb5aecdbb).

### Initial deployment evidence

[PR #177](https://github.com/learnmlacademy/learnmlacademy/pull/177) merged into main as [232dcf4](https://github.com/learnmlacademy/learnmlacademy/commit/232dcf489022682bb44feb740a9241c90efc8525) after all 19 GitHub workflows and the Vercel check passed. This included [browser and mobile QA](https://github.com/learnmlacademy/learnmlacademy/actions/runs/49340612750) and [Modern AI Python execution](https://github.com/learnmlacademy/learnmlacademy/actions/runs/49340612978).

GitHub recorded success for the [production deployment](https://vercel.com/machinelearningacademy83-3506s-projects/learnmlacademy/2VbrjfK9h62wYkKqM2Syib9RkoUk). The preview was protected and the Vercel connector could not inspect it directly. Verification used public responses at www.learnmlacademy.com on 14 December 2026, starting at 17:12 UTC.

| Production check | Result |
| --- | --- |
| Compare titles, descriptions, canonicals, H1s, robots, article JSON-LD and study path labels with the release build | 201/201 returned HTTP 200 and matched |
| Compare sitemap.xml and robots.txt contents with the build | Both returned 200 and matched |
| Follow the configured alias map | All 60 returned 308 to the specified canonical destinations |
| Request a nonexistent lesson | 404 with noindex, previously 200 |
| Test the bare domain, trailing slash and .html variants of Apriori | Each reached the www clean URL in one redirect |
| Open the customer segmentation project from Apriori, return to the lesson and follow its module link | Verified live in Chromium at 375 and 1,366 px, including canonical, article metadata cleanup and keyboard focus |

[PR #178](https://github.com/learnmlacademy/learnmlacademy/pull/178) merged as [0f2817e](https://github.com/learnmlacademy/learnmlacademy/commit/0f2817e2a13f6d70f8385758c98e7c6412b1daf1) after all five GitHub workflows, including [browser QA](https://github.com/learnmlacademy/learnmlacademy/actions/runs/49344594168), and the Vercel check passed. The [responsive production release](https://vercel.com/machinelearningacademy83-3506s-projects/learnmlacademy/5fc7BgMikqpckTz6azAMPBkP7LLB) was visible at 17:33 UTC. The public production smoke test passed on 201 URLs with 201 unique titles, all 12 project handbooks and all 12 starter ZIPs. Live Chromium checks confirmed zero horizontal overflow in each of the three updated lessons at all six widths. The audit CSV was cross-checked against this second build.

## Outstanding evidence on 14 December

The public PageSpeed Insights API returned a quota error (429). Field vitals remain unverified.

YouTube denied playlist access from the build environment. The supplied link yielded no verified video IDs, ownership records or lesson titles. No speculative embeds or VideoObject markup were added. Individual official watch links with titles or a verified playlist export are needed to complete this item.

## Changed files on 14 December

- `index.html`
- `package.json`
- `public/404.html`
- `public/llms-full.txt`
- `public/llms.txt`
- `scripts/browser_smoke.py`
- `scripts/prerender.mjs`
- `scripts/verify-discovery.mjs`
- `scripts/verify-project-portfolio.mjs`
- `src/App.tsx`
- `src/components/SchemaMarkup.tsx`
- `src/components/layout/AppLayout.tsx`
- `src/components/lesson/LessonHeader.tsx`
- `src/components/lesson/LessonShell.tsx`
- `src/components/navigation/StudyPath.tsx`
- `src/pages/AIContentCreatorProjectPage.tsx`
- `src/pages/AIResearchAssistantProjectPage.tsx`
- `src/pages/AboutPage.tsx`
- `src/pages/BlogPage.tsx`
- `src/pages/BlogPostPage.tsx`
- `src/pages/ContactPage.tsx`
- `src/pages/CreditCardFraudProjectPage.tsx`
- `src/pages/CurriculumPage.tsx`
- `src/pages/CustomerSegmentationProjectPage.tsx`
- `src/pages/HomePage.tsx`
- `src/pages/HousePriceProjectPage.tsx`
- `src/pages/ModelToProductionProjectPage.tsx`
- `src/pages/MovieRecommenderProjectPage.tsx`
- `src/pages/PdfRagProjectPage.tsx`
- `src/pages/PdfRagSemanticProjectPage.tsx`
- `src/pages/ProjectsPage.tsx`
- `src/pages/RemainingProjectPage.tsx`
- `src/pages/TitanicProjectPage.tsx`
- `src/pages/TopicPage.tsx`
- `src/pages/legal/DisclaimerPage.tsx`
- `src/pages/legal/PrivacyPolicyPage.tsx`
- `src/pages/legal/TermsOfServicePage.tsx`
- `src/utils/clientSeo.ts`
- `src/utils/lessonMetadata.ts`
- `src/utils/pageMetadata.ts`
- `src/utils/seo.ts`
- `tests/seo-schema-consistency.test.mjs`
- `vercel.json`
- `vite.config.ts`
- `src/content/evaluation/CrossValidationContent.tsx`
- `src/content/advanced/MultiArmedBanditsContent.tsx`
- `src/content/preprocessing/EDAContent.tsx`
- `docs/seo-page-audit.csv`
- `docs/SEO-DEVELOPMENT.md`
