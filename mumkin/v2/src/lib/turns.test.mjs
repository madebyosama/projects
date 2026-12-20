// Run: node --test src/lib/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { takeTurns } from './turns.ts';

test('groups take turns, each keeping its own order', () => {
  const list = ['a1', 'a2', 'a3', 'b1', 'c1', 'b2'];
  assert.deepEqual(takeTurns(list, (s) => s[0]), ['a1', 'b1', 'c1', 'a2', 'b2', 'a3']);
  assert.deepEqual(takeTurns([], (s) => s), []);
});
