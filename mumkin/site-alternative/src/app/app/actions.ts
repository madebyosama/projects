'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { parse, save, shapeOf, type Json } from '@/lib/cms';
import { parseSlots, statusLabel, type Status } from '@/lib/booking';
import { setAvailability, updateBooking } from '@/lib/bookings-db';
import { getCoach } from '@/content/coaches';
import { canEdit, choices, collections, passwordOk, read, sessionValue, signedIn, write } from './store';

export async function signIn(fd: FormData) {
  if (!passwordOk(String(fd.get('password') ?? ''))) redirect('/app?error=wrong');
  (await cookies()).set('mk_cms', sessionValue(), { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/app', maxAge: 60 * 60 * 12 });
  redirect('/app');
}

export async function signOut() {
  (await cookies()).delete({ name: 'mk_cms', path: '/app' });
  redirect('/app');
}

// Every write checks the login, the collection name and the item index again: actions are public endpoints.
async function guard(name: string) {
  if (!(await signedIn())) redirect('/app');
  if (!(name in collections)) throw new Error('Unknown collection');
  if (!canEdit) throw new Error('Editing is turned off on the live site.');
}

export async function saveItem(name: string, index: number, fd: FormData) {
  await guard(name);
  const data = read(name);
  const back = `/app/content/${name}/${index === -1 ? 'new' : index}`;
  let at = index;
  try {
    const shape = shapeOf(Array.isArray(data) ? data : [data]);
    const next = save(data, index, parse(shape, '', fd, choices(name)) as Json);
    write(name, next);
    if (index === -1) at = (next as Json[]).length - 1;
  } catch (e) {
    redirect(`${back}?error=${encodeURIComponent((e as Error).message)}`);
  }
  revalidatePath('/', 'layout');
  redirect(`/app/content/${name}/${at}?saved=1`);
}

export async function deleteItem(name: string, index: number) {
  await guard(name);
  const data = read(name);
  if (!Array.isArray(data) || !data[index]) redirect(`/app#${name}`);
  write(name, data.filter((_, i) => i !== index));
  revalidatePath('/', 'layout');
  redirect(`/app?deleted=${name}#${name}`);
}

export async function setBooking(ref: string, fd: FormData) {
  if (!(await signedIn())) redirect('/app');
  const status = String(fd.get('status')) as Status;
  if (!(status in statusLabel)) throw new Error('Unknown status');
  const ok = await updateBooking(ref, { status, note: String(fd.get('note') ?? '').trim().slice(0, 2000) || undefined });
  if (!ok) redirect('/app/bookings');
  redirect(`/app/bookings/${ref}?saved=1`);
}

export async function saveAvailability(coach: string, fd: FormData) {
  if (!(await signedIn())) redirect('/app');
  if (!getCoach(coach)) throw new Error('Unknown coach');
  const { slots, bad } = parseSlots(String(fd.get('slots') ?? ''));
  if (bad.length) redirect(`/app/availability?coach=${coach}&bad=${encodeURIComponent(bad.join(', '))}#${coach}`);
  await setAvailability(coach, slots);
  redirect(`/app/availability?saved=${coach}#${coach}`);
}
