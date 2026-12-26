import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { summarizeSquad, calculateTeamOVR, serializeSquad, deserializeSquad, planUpgrade, getFormation, FORMATIONS } from '../src/teamOvr.js';

const xi = (baseOVR, rank = 0) => Array.from({ length: 11 }, () => ({ baseOVR, rank }));

test('engine source checksum matches the release baseline', () => {
  assert.equal(createHash('sha256').update(readFileSync(new URL('../src/teamOvr.js', import.meta.url))).digest('hex'), 'd9ccca6621ead8c0afb300c9c23a296118853548480dc6c6d875b96fc5996e0b');
});
test('base and rank averages round up separately', () => {
  const starters = xi(117);
  starters[0] = { baseOVR: 118, rank: 1 };
  assert.equal(summarizeSquad({ starters }).teamOVR, 119);
});
test('substitutes count and badges add one each', () => {
  const r = summarizeSquad({ starters: xi(120, 3), bench: [{ baseOVR: 100, rank: 0 }], badges: [true, false, true] });
  assert.deepEqual([r.baseAverage, r.rankAverage, r.teamOVR], [119, 3, 124]);
});
test('ceiling values', () => {
  assert.equal(summarizeSquad({ starters: xi(130, 6), badges: [true, true, true] }).teamOVR, 139);
  assert.equal(summarizeSquad({}).teamOVR, null);
  assert.equal(calculateTeamOVR({ players: xi(117).slice(1) }).complete, false);
});
test('cheapest route to +1 is one point', () => {
  const s = summarizeSquad({ starters: xi(117) });
  assert.equal(planUpgrade({ ...s, target: 118 }).routes[0].total, 1);
});
test('planner can use rank 6 as the final rank upgrade', () => {
  const summary = summarizeSquad({ starters: xi(117, 5) });
  const result = planUpgrade({ ...summary, target: 123 });
  const rankRoute = result.routes.find((route) => route.kind === 'rank');
  assert.equal(result.status, 'ok');
  assert.equal(rankRoute.rankSteps, 1);
  assert.equal(rankRoute.rankChanges.reduce((sum, change) => sum + change.to - change.from, 0), 1);
  assert.ok(rankRoute.rankChanges.every((change) => change.to <= 6));
});
test('a player already at rank 6 cannot be ranked up further', () => {
  const summary = summarizeSquad({ starters: xi(117, 6) });
  const result = planUpgrade({ ...summary, target: 124 });
  assert.equal(result.status, 'ok');
  assert.equal(result.routes.some((route) => route.kind === 'rank'), false);
});
test('share string round trip', () => {
  const squad = { formation: '442', starters: xi(115, 2), bench: [], badges: [true] };
  assert.deepEqual(deserializeSquad(serializeSquad(squad)).starters, xi(115, 2));
});
test('every formation has 11 slots', () => {
  assert.equal(FORMATIONS.length, 35);
  assert.ok(FORMATIONS.every((f) => getFormation(f.id).slots.length === 11));
});
