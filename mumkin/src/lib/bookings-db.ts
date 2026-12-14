// All booking storage lives here: data/ at the project root (gitignored), holding client details and bank receipts.
// shortcut: local JSON files on one server; replace these functions with Supabase before running on serverless hosting.
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { makeRef, openSlots, slotStates, type Booking } from './booking';

const dir = path.join(process.cwd(), 'data');
const receipts = path.join(dir, 'receipts');

function read<T>(name: string, empty: T): T {
  const f = path.join(dir, name);
  return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : empty;
}
function write(name: string, v: unknown) {
  mkdirSync(dir, { recursive: true });
  const f = path.join(dir, name);
  writeFileSync(f + '.tmp', JSON.stringify(v, null, 2) + '\n');
  renameSync(f + '.tmp', f); // never leave a half-written file
}

export const getAvailability = async () => read<Record<string, string[]>>('availability.json', {});
export async function setAvailability(coach: string, slots: string[]) {
  write('availability.json', { ...read<Record<string, string[]>>('availability.json', {}), [coach]: slots });
}

export const getBookings = async () => read<Booking[]>('bookings.json', []);
export const getBooking = async (ref: string) => (await getBookings()).find((b) => b.ref === ref);
export async function getSlotStates(coach: string) {
  return slotStates((await getAvailability())[coach] ?? [], await getBookings(), coach);
}

const types: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'application/pdf': 'pdf' };
export const receiptType = (file: string) => Object.keys(types).find((t) => file.endsWith('.' + types[t]));

// Check the slot is still free and save, with no await in between, so two clients can't take the same time.
export function addBooking(b: Omit<Booking, 'ref' | 'createdAt'>, receipt?: { type: string; bytes: Buffer }): Booking | null {
  const all = read<Booking[]>('bookings.json', []);
  const available = read<Record<string, string[]>>('availability.json', {})[b.coach] ?? [];
  if (!openSlots(available, all, b.coach).includes(b.at)) return null;
  const booking: Booking = { ...b, ref: makeRef(new Set(all.map((x) => x.ref))), createdAt: new Date().toISOString() };
  if (receipt && booking.payment) {
    mkdirSync(receipts, { recursive: true });
    booking.payment.receipt = `${booking.ref}.${types[receipt.type]}`;
    writeFileSync(path.join(receipts, booking.payment.receipt), receipt.bytes);
  }
  write('bookings.json', [...all, booking]);
  return booking;
}
export const receiptOk = (f: File) => f.type in types && f.size <= 5_000_000;

export async function updateBooking(ref: string, patch: Pick<Booking, 'status' | 'note'>) {
  const all = read<Booking[]>('bookings.json', []);
  if (!all.some((b) => b.ref === ref)) return false;
  write('bookings.json', all.map((b) => (b.ref === ref ? { ...b, ...patch } : b)));
  return true;
}

export function readReceipt(file: string) {
  if (!/^MK-[A-Z0-9]{6}\.(jpg|png|webp|pdf)$/.test(file)) return null; // also blocks ../ paths
  const f = path.join(receipts, file);
  return existsSync(f) ? readFileSync(f) : null;
}
