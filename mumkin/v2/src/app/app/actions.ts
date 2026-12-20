'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { parse, save, shapeOf, type Json } from '@/lib/cms';
import { addSlots, statusLabel, type Status } from '@/lib/booking';
import { getAvailability, setAvailability, updateBooking } from '@/lib/bookings-db';
import { getCoach } from '@/content/coaches';
import { canEdit, choices, collections, passwordOk, read, sessionValue, signedIn, write } from './store';

export async function signIn(fd: FormData) {
  if (!passwordOk(String(fd.get('password') ?? ''))) redirect('/login?error=wrong');
  (await cookies()).set('mk_cms', sessionValue(), { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 12 });
  redirect('/app');
}

export async function signOut() {
  (await cookies()).delete({ name: 'mk_cms', path: '/' });
  redirect('/login');
}

// Every write checks the login, the collection name and the item index again: actions are public endpoints.
async function guard(name: string) {
  if (!(await signedIn())) redirect('/login');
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
  if (!Array.isArray(data) || !data[index]) redirect(`/app/content#${name}`);
  write(name, data.filter((_, i) => i !== index));
  revalidatePath('/', 'layout');
  redirect(`/app/content?deleted=${name}#${name}`);
}

export async function setBooking(ref: string, fd: FormData) {
  if (!(await signedIn())) redirect('/login');
  const status = String(fd.get('status')) as Status;
  if (!(status in statusLabel)) throw new Error('Unknown status');
  const ok = await updateBooking(ref, { status, note: String(fd.get('note') ?? '').trim().slice(0, 2000) || undefined });
  if (!ok) redirect('/app/bookings');
  redirect(`/app/bookings/${ref}?saved=1`);
}

export async function addAvailability(coach: string, fd: FormData) {
  if (!(await signedIn())) redirect('/login');
  if (!getCoach(coach)) throw new Error('Unknown coach');
  const date = String(fd.get('date') ?? '');
  const times = [...fd.getAll('time').map(String), String(fd.get('other') ?? '')].filter(Boolean);
  const before = (await getAvailability())[coach] ?? [];
  const after = addSlots(before, date, times, Number(fd.get('weeks') ?? 1));
  if (!times.length || after.length === before.length) redirect(`/app/availability?coach=${coach}&error=1`);
  await setAvailability(coach, after);
  redirect(`/app/availability?coach=${coach}&added=${after.length - before.length}`);
}

export async function removeSlot(coach: string, at: string) {
  if (!(await signedIn())) redirect('/login');
  if (!getCoach(coach)) throw new Error('Unknown coach');
  await setAvailability(coach, ((await getAvailability())[coach] ?? []).filter((s) => s !== at));
  redirect(`/app/availability?coach=${coach}`);
}
