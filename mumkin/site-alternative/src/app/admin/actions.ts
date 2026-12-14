'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { parse, save, shapeOf, type Json } from '@/lib/cms';
import { canEdit, choices, collections, passwordOk, read, sessionValue, signedIn, write } from './store';

export async function signIn(fd: FormData) {
  if (!passwordOk(String(fd.get('password') ?? ''))) redirect('/admin?error=wrong');
  (await cookies()).set('mk_cms', sessionValue(), { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/admin', maxAge: 60 * 60 * 12 });
  redirect('/admin');
}

export async function signOut() {
  (await cookies()).delete({ name: 'mk_cms', path: '/admin' });
  redirect('/admin');
}

// Every write checks the login, the collection name and the item index again: actions are public endpoints.
async function guard(name: string) {
  if (!(await signedIn())) redirect('/admin');
  if (!(name in collections)) throw new Error('Unknown collection');
  if (!canEdit) throw new Error('Editing is turned off on the live site.');
}

export async function saveItem(name: string, index: number, fd: FormData) {
  await guard(name);
  const data = read(name);
  const back = `/admin/${name}/${index === -1 ? 'new' : index}`;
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
  redirect(`/admin/${name}/${at}?saved=1`);
}

export async function deleteItem(name: string, index: number) {
  await guard(name);
  const data = read(name);
  if (!Array.isArray(data) || !data[index]) redirect(`/admin#${name}`);
  write(name, data.filter((_, i) => i !== index));
  revalidatePath('/', 'layout');
  redirect(`/admin?deleted=${name}#${name}`);
}
