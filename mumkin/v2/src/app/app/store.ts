// Server-only helpers for /app: the content files, field choices and labels, and the password check.
import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import path from 'node:path';
import { createHash, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { connection } from 'next/server';
import { areas } from '@/content/areas';
import type { Choices, Json } from '@/lib/cms';

export const collections: Record<string, string> = { coaches: 'Coaches', books: 'Books', courses: 'Workshops', 'workshop-history': 'Past workshops', quotes: 'Quotes', site: 'Site settings' };

// shortcut: saves into src/content/data, so editing works on the dev server and changes go live by commit + deploy; move to a database if Mumkin must edit the live site
export const canEdit = process.env.NODE_ENV !== 'production';

const file = (name: string) => path.join(process.cwd(), 'src/content/data', `${name}.json`);
export const read = (name: string): Json => JSON.parse(readFileSync(file(name), 'utf8'));
export function write(name: string, data: Json) {
  writeFileSync(file(name) + '.tmp', JSON.stringify(data, null, 2) + '\n');
  renameSync(file(name) + '.tmp', file(name)); // never leave a half-written file
}

export function choices(name: string): Choices {
  if (name === 'site') return {}; // site has free-text fields only, e.g. any office city
  const coachList = read('coaches') as { slug: string; name: string }[];
  const coach = Object.fromEntries(coachList.map((c) => [c.slug, c.name]));
  const area = Object.fromEntries(areas.map((a) => [a.slug, a.name]));
  const same = (...v: string[]) => Object.fromEntries(v.map((x) => [x, x]));
  return {
    gender: { woman: 'Woman', man: 'Man' }, city: same('Islamabad', 'Riyadh'),
    areas: area, area, languages: same('English', 'Urdu', 'Arabic'), language: same('English', 'Urdu'), formats: same('Online', 'In person'),
    roles: { senior: 'Senior leader', manager: 'Manager', owner: 'Business owner', professional: 'Professional', student: 'Student', parent: 'Parent', other: 'Other' },
    tone: { '': 'Navy', c2: 'Light', c3: 'Blue' }, art: { lead: 'Leading', empower: 'Empower', parent: 'Parenting' },
    coaches: coach, authorSlug: { '': 'Not a Mumkin coach', ...coach }, facilitator: coach,
    kind: same('Workshop', 'Majlis', 'Corporate Majlis', 'Introductory session'),
    workshop: { '': 'None', ...Object.fromEntries((read('courses') as { slug: string; title: string }[]).map((c) => [c.slug, c.title])) },
  };
}

export const labels: Record<string, string> = {
  who: 'Who they help', training: 'Training and credentials (one per line)', areas: 'Coaching areas (first 3 count most in Find my match)',
  formats: 'Formats (sample)', languages: 'Languages (sample)', roles: 'Clients they work with (sample)', nextFree: 'Next available call (sample)',
  inMatching: 'Show in Find my match', photo: 'Photo path, e.g. /images/coaches/hina-farhan.webp', linkedin: 'LinkedIn link',
  authorSlug: 'Author (Mumkin coach)', buyUrl: 'Buy link', tone: 'Cover colour', next: 'Next step link', forWho: 'Who it’s for',
  learn: 'What you’ll learn (one per line)', learn2: 'Second learning list (optional)', changes: 'What changes (one per line)',
  format: 'Format (one per line)', art: 'Card art', text: 'Text (word for word)', coaches: 'Coached by', footerLine: 'Footer line',
  slug: 'Slug: part of the page address, e.g. /coaches/hina-farhan', items: 'Items (one per line)',
};

const token = () => createHash('sha256').update(`mumkin-cms:${process.env.CMS_PASSWORD}`).digest();
export const passwordOk = (p: string) => !!process.env.CMS_PASSWORD && timingSafeEqual(createHash('sha256').update(`mumkin-cms:${p}`).digest(), token());
export async function signedIn() {
  await connection(); // staff pages read the clock and files: always render per request
  const c = (await cookies()).get('mk_cms')?.value ?? '';
  return !!process.env.CMS_PASSWORD && /^[0-9a-f]{64}$/.test(c) && timingSafeEqual(Buffer.from(c, 'hex'), token());
}
export const sessionValue = () => token().toString('hex');
