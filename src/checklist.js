export const releaseMeta = {
  version: '1.4.2',
  changelogReady: true,
  testsPassing: true,
  deploymentNotesReady: false,
  rollbackPlanReady: false
};

export function evaluateRelease(meta) {
  const missing = [];
  if (!meta.changelogReady) missing.push('changelog');
  if (!meta.testsPassing) missing.push('tests');
  if (!meta.deploymentNotesReady) missing.push('deployment notes');
  if (!meta.rollbackPlanReady) missing.push('rollback plan');

  return {
    ready: missing.length === 0,
    missing,
    status: missing.length === 0 ? 'ready' : 'blocked'
  };
}
