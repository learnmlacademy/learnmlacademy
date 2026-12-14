# LearnMLAcademy search and discovery release

14 December 2026 · [Baseline 11ab472](https://github.com/learnmlacademy/learnmlacademy/commit/11ab472821586868a9ad3ed71e7f3b2ab78ca8ad) · [Implementation 75c12d7](https://github.com/learnmlacademy/learnmlacademy/commit/75c12d75bf70b879f1562c1ed8c2c80cdf02f9cc) · [PR #177](https://github.com/learnmlacademy/learnmlacademy/pull/177)

[Page audit CSV](seo-page-audit.csv) records the final title, description, H1, H2 and H3 counts, canonical URL, robots directive and change flags for every sitemap entry. The heading tests separately check the rendered H1–H6 hierarchy. The inventory comes from the curriculum, portfolio, blog registry, routes and production HTML.

## What changed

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

## Public benchmark

These observations come from the rendered source of each linked page on 14 December. This was a qualitative navigation and teaching comparison. No competitor text, designs or ranking estimates were imported.

| Page reviewed | Observed approach | Application here |
| --- | --- | --- |
| [GeeksforGeeks](https://www.geeksforgeeks.org/machine-learning/machine-learning-tutorial/) | Numbered modules group foundations, Python, maths and data work | Direct links back to the learner’s module |
| [Krish Naik](https://www.krishnaik.in/) | A starting-point prompt and a visible instructor identity | Clarify publisher, founder and the route to report errors |
| [Scaler Topics](https://www.scaler.com/topics/machine-learning/) | Question-led links progress from definitions to algorithms | Name the decision or task taught on each priority page |
| [Machine Learning Mastery](https://machinelearningmastery.com/start-here/) | Starting guides organized by problem and experience | Link a decision to its practice project and review material |
| [Analytics Vidhya](https://www.analyticsvidhya.com/blog/2017/09/common-machine-learning-algorithms/) | Contents and algorithm comparisons tie categories to examples | Distinguish related methods in snippets and link comparisons |
| [W3Schools](https://www.w3schools.com/python/python_ml_getting_started.asp) | Sequential Python examples and previous/next navigation | Preserve the existing lesson sequence and connect examples to runnable projects |

## Verification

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

## Deployment evidence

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

## Outstanding evidence

The public PageSpeed Insights API returned a quota error (429). Field vitals remain unverified.

YouTube denied playlist access from the build environment. The supplied link yielded no verified video IDs, ownership records or lesson titles. No speculative embeds or VideoObject markup were added. Individual official watch links with titles or a verified playlist export are needed to complete this item.

## Changed files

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
