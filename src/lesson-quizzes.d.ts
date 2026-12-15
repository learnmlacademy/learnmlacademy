declare module 'virtual:lesson-quizzes' {
  type Question = import('./data/quizzes').QuizQuestion;
  const loaders: Record<string, () => Promise<Question[]>>;
  export default loaders;
}
