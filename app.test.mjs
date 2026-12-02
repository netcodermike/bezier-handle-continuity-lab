import assert from 'node:assert/strict';
import { test } from 'node:test';
import { curves, endpoint, inspectJoin, presets } from './app.mjs';

test('discriminates four join types', () => {
  const verdicts = ['tangent', 'smooth', 'corner', 'gap'].map(name => {
    const { positioned, g1, g2, c1 } = inspectJoin(...curves(...presets[name]));
    return [positioned, g1, g2, c1];
  });
  assert.deepEqual(verdicts, [[true, true, false, true], [true, true, true, true],
    [true, false, false, false], [false, false, false, false]]);
});

test('aligned handles of unequal length preserve G1 without C1', () => {
  const { g1, c1 } = inspectJoin(...curves(0, 2, 1.2, 0));
  assert.equal(g1, true);
  assert.equal(c1, false);
});

test('stationary endpoints do not have a defined curvature', () => {
  assert.equal(endpoint([[0, 0], [0, 0], [1, 2], [3, 5]], 'start').curvature, null);
});

test('rejects malformed settings', () => {
  assert.throws(() => curves(0, 0, 0, 0), RangeError);
});
