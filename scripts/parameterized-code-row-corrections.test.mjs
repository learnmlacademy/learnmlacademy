import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { migrateParameterizedCodeRows } from './parameterized-code-row-corrections.mjs';

const manifest = JSON.parse(fs.readFileSync(new URL('../quality/content-preservation/manifest.json', import.meta.url), 'utf8'));
test('four exact corrupted code lines repaired, all other baseline fields unchanged', () => {
  let changes = 0;
  for (const [route, baseline] of Object.entries(manifest.pages)) {
    const migrated = migrateParameterizedCodeRows(baseline, route);
    if (migrated === baseline) continue;
    assert.deepEqual({...migrated, tables: baseline.tables}, baseline);
    assert.equal(migrated.tables.length, baseline.tables.length);
    for (let i = 0; i < baseline.tables.length; i++) {
      const a = baseline.tables[i], b = migrated.tables[i];
      assert.deepEqual({...b, rows: a.rows, hash: a.hash}, a);
      assert.equal(a.rows.length, b.rows.length);
      for (let j = 0; j < a.rows.length; j++) {
        if (JSON.stringify(a.rows[j]) !== JSON.stringify(b.rows[j])) {
          assert.equal(a.rows[j][0], b.rows[j][0]);
          changes++;
        }
      }
    }
  }
  assert.equal(changes, 4);
});
test('reject changed original fingerprint or row', () => {
  const route = '/learn/logistic-regression';
  const copy = structuredClone(manifest.pages[route]);
  const table = copy.tables.find(t => t.index === 7);
  table.hash = 'changed';
  assert.throws(() => migrateParameterizedCodeRows(copy, route));
  table.hash = manifest.pages[route].tables.find(t => t.index === 7).hash;
  table.rows.find(r => r[0] === '14')[1] = 'different';
  assert.throws(() => migrateParameterizedCodeRows(copy, route));
});
