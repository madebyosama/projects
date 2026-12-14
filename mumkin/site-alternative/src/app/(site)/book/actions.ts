'use server';
import { checkBooking, type Status } from '@/lib/booking';
import { addBooking, receiptOk } from '@/lib/bookings-db';
import { getCoach } from '@/content/coaches';

// Public endpoint: everything from the client is checked again here.
export async function createBooking(fd: FormData): Promise<{ ref: string; status: Status } | { error: string; taken?: true }> {
  const coach = String(fd.get('coach') ?? '');
  if (!getCoach(coach)) return { error: 'That coach isn’t available.' };
  const r = checkBooking(fd);
  if ('error' in r) return r;
  const file = fd.get('receipt');
  const hasFile = r.pay && file instanceof File && file.size > 0;
  if (hasFile && !receiptOk(file)) return { error: 'The receipt must be an image (JPG, PNG, WebP) or a PDF, up to 5 MB.' };
  const status: Status = r.fields.type === 'free' ? 'confirmed' : r.pay ? 'payment-sent' : 'awaiting-payment';
  const b = addBooking({ ...r.fields, coach, status }, hasFile ? { type: file.type, bytes: Buffer.from(await file.arrayBuffer()) } : undefined);
  if (!b) return { error: 'Sorry, someone has just booked that time. Please choose another.', taken: true };
  return { ref: b.ref, status: b.status };
}
