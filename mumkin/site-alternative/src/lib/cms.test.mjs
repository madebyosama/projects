// Run: node --test src/lib/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { shapeOf, parse, save } from './cms.ts';

const coaches = JSON.parse(readFileSync(new URL('../content/data/coaches.json', import.meta.url)));
const site = JSON.parse(readFileSync(new URL('../content/data/site.json', import.meta.url)));
const choices = { gender: { woman: 'Woman', man: 'Man' }, city: { Islamabad: 'Islamabad', Riyadh: 'Riyadh' } };
choices.areas = Object.fromEntries(coaches.flatMap((c) => c.areas).map((a) => [a, a]));

// Fill a form the way the admin page does, from a value and its shape.
function fill(node, path, v, fd) {
  if (node.t === 'object') for (const k in node.fields) fill(node.fields[k], path ? `${path}.${k}` : k, v?.[k], fd);
  else if (node.t === 'items') { fd.set(`${path}.count`, String((v ?? []).length)); (v ?? []).forEach((x, i) => fill(node.item, `${path}.${i}`, x, fd)); }
  else if (node.t === 'bool') { if (v) fd.set(path, 'on'); }
  else if (node.t === 'lines') (v ?? []).forEach((x) => fd.append(path, x));
  else if (v != null) fd.set(path, String(v));
}

test('every coach and the site settings survive a round trip unchanged', () => {
  const all = choices;
  const item = shapeOf(coaches);
  assert.equal(item.fields.city.nul, true);
  assert.equal(item.fields.photo.opt, true);
  for (const c of coaches) {
    const fd = new FormData(); fill(item, '', c, fd);
    // multi-choice fields post one value each; free-text lists post one textarea
    for (const k of ['training', 'languages', 'formats', 'roles']) { fd.delete(k); fd.set(k, c[k].join('\n')); }
    assert.deepEqual(parse(item, '', fd, all), c);
  }
  const s = shapeOf([site]); const fd = new FormData(); fill(s, '', site, fd);
  for (const k of new Set(fd.keys())) if (fd.getAll(k).length > 1) fd.set(k, fd.getAll(k).join('\n')); // site has no choices, so lists are textareas
  assert.deepEqual(parse(s, '', fd, {}), site);
});

test('cleared list items are removed, bad choices and duplicate slugs refused', () => {
  const s = shapeOf([site]); const fd = new FormData(); fill(s, '', site, fd);
  fd.set('offices.1.city', ''); fd.set('offices.1.address', '');
  assert.equal(parse(s, '', fd, {}).offices.length, 1);

  const item = shapeOf(coaches); const f2 = new FormData(); fill(item, '', coaches[0], f2);
  f2.set('gender', 'robot');
  assert.throws(() => parse(item, '', f2, choices), /not a valid gender/);
  assert.throws(() => save(coaches, -1, { ...coaches[1] }), /already uses the slug/);
  assert.throws(() => save(coaches, 0, { ...coaches[0], slug: 'Bad Slug' }), /Slug/);
  assert.equal(save(coaches, -1, { ...coaches[0], slug: 'new-coach' }).length, coaches.length + 1);
});
