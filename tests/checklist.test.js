import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateRelease } from '../src/checklist.js';

test('evaluateRelease flags missing release gates', () => {
  const result = evaluateRelease({
    changelogReady: true,
    testsPassing: true,
    deploymentNotesReady: false,
    rollbackPlanReady: false
  });

  assert.equal(result.ready, false);
  assert.deepEqual(result.missing, ['deployment notes', 'rollback plan']);
});
