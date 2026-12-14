// Run: node --test src/lib/   (Node strips the TypeScript types itself)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { coaches } from '../content/coaches.ts';
import { match } from './match.ts';

test('worked example from the questionnaire doc: Umair and Saad are the top two', () => {
  const { results } = match(coaches, { picks: ['career', 'mindset'], role: 'professional', meet: 'online' });
  assert.deepEqual(results.slice(0, 2).map((r) => r.coach.slug).sort(), ['muhammad-umair-akram', 'saad-haque']);
  assert.equal(results[0].label, 'Strong match');
});

test('Muhammad Abdul Rab stays out of matching', () => {
  const { results } = match(coaches, { picks: ['life-transitions', 'mindset'], langs: ['Arabic'] });
  assert.ok(!results.some((r) => r.coach.slug === 'muhammad-abdul-rab'));
});

test('in-person Riyadh with too few coaches relaxes the city and says so', () => {
  const { results, relaxed } = match(coaches, { picks: ['parenting'], meet: 'riyadh' });
  assert.deepEqual(relaxed, ['city']);
  assert.ok(results.length >= 1);
});

test('gender preference is never relaxed', () => {
  const { results } = match(coaches, { picks: ['executive'], gender: 'woman' });
  assert.ok(results.every((r) => r.coach.gender === 'woman'));
});
