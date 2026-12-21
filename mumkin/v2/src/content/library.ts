// Mirrors the planned Payload `books`, `courses` and `testimonials` collections. Edited in /app.
import booksData from './data/books.json' with { type: 'json' };
import coursesData from './data/courses.json' with { type: 'json' };
import quotesData from './data/quotes.json' with { type: 'json' };
import historyData from './data/workshop-history.json' with { type: 'json' };

export type Book = {
  slug: string; title: string; author: string; authorSlug: string; language: 'English' | 'Urdu';
  summary: string; buyUrl: string; shop: string; cover?: string; tone: '' | 'c2' | 'c3'; next: { label: string; href: string };
  price: string; pages: string; tagline: string; taglineEn: string; credits: string[]; themes: string[]; editions: string[]; teasers: string[]; board: string; // teasers: YouTube Short ids. board: the cover board's colour (sampled from the cover), for the 3D book's edges
};

export const books = booksData as Book[];

export type Course = {
  slug: string; title: string; heading: string; forWho: string; art: 'lead' | 'empower' | 'parent';
  learn: string[]; learn2?: { title: string; items: string[] }; changes?: string[]; format: string[];
  facilitator?: string; area: string; image: string; imageAlt: string;
};

export const courses = coursesData as Course[];

// Only quotes published on mumkin.co, word for word.
// short: one whole sentence lifted word for word from text, for places with room for three lines.
export const quotes = quotesData as { text: string; name: string; role: string; coaches: string[]; short?: string }[];

// Past sessions from YouTube and mumkin.co. date is YYYY-MM-DD, or YYYY-MM / YYYY when only that is known. video is a YouTube id.
export type PastWorkshop = { title: string; date: string; kind: string; presenters: string; coaches: string[]; video: string; workshop: string };
export const history = historyData as PastWorkshop[];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const when = (d: string) => { const [y, m, day] = d.split('-'); return [day && Number(day), m && MONTHS[Number(m) - 1], y].filter(Boolean).join(' '); };

export const getBook = (slug: string) => books.find((b) => b.slug === slug);
export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
