// A portable, versioned backup of lesson completion only. No personal data,
// project checklists, quiz answers, or browser identifiers are included.
export const MAX_PROGRESS_BACKUP_BYTES = 64 * 1024;

export function knownCompletedIds(values: unknown, validIds: ReadonlySet<string>): string[] {
  if (!Array.isArray(values)) return [];
  return [...new Set(values.filter((value): value is string => typeof value === 'string' && validIds.has(value)))].sort();
}

export function serializeProgressBackup(values: Iterable<string>, validIds: ReadonlySet<string>): string {
  return JSON.stringify({ version: 1, completedLessonIds: knownCompletedIds([...values], validIds) }, null, 2);
}

export function parseProgressBackup(raw: string, validIds: ReadonlySet<string>): { ids: string[]; ignored: number } {
  if (new TextEncoder().encode(raw).length > MAX_PROGRESS_BACKUP_BYTES) throw new Error('Backup exceeds 64 KiB.');
  const value: unknown = JSON.parse(raw);
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid lesson progress backup.');
  const record = value as { version?: unknown; completedLessonIds?: unknown };
  if (record.version !== 1 || !Array.isArray(record.completedLessonIds) ||
      !record.completedLessonIds.every(id => typeof id === 'string')) {
    throw new Error('Invalid or unsupported lesson progress backup.');
  }
  const ids = knownCompletedIds(record.completedLessonIds, validIds);
  const ignored = new Set(record.completedLessonIds.filter(id => !validIds.has(id))).size;
  return { ids, ignored };
}
