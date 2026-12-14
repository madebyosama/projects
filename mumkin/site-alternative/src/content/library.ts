// Mirrors the planned Payload `books`, `courses` and `testimonials` collections. Edited in /admin.
import booksData from './data/books.json' with { type: 'json' };
import coursesData from './data/courses.json' with { type: 'json' };
import quotesData from './data/quotes.json' with { type: 'json' };

export type Book = {
  slug: string; title: string; author: string; authorSlug: string; language: 'English' | 'Urdu';
  summary: string; buyUrl: string; shop: string; cover?: string; tone: '' | 'c2' | 'c3'; next: { label: string; href: string };
};

export const books = booksData as Book[];

export type Course = {
  slug: string; title: string; heading: string; forWho: string; art: 'lead' | 'empower' | 'parent';
  learn: string[]; learn2?: { title: string; items: string[] }; changes?: string[]; format: string[];
  facilitator?: string; area: string;
};

export const courses = coursesData as Course[];

// Only quotes published on mumkin.co, word for word.
export const quotes = quotesData as { text: string; name: string; role: string; coaches: string[] }[];

export const getBook = (slug: string) => books.find((b) => b.slug === slug);
export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
