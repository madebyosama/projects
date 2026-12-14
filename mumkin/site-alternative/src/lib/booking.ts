// Booking rules shared by the booking flow, the API and /app. No imports, so `node --test` can run the self-check.
// A slot is a Pakistan-time string "2026-12-16T16:00"; that is what availability and bookings store.
export type Tz = 'PKT' | 'AST';
export type Status = 'awaiting-payment' | 'payment-sent' | 'confirmed' | 'cancelled';
export type Booking = {
  ref: string; createdAt: string; coach: string; type: 'free' | 'paid'; at: string; tz: Tz; status: Status;
  name: string; email: string; phone: string; country: string; goal: string;
  payment?: { txn: string; amount: string; sender: string; receipt?: string };
  note?: string;
};

export const statusLabel: Record<Status, string> = {
  'awaiting-payment': 'Waiting for payment', 'payment-sent': 'Payment to check', confirmed: 'Confirmed', cancelled: 'Cancelled',
};
export const countries = ['Pakistan', 'Saudi Arabia', 'Another country'];

const SLOT = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d$/;
export const isSlot = (s: string) => SLOT.test(s) && !Number.isNaN(slotTime(s));
export const slotTime = (at: string) => Date.parse(`${at}:00+05:00`);
export const isPast = (at: string) => slotTime(at) <= Date.now();

// Day and time of a slot in Pakistan or Saudi time, e.g. { day: 'Tue 16 Dec', time: '4:00 pm' }.
export function fmt(at: string, tz: Tz) {
  const d = new Date(slotTime(at));
  const o = { timeZone: tz === 'PKT' ? 'Asia/Karachi' : 'Asia/Riyadh' } as const;
  return {
    day: d.toLocaleDateString('en-GB', { ...o, weekday: 'short', day: 'numeric', month: 'short' }).replace(',', ''),
    time: d.toLocaleTimeString('en-US', { ...o, hour: 'numeric', minute: '2-digit' }).toLowerCase(),
  };
}

// Every future slot of one coach and whether clients can take it. A booking holds its slot until it is cancelled:
// confirmed ones show as booked, unpaid or unchecked ones as held. Never says who booked.
export type SlotState = 'open' | 'held' | 'booked';
export function slotStates(available: string[], bookings: Booking[], coach: string, now = Date.now()) {
  const taken = new Map(bookings.filter((b) => b.coach === coach && b.status !== 'cancelled').map((b) => [b.at, b.status === 'confirmed' ? 'booked' : 'held'] as const));
  return [...new Set(available)].filter((s) => isSlot(s) && slotTime(s) > now).sort().map((at) => ({ at, state: (taken.get(at) ?? 'open') as SlotState }));
}
export const openSlots = (available: string[], bookings: Booking[], coach: string, now = Date.now()) =>
  slotStates(available, bookings, coach, now).filter((s) => s.state === 'open').map((s) => s.at);

// Calendar date of a slot in Pakistan or Saudi time, e.g. "2030-01-08".
export const dayKey = (at: string, tz: Tz) => new Date(slotTime(at)).toLocaleDateString('en-CA', { timeZone: tz === 'PKT' ? 'Asia/Karachi' : 'Asia/Riyadh' });

// Today's date in Pakistan, e.g. "2026-12-14": the earliest day staff can open times on.
export const todayPkt = () => new Date(Date.now() + 5 * 3600_000).toISOString().slice(0, 10);

// Add times on a date, optionally the same weekday for the next weeks. Bad input adds nothing.
export function addSlots(existing: string[], date: string, times: string[], weeks: number) {
  const start = Date.parse(`${date}T00:00:00Z`);
  const add = Number.isNaN(start) ? [] : Array.from({ length: Math.min(Math.max(weeks, 1), 12) }, (_, w) =>
    new Date(start + w * 7 * 86_400_000).toISOString().slice(0, 10)).flatMap((d) => times.map((t) => `${d}T${t}`)).filter(isSlot);
  return [...new Set([...existing, ...add])].sort();
}

const cap = (v: FormDataEntryValue | null, n: number) => String(v ?? '').trim().slice(0, n);

// Check a submitted booking form. Returns the clean booking fields or the first problem, in words for the client.
export function checkBooking(fd: FormData): { error: string } | { fields: Omit<Booking, 'ref' | 'createdAt' | 'status' | 'coach'>; pay: boolean } {
  const type = fd.get('type') === 'paid' ? 'paid' : 'free';
  const at = cap(fd.get('at'), 16);
  const f = {
    type, at, tz: (fd.get('tz') === 'AST' ? 'AST' : 'PKT') as Tz,
    name: cap(fd.get('name'), 120), email: cap(fd.get('email'), 200), phone: cap(fd.get('phone'), 40),
    country: cap(fd.get('country'), 40), goal: cap(fd.get('goal'), 2000),
  } as const;
  if (!isSlot(at)) return { error: 'Please choose a time.' };
  if (!f.name) return { error: 'Please add your full name.' };
  if (!/^\S+@\S+\.\S+$/.test(f.email)) return { error: 'That email doesn’t look right. Please check it.' };
  if (!/^\+\d[\d\s-]{7,}$/.test(f.phone)) return { error: 'Please include your country code, for example +92 or +966.' };
  if (!countries.includes(f.country)) return { error: 'Please choose your country.' };
  const payment = { txn: cap(fd.get('txn'), 80), amount: cap(fd.get('amount'), 40), sender: cap(fd.get('sender'), 120) };
  const pay = type === 'paid' && fd.get('later') !== '1';
  if (pay && (!payment.txn || !payment.amount || !payment.sender)) return { error: 'Please add the transaction ID, amount and sender name.' };
  return { fields: pay ? { ...f, payment } : f, pay };
}

export function makeRef(taken: Set<string>) {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I, read out over the phone
  for (;;) {
    const r = 'MK-' + Array.from(crypto.getRandomValues(new Uint8Array(6)), (n) => abc[n % abc.length]).join('');
    if (!taken.has(r)) return r;
  }
}
