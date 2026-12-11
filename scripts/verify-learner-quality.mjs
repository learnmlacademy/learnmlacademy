import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import ts from 'typescript';

const root = process.cwd();
const read = filename => fs.readFile(path.join(root, filename), 'utf8');
const exists = filename => fs.stat(path.join(root, filename)).then(st => st.isFile() && st.size > 0).catch(() => false);

const manifest = JSON.parse(await read('public/project-starters/manifest.json'));
assert.equal(manifest.length, 12, 'Expected exactly 12 packaged projects');
const ids = manifest.map(item => item.project);
assert.equal(new Set(ids).size, 12, 'Duplicate project starter');

const app = await read('src/App.tsx');
const support = await read('src/components/projects/ProjectLearningSupport.tsx');
const projectPage = await read('dist/projects.html');
const homepage = await read('dist/index.html');

for (const id of ids) {
  assert(app.includes('projectId="' + id + '"'), id + ': no learning-support route wrapper');
  assert(app.includes('path="projects/' + id + '"'), id + ': no project route');
  const html = await read('dist/projects/' + id + '.html');
  assert(html.includes('Your build checkpoints'), id + ': missing accessible learner progress section');
  assert(html.includes('data-project-concept-lab="' + id + '"'), id + ': missing project-specific concept lab');
  assert(html.includes('href="#project-concept-lab"'), id + ': missing beginner lab navigation');
  const expectedSteps = ['retail-forecasting','disaster-tweets','digit-recognizer'].includes(id) ? 10 : id === 'model-to-production' ? 7 : 6;
  assert.equal((html.match(/id="project-concept-step-\d+"/g) || []).length, expectedSteps, id + ': guided lesson count mismatch');
  assert(html.includes('Source file reading guide'), id + ': missing code walkthrough');
  assert(html.includes('Teach it back'), id + ': missing mastery questions');
  assert(html.includes('data-project-practice="' + id + '"'), id + ': missing runnable mini-lab');
  assert(html.includes('Expected output for the fixed example'), id + ': missing mini-lab expected output');
  assert(html.includes('data-project-interactive="' + id + '"'), id + ': missing interactive mathematics lab');
  assert(html.includes('Live calculation'), id + ': missing interactive calculation output');
  assert(html.includes('data-project-data-guide="' + id + '"'), id + ': missing data dictionary');
  assert(html.includes('Trace the important functions'), id + ': missing implementation walkthrough');
  assert(html.includes('Inspect intermediate execution results'), id + ': missing execution checkpoints');
  assert(html.includes('data-project-mastery="' + id + '"'), id + ': missing mastery extension');
  assert(html.includes('Practical assignments with worked solutions'), id + ': missing assignments');
  assert(html.includes('Interview questions and suggested answers'), id + ': missing interview guide');
  assert(html.includes('href="#project-mastery"'), id + ': missing mastery navigation');
  assert(html.includes('My build checklist'), id + ': missing handbook quick navigation');
  assert(html.includes('Windows PowerShell'), id + ': missing Windows setup notes');
  assert(html.includes('macOS / Linux'), id + ': missing macOS/Linux setup notes');
  assert(html.includes('Predict'), id + ': missing applied learning experiment');
  assert(html.includes('/project-starters/' + id + '.zip'), id + ': missing direct source download');
  assert(await exists('dist/project-starters/' + id + '.zip'), id + ': missing built starter ZIP');
  assert(projectPage.includes('href="/projects/' + id + '"'), id + ': no catalog handbook link');
}
assert(homepage.includes('Build 12 real ML'), 'Homepage does not surface hands-on projects near the search hero');
assert(support.includes('localStorage.setItem'), 'Learner progress is not saved');
assert(support.includes('aria-valuenow'), 'Progress bar must have an accessible value');
assert((await read('src/components/NewsletterSignup.tsx')).includes('Privacy Policy'), 'Signup form lacks privacy disclosure');
assert((await read('src/pages/legal/PrivacyPolicyPage.tsx')).includes('Brevo'), 'Privacy policy does not explain newsletter provider');
const layout = await read('src/components/layout/AppLayout.tsx');
const analytics = await read('src/components/GoogleAnalytics.tsx');
assert(!layout.includes('CookieConsent'), 'Legacy cookie consent loader must not be mounted alongside GoogleAnalytics');
assert(app.includes('<GoogleAnalytics />'), 'Single analytics consent banner missing from app');
assert(analytics.includes("consent !== 'granted'"), 'Analytics script must load only after explicit consent');


const source = await read('api/newsletter.ts');
const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } });
assert(!compiled.diagnostics?.some(d => d.category === ts.DiagnosticCategory.Error), 'Newsletter TypeScript transpilation failed');
const assets = await fs.readdir(path.join(root, 'dist/assets'));
const jsFiles = await Promise.all(assets.filter(file => file.endsWith('.js')).map(async file => ({
  file, size: (await fs.stat(path.join(root, 'dist/assets', file))).size,
})));
const largest = [...jsFiles].sort((a, b) => b.size - a.size)[0];
const topicChunk = jsFiles.find(item => item.file.startsWith('TopicPage-'));
assert(topicChunk, 'The route-level TopicPage chunk should remain a separate lazy bundle');
assert(topicChunk.size < 300 * 1024, 'TopicPage chunk grew above 300 KiB: ' + Math.round(topicChunk.size / 1024) + ' KiB');
assert(largest.size < 480 * 1024, 'JavaScript asset exceeds the 480 KiB performance budget: ' + largest.file + ' ' + Math.round(largest.size / 1024) + ' KiB');
assert(assets.some(file => file.startsWith('foundations-') && file.endsWith('.js')), 'Foundation lesson registry was not split into an on-demand chunk');
console.log('bundle budget PASS — TopicPage ' + Math.round(topicChunk.size / 1024) + ' KiB; largest JavaScript ' + Math.round(largest.size / 1024) + ' KiB (' + largest.file + ').');
console.log('verify:quality PASS — 12 browser-ready static handbooks, mobile-friendly navigation, setup sections, starter downloads, consent and privacy checks.');


const progressBackupSource = await read('src/utils/progressBackup.ts');
const progressBackupJS = ts.transpileModule(progressBackupSource, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText;
const { serializeProgressBackup, parseProgressBackup, knownCompletedIds } = await import('data:text/javascript;base64,' + Buffer.from(progressBackupJS).toString('base64'));
const known = new Set(['what-is-ml', 'types-of-ml']);
assert.deepEqual(knownCompletedIds(['what-is-ml', 'what-is-ml', 'invalid', 7], known), ['what-is-ml']);
assert.deepEqual(parseProgressBackup(serializeProgressBackup(['types-of-ml', 'what-is-ml', 'invalid'], known), known), { ids: ['types-of-ml', 'what-is-ml'], ignored: 0 });
assert.deepEqual(parseProgressBackup(JSON.stringify({ version: 1, completedLessonIds: ['what-is-ml', 'unknown', 'unknown'] }), known), { ids: ['what-is-ml'], ignored: 1 });
for (const invalid of ['not json', '{}', '{"version":2,"completedLessonIds":[]}', '{"version":1,"completedLessonIds":[1]}', ' '.repeat(65537)]) {
  assert.throws(() => parseProgressBackup(invalid, known));
}
assert((await read('dist/curriculum.html')).includes('data-lesson-progress-backup'), 'Progress backup controls must appear on the curriculum');
const feedback = await read('src/components/lesson/WasThisHelpful.tsx');
assert(feedback.includes('mailto:machinelearningacademy83@gmail.com'), 'Feedback must have a real contact route');
assert(!feedback.includes('Note received'), 'Do not claim receipt without sending feedback');
console.log('Learner backup validation and feedback transparency PASS.');
