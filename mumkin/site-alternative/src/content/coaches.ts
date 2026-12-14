// Mirrors the planned Payload `coaches` collection. Bios are drafts from the copy plan, for each coach to approve.
// SAMPLE fields (languages, formats, nextFree) are preview placeholders until coaches confirm them.
import type { AreaSlug } from './areas';
import data from './data/coaches.json' with { type: 'json' };

export type Role = 'senior' | 'manager' | 'owner' | 'professional' | 'student' | 'parent' | 'other';

export type Coach = {
  slug: string;
  name: string;
  headline: string;
  who: string;
  bio: string;
  training: string[];
  city: 'Islamabad' | 'Riyadh' | null;
  areas: AreaSlug[];
  photo?: string;
  gender: 'woman' | 'man';
  languages: string[]; // SAMPLE
  formats: ('Online' | 'In person')[]; // SAMPLE
  nextFree: string; // SAMPLE
  roles: Role[]; // SAMPLE: who they help, for Find my match (Q3)
  linkedin?: string;
  inMatching: boolean;
};

// Edited in /admin. Muhammad Abdul Rab stays out of Find my match (inMatching false) until his areas are confirmed.
export const coaches = data as Coach[];

export const getCoach = (slug: string) => coaches.find((c) => c.slug === slug);
export const initials = (name: string) =>
  name.split(' ').filter((w) => w.length > 2 || w === name.split(' ')[0]).map((w) => w[0]).slice(0, 2).join('');
export const coachesIn = (area: string) => coaches.filter((c) => c.areas.includes(area as AreaSlug));
