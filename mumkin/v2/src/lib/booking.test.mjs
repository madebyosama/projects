// Run: node --test src/lib/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addSlots, checkBooking, dayKey, fmt, makeRef, openSlots, slotStates } from './booking.ts';

const form = (o) => { const fd = new FormData(); for (const [k, v] of Object.entries(o)) fd.set(k, v); return fd; };
const ok = { type: 'free', at: '2030-01-08T16:00', tz: 'PKT', name: 'Ayesha Khan', email: 'a@x.pk', phone: '+92 300 1234567', country: 'Pakistan' };

test('slots: times shown in Pakistan and Saudi time', () => {
  assert.deepEqual(fmt('2030-01-08T16:00', 'PKT'), { day: 'Tue 8 Jan', time: '4:00 pm' });
  assert.deepEqual(fmt('2030-01-08T16:00', 'AST'), { day: 'Tue 8 Jan', time: '2:00 pm' });
  assert.deepEqual(fmt('2030-01-08T01:00', 'AST'), { day: 'Mon 7 Jan', time: '11:00 pm' });
});

test('open slots skip past, booked and malformed times; cancelled bookings free the time', () => {
  const now = Date.parse('2030-01-08T10:00:00+05:00');
  const avail = ['2030-01-08T09:00', '2030-01-08T16:00', '2030-01-08T18:00', 'nonsense', '2030-01-08T16:00'];
  const bookings = [{ coach: 'a', at: '2030-01-08T18:00', status: 'payment-sent' }, { coach: 'a', at: '2030-01-08T16:00', status: 'cancelled' }, { coach: 'b', at: '2030-01-08T16:00', status: 'confirmed' }];
  assert.deepEqual(openSlots(avail, bookings, 'a', now), ['2030-01-08T16:00']);
  assert.deepEqual(slotStates([...avail, '2030-01-08T20:00'], [...bookings, { coach: 'a', at: '2030-01-08T20:00', status: 'confirmed', name: 'secret' }], 'a', now),
    [{ at: '2030-01-08T16:00', state: 'open' }, { at: '2030-01-08T18:00', state: 'held' }, { at: '2030-01-08T20:00', state: 'booked' }]);
});

test('day of a slot depends on the time zone', () => {
  assert.equal(dayKey('2030-01-08T01:00', 'PKT'), '2030-01-08');
  assert.equal(dayKey('2030-01-08T01:00', 'AST'), '2030-01-07');
});

test('adding times: weekly repeats, no duplicates, bad input ignored', () => {
  const s = addSlots(['2030-01-08T16:00'], '2030-01-08', ['16:00', '10:00', '25:00'], 3);
  assert.deepEqual(s, ['2030-01-08T10:00', '2030-01-08T16:00', '2030-01-15T10:00', '2030-01-15T16:00', '2030-01-22T10:00', '2030-01-22T16:00']);
  assert.deepEqual(addSlots([], '2030-02-26', ['09:00'], 2), ['2030-02-26T09:00', '2030-03-05T09:00']); // across a month end
  assert.deepEqual(addSlots([], 'nope', ['09:00'], 4), []);
  assert.equal(addSlots([], '2030-01-01', ['09:00'], 99).length, 12);
});

test('booking form is checked on the server', () => {
  assert.ok('fields' in checkBooking(form(ok)));
  assert.match(checkBooking(form({ ...ok, phone: '0300 1234567' })).error, /country code/);
  assert.match(checkBooking(form({ ...ok, country: 'Mars' })).error, /country/);
  assert.match(checkBooking(form({ ...ok, at: '../../etc' })).error, /time/);
  assert.match(checkBooking(form({ ...ok, type: 'paid', txn: 'T1' })).error, /transaction/);
  const later = checkBooking(form({ ...ok, type: 'paid', later: '1' }));
  assert.equal(later.pay, false); assert.equal(later.fields.payment, undefined);
  const paid = checkBooking(form({ ...ok, type: 'paid', txn: 'T1', amount: '5000', sender: 'A Khan', name: 'x'.repeat(500) }));
  assert.equal(paid.fields.payment.txn, 'T1'); assert.equal(paid.fields.name.length, 120);
});

test('references are unique and easy to read out', () => {
  const r = makeRef(new Set());
  assert.match(r, /^MK-[A-HJ-NP-Z2-9]{6}$/);
});
