// Reads site content from Payload and returns it in the shapes the pages already use (see src/content/*.ts types).
import { cache } from 'react';
import { getPayload } from 'payload';
import config from '@payload-config';
import type { Coach } from '@/content/coaches';
import type { Book, Course } from '@/content/library';
import type { Service } from '@/content/services';
import type { AreaSlug } from '@/content/areas';

type Row = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
const texts = (a?: { text: string }[] | null) => (a ?? []).map((x) => x.text);

export const cms = cache(async () => {
  const payload = await getPayload({ config });
  const all = (collection: 'coaches' | 'books' | 'courses' | 'services' | 'testimonials') =>
    payload.find({ collection, limit: 200, depth: 1, sort: 'order', pagination: false }).then((r) => r.docs as Row[]);
  const [c, b, co, s, t] = await Promise.all([all('coaches'), all('books'), all('courses'), all('services'), all('testimonials')]);

  const coaches: Coach[] = c.map((d) => ({
    slug: d.slug, name: d.name, headline: d.headline, who: d.who, bio: d.bio, training: texts(d.training),
    city: d.city ?? null, areas: d.areas ?? [], photo: d.photo?.url ?? undefined, gender: d.gender,
    languages: d.languages ?? [], formats: d.formats ?? [], nextFree: d.nextFree ?? '', roles: d.roles ?? [],
    linkedin: d.linkedin ?? undefined, inMatching: !!d.inMatching,
  }));
  const books: Book[] = b.map((d) => ({
    slug: d.slug, title: d.title, author: d.author, authorSlug: d.authorSlug ?? '', language: d.language, summary: d.summary,
    buyUrl: d.buyUrl, shop: d.shop, tone: d.tone === 'navy' ? '' : d.tone, next: { label: d.next?.label ?? '', href: d.next?.href ?? '' },
  }));
  const courses: Course[] = co.map((d) => ({
    slug: d.slug, title: d.title, heading: d.heading, forWho: d.forWho, art: d.art, area: d.area ?? '',
    learn: texts(d.learn), learn2: d.learn2?.title ? { title: d.learn2.title, items: texts(d.learn2.items) } : undefined,
    changes: d.changes?.length ? texts(d.changes) : undefined, format: texts(d.format), facilitator: d.facilitator || undefined,
  }));
  const services: Service[] = s.map((d) => ({
    slug: d.slug, title: d.title, kind: d.kind, label: d.label, line: d.line, quote: d.quote || undefined, intro: d.intro,
    points: (d.points ?? []).map((p: Row) => ({ title: p.title, items: texts(p.items) })),
    format: d.format?.length ? texts(d.format) : undefined, area: d.area || undefined, source: d.source ?? '',
  }));
  const quotes = t.map((d) => ({ text: d.text as string, name: d.name as string, role: (d.role ?? '') as string, coaches: texts(d.coaches) }));

  return {
    coaches, books, courses, services, quotes,
    getCoach: (slug: string) => coaches.find((x) => x.slug === slug),
    coachesIn: (area: string) => coaches.filter((x) => x.areas.includes(area as AreaSlug)),
    getBook: (slug: string) => books.find((x) => x.slug === slug),
    getCourse: (slug: string) => courses.find((x) => x.slug === slug),
    getService: (slug: string) => services.find((x) => x.slug === slug),
  };
});
