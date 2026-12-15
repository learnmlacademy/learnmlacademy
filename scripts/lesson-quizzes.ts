import type { Plugin } from 'vite';
import { curriculum } from '../src/data/curriculum';
import { getQuizzesForTopicId } from '../src/data/quizzes';

// Keep the reviewed question bank as the sole source for SSR and navigation.
// Give Rollup a literal import for each lesson so it can hash and cache it separately.
export function lessonQuizzes(): Plugin {
  const registry = 'virtual:lesson-quizzes';
  const prefix = 'virtual:quiz-';
  const ids = curriculum.flatMap(category => category.subtopics.map(topic => topic.id));
  return {
    name: 'lesson-quizzes',
    resolveId(id) {
      if (id === registry || id.startsWith(prefix)) return '\0' + id;
    },
    load(id) {
      if (id === '\0' + registry) {
        const loaders = ids.map(key =>
          `${JSON.stringify(key)}: () => import(${JSON.stringify(prefix + key + '.js')}).then(m => m.default)`
        );
        return `export default {${loaders.join(',\n')}}`;
      }
      if (id.startsWith('\0' + prefix)) {
        const key = id.slice(prefix.length + 1, -3);
        if (!ids.includes(key)) this.error('Unknown quiz ' + key);
        return `export default ${JSON.stringify(getQuizzesForTopicId(key))};`;
      }
    },
  };
}
