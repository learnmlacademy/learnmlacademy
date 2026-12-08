// Exact four-row migration of malformed rendered Python caused by the legacy
// unanchored substitution regex. Source program and all other baseline checks remain.
const corrections = {
  '/learn/logistic-regression': { index: 7, hash: 'fd89260f727ce0c439ad8b475a22cd40c8f8e484c37960b30292a24a81d12c3b', rows: [
    [['14', 'X, y, test_size=0.2'], ['14', 'X, y, test_size=test_size, random_state=42, stratify=y']],
    [['24', 'model = LogisticRegression(max_iter=1000'], ['24', 'model = LogisticRegression(max_iter=max_iter, random_state=42)']],
  ] },
  '/learn/decision-trees': { index: 4, hash: '89215b8d5ac7f64357ec3d07971db8149c5e1cd940315e7f5b087f8844959237', rows: [
    [['24', 'model = DecisionTreeClassifier(max_depth=3'], ['24', 'model = DecisionTreeClassifier(max_depth=max_depth, criterion=criterion, random_state=42)']],
  ] },
  '/learn/knn': { index: 4, hash: 'fc91f9b3a3c7517076ddb1e856aa3ace63f3487de0fd1daf3a58338454a68422', rows: [
    [['30', 'model = KNeighborsClassifier(n_neighbors=3'], ['30', 'model = KNeighborsClassifier(n_neighbors=n_neighbors, weights=weights)']],
  ] },
};
export function migrateParameterizedCodeRows(baseline, route) {
  const correction = corrections[route];
  if (!correction) return baseline;
  const tables = structuredClone(baseline.tables);
  const candidates = tables.filter(t => t.index === correction.index && t.hash === correction.hash);
  if (candidates.length !== 1) throw new Error('Unexpected protected code table: ' + route);
  const table = candidates[0];
  for (const [from, to] of correction.rows) {
    const matches = table.rows.flatMap((row, i) => JSON.stringify(row) === JSON.stringify(from) ? [i] : []);
    if (matches.length !== 1 || table.rows.some(row => JSON.stringify(row) === JSON.stringify(to))) {
      throw new Error('Unexpected protected code row: ' + route);
    }
    table.rows[matches[0]] = to;
  }
  // Invalidate stale exact hash: all corrected rows must pass normal multiset checks.
  table.hash = 'corrected-parameterized-code-table:' + route;
  return { ...baseline, tables };
}
