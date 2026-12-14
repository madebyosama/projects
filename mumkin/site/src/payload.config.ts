import path from 'path';
import { fileURLToPath } from 'url';
import { buildConfig, type CollectionConfig, type Field } from 'payload';
import { sqliteAdapter } from '@payloadcms/db-sqlite';
import { revalidatePath } from 'next/cache';
import sharp from 'sharp';
import { areas } from './content/areas';
import { seed } from './seed';

const dirname = path.dirname(fileURLToPath(import.meta.url));

// Any edit in the admin refreshes every page of the site.
const refresh = { afterChange: [() => revalidatePath('/', 'layout')], afterDelete: [() => revalidatePath('/', 'layout')] };
const publicRead = { read: () => true };
const slug: Field = { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { position: 'sidebar', description: 'Part of the page address, e.g. /coaches/hina-farhan' } };
const order: Field = { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar', description: 'Lower numbers show first' } };
const list = (name: string, label?: string): Field => ({ name, label, type: 'array', fields: [{ name: 'text', type: 'text', required: true }] });
const areaOptions = areas.map((a) => ({ label: a.name, value: a.slug }));

const Users: CollectionConfig = { slug: 'users', auth: true, admin: { useAsTitle: 'email' }, fields: [] };

const Media: CollectionConfig = {
  slug: 'media', access: publicRead, upload: { mimeTypes: ['image/*'] },
  fields: [{ name: 'alt', type: 'text', required: true }],
};

const Coaches: CollectionConfig = {
  slug: 'coaches', access: publicRead, hooks: refresh,
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'headline', 'city', 'inMatching'] },
  defaultSort: 'order',
  fields: [
    slug, order,
    { name: 'name', type: 'text', required: true },
    { name: 'headline', type: 'text', required: true, admin: { description: 'Short title, e.g. "Executive & leadership coach"' } },
    { name: 'who', label: 'Who I help', type: 'textarea', required: true },
    { name: 'bio', type: 'textarea', required: true },
    list('training', 'Training and credentials'),
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { type: 'row', fields: [
      { name: 'city', type: 'select', options: ['Islamabad', 'Riyadh'] },
      { name: 'gender', type: 'select', required: true, options: [{ label: 'Woman', value: 'woman' }, { label: 'Man', value: 'man' }] },
    ] },
    { name: 'areas', type: 'select', hasMany: true, required: true, options: areaOptions, admin: { description: 'First 3 count most in Find my match' } },
    { name: 'languages', type: 'select', hasMany: true, required: true, options: ['English', 'Urdu', 'Arabic'] },
    { name: 'formats', type: 'select', hasMany: true, required: true, options: ['Online', 'In person'] },
    { name: 'roles', label: 'Clients they work with', type: 'select', hasMany: true, options: ['senior', 'manager', 'owner', 'professional', 'student', 'parent', 'other'] },
    { name: 'nextFree', label: 'Next free call (sample)', type: 'text', admin: { description: 'Format: Tue 16 Dec, 4:00 pm. Replaced by real availability later.' } },
    { name: 'linkedin', type: 'text' },
    { name: 'inMatching', label: 'Show in Find my match', type: 'checkbox', defaultValue: true },
  ],
};

const Books: CollectionConfig = {
  slug: 'books', access: publicRead, hooks: refresh, admin: { useAsTitle: 'title' }, defaultSort: 'order',
  fields: [
    slug, order,
    { name: 'title', type: 'text', required: true },
    { type: 'row', fields: [
      { name: 'author', type: 'text', required: true },
      { name: 'authorSlug', label: 'Author coach slug', type: 'text' },
      { name: 'language', type: 'select', required: true, options: ['English', 'Urdu'] },
    ] },
    { name: 'summary', type: 'textarea', required: true },
    { type: 'row', fields: [
      { name: 'buyUrl', label: 'Buy link', type: 'text', required: true },
      { name: 'shop', type: 'text', required: true, defaultValue: 'Gufhtugu' },
    ] },
    { name: 'tone', label: 'Cover colour', type: 'select', options: [{ label: 'Navy', value: 'navy' }, { label: 'Light', value: 'c2' }, { label: 'Blue', value: 'c3' }], defaultValue: 'navy' },
    { name: 'next', label: 'Next step link', type: 'group', fields: [{ name: 'label', type: 'text' }, { name: 'href', type: 'text' }] },
  ],
};

const Courses: CollectionConfig = {
  slug: 'courses', access: publicRead, hooks: refresh, admin: { useAsTitle: 'title' }, defaultSort: 'order',
  fields: [
    slug, order,
    { name: 'title', type: 'text', required: true },
    { name: 'heading', type: 'text', required: true },
    { name: 'forWho', label: 'Who it’s for', type: 'textarea', required: true },
    { name: 'art', label: 'Card art', type: 'select', required: true, options: ['lead', 'empower', 'parent'] },
    { name: 'area', type: 'select', options: areaOptions },
    list('learn', 'What you’ll learn'),
    { name: 'learn2', label: 'Second learning list (optional)', type: 'group', fields: [{ name: 'title', type: 'text' }, list('items')] },
    list('changes', 'What changes'),
    list('format'),
    { name: 'facilitator', label: 'Facilitator coach slug', type: 'text' },
  ],
};

const Services: CollectionConfig = {
  slug: 'services', access: publicRead, hooks: refresh, admin: { useAsTitle: 'title', defaultColumns: ['title', 'kind', 'label'] }, defaultSort: 'order',
  fields: [
    slug, order,
    { name: 'title', type: 'text', required: true },
    { type: 'row', fields: [
      { name: 'kind', type: 'select', required: true, options: [{ label: 'For organisations', value: 'organisations' }, { label: 'For individuals', value: 'individuals' }] },
      { name: 'label', type: 'text', required: true, admin: { description: 'e.g. "2-day workshop"' } },
    ] },
    { name: 'line', label: 'One-line summary', type: 'text', required: true },
    { name: 'quote', label: 'Quote from mumkin.co (word for word)', type: 'text' },
    { name: 'intro', type: 'textarea', required: true },
    { name: 'points', type: 'array', fields: [{ name: 'title', type: 'text', required: true }, list('items')] },
    list('format'),
    { name: 'area', label: 'Related coaching area', type: 'select', options: areaOptions },
    { name: 'source', label: 'Source page on mumkin.co', type: 'text' },
  ],
};

const Testimonials: CollectionConfig = {
  slug: 'testimonials', access: publicRead, hooks: refresh, admin: { useAsTitle: 'name' }, defaultSort: 'order',
  fields: [
    order,
    { name: 'text', label: 'Quote (word for word, with the client’s consent)', type: 'textarea', required: true },
    { name: 'name', type: 'text', required: true },
    { name: 'role', type: 'text' },
    list('coaches', 'Coached by (coach slugs)'),
  ],
};

export default buildConfig({
  admin: { user: Users.slug, importMap: { baseDir: path.resolve(dirname) }, meta: { titleSuffix: ' · Mumkin CMS' } },
  collections: [Coaches, Services, Courses, Books, Testimonials, Media, Users],
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  // shortcut: SQLite file for the local preview; switch to @payloadcms/db-postgres (Neon) before deploying, see HANDOFF Wave 0
  db: sqliteAdapter({ client: { url: process.env.DATABASE_URL || 'file:./mumkin.db' }, wal: true, busyTimeout: 5000 }),
  upload: { limits: { fileSize: 5_000_000 } },
  sharp,
  onInit: async (payload) => {
    if (!(await payload.count({ collection: 'coaches' })).totalDocs) await seed(payload);
  },
});
