// Loads the content in src/content/*.ts into Payload. Runs from onInit when the database has no coaches yet.
// Skips anything that already exists, so it never overwrites edits made in the admin.
import path from 'path';
import type { Payload } from 'payload';
import { coaches } from './content/coaches';
import { books, courses, quotes } from './content/library';
import { services } from './content/services';

const t = (a?: readonly string[]) => (a ?? []).map((text) => ({ text }));
export async function seed(payload: Payload) {
async function upsert(collection: 'coaches' | 'books' | 'courses' | 'services', slug: string, data: Record<string, unknown>) {
  const found = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1 });
  if (found.docs.length) return payload.logger.info(`skip ${collection}/${slug}`);
  await payload.create({ collection, data: { slug, ...data } as never });
  payload.logger.info(`added ${collection}/${slug}`);
}

for (const [i, c] of coaches.entries()) {
  let photo: number | undefined;
  if (c.photo) {
    const filePath = path.resolve(process.cwd(), 'public', c.photo.replace(/^\//, ''));
    const existing = await payload.find({ collection: 'media', where: { filename: { equals: path.basename(filePath) } }, limit: 1 });
    photo = (existing.docs[0] ?? await payload.create({ collection: 'media', data: { alt: `${c.name}, ${c.headline.toLowerCase()}` }, filePath })).id as number;
  }
  const { slug, photo: _p, training, ...rest } = c; void _p;
  await upsert('coaches', slug, { ...rest, order: i, photo, training: t(training) });
}
for (const [i, b] of books.entries()) {
  const { slug, tone, cover: _c, ...rest } = b; void _c;
  await upsert('books', slug, { ...rest, order: i, tone: tone || 'navy' });
}
for (const [i, c] of courses.entries()) {
  const { slug, learn, learn2, changes, format, ...rest } = c;
  await upsert('courses', slug, { ...rest, order: i, learn: t(learn), changes: t(changes), format: t(format), learn2: learn2 ? { title: learn2.title, items: t(learn2.items) } : undefined });
}
for (const [i, s] of services.entries()) {
  const { slug, points, format, ...rest } = s;
  await upsert('services', slug, { ...rest, order: i, format: t(format), points: points.map((p) => ({ title: p.title, items: t(p.items) })) });
}
if (!(await payload.count({ collection: 'testimonials' })).totalDocs) {
  for (const [i, q] of quotes.entries()) await payload.create({ collection: 'testimonials', data: { ...q, order: i, coaches: t(q.coaches) } });
  payload.logger.info(`added ${quotes.length} testimonials`);
}
if (!(await payload.count({ collection: 'users' })).totalDocs) {
  // shortcut: local preview login only; create real accounts and delete this one before going live
  await payload.create({ collection: 'users', data: { email: 'admin@mumkin.local', password: 'mumkin-preview' } });
  payload.logger.info('added admin user admin@mumkin.local / mumkin-preview');
}
}
