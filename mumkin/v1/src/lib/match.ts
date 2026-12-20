// Find my match rules, from "Mumkin Find my match questionnaire.md" (filters, score out of 100, labels).
// Type-only imports so `node --test` can run the self-check without the Next toolchain.
import type { Coach, Role } from '../content/coaches';
import type { AreaSlug } from '../content/areas';

export type Answers = {
  picks: (AreaSlug | 'unsure')[]; // Q2, up to 2, in order
  role?: Role; // Q3
  meet?: 'online' | 'islamabad' | 'riyadh' | 'either'; // Q4
  langs?: string[]; // Q5
  gender?: 'woman' | 'man'; // Q6
};
export type Result = { coach: Coach; score: number; label: 'Strong match' | 'Good match'; reasons: string[] };
export type Outcome = { results: Result[]; relaxed: ('city' | 'language')[] };

const TODAY = new Date(2026, 11, 14); // shortcut: sample availability is fixed to the preview week; use real slots with the booking system
function daysUntil(nextFree: string) {
  const m = nextFree.match(/(\d+) (\w+)/);
  if (!m) return Infinity;
  const d = new Date(2026, m[2] === 'Jan' ? 12 : 11, +m[1]);
  return Math.round((+d - +TODAY) / 864e5);
}

const AREA_REASON: Record<AreaSlug, string> = {
  executive: 'Works with senior leaders', leadership: 'Focuses on leading people', business: 'Works with business owners',
  career: 'Focuses on career changes', mindset: 'Focuses on confidence and mindset', 'life-transitions': 'Helps through big life changes',
  teams: 'Works on team communication', performance: 'Focuses on habits and focus', parenting: 'Supports parents and new mothers', wellbeing: 'Focuses on emotional wellbeing',
};
const ROLE_REASON: Record<Role, string> = {
  senior: 'Works with senior leaders', manager: 'Works with managers', owner: 'Works with business owners', professional: 'Works with working professionals',
  student: 'Works with people early in their careers', parent: 'Works with parents', other: 'Works with people in your situation',
};

function score(c: Coach, a: Answers, meetOnline: boolean) {
  let s = 0;
  const reasons: string[] = [];
  const top = c.areas.slice(0, 3);
  const [p1, p2] = a.picks;
  const areaPts = (p: AreaSlug, hi: number, lo: number) => (top.includes(p) ? hi : c.areas.includes(p) ? lo : 0);

  if (p1 === 'unsure' || (!p1 && !p2)) {
    if (c.areas.some((x) => x === 'life-transitions' || x === 'mindset')) { s += 20; reasons.push('Helps with broad goals'); }
  } else if (p1) {
    const main = areaPts(p1, 35, 20);
    // One area picked: worth up to 50, so a focused answer isn't penalised.
    const second = p2 && p2 !== 'unsure' ? areaPts(p2, 15, 8) : !p2 && top.includes(p1) ? 15 : 0;
    if (main) reasons.push(AREA_REASON[p1]);
    if (p2 && p2 !== 'unsure' && second) reasons.push(AREA_REASON[p2]);
    s += main + second;
  }
  if (a.role && c.roles.includes(a.role)) { s += 20; reasons.push(ROLE_REASON[a.role]); }
  const city = a.meet === 'islamabad' ? 'Islamabad' : a.meet === 'riyadh' ? 'Riyadh' : null;
  if (city && !meetOnline && c.city === city && c.formats.includes('In person')) { s += 10; reasons.push(`Meets in person in ${city}`); }
  else if ((!city || meetOnline) && c.formats.includes('Online')) { s += 10; reasons.push('Meets online'); }
  const extra = (a.langs ?? []).filter((l) => l !== 'English' && c.languages.includes(l));
  if (extra.length) { s += 10; reasons.push(`Coaches in ${extra.join(' and ')}`); }
  const d = daysUntil(c.nextFree);
  if (d <= 7) s += 10; else if (d <= 14) s += 5;
  return { s, reasons: [...new Set(reasons)].slice(0, 3) };
}

export function match(all: Coach[], a: Answers): Outcome {
  const relaxed: Outcome['relaxed'] = [];
  const city = a.meet === 'islamabad' ? 'Islamabad' : a.meet === 'riyadh' ? 'Riyadh' : null;
  const pass = (c: Coach, useCity: boolean, useLang: boolean) =>
    c.inMatching &&
    (!useCity || !city || (c.city === city && c.formats.includes('In person'))) &&
    (!useLang || !a.langs?.length || a.langs.some((l) => c.languages.includes(l))) &&
    (!a.gender || c.gender === a.gender); // gender is never relaxed silently

  let useCity = true, useLang = true;
  let pool = all.filter((c) => pass(c, useCity, useLang));
  if (pool.length < 3 && city) { useCity = false; relaxed.push('city'); pool = all.filter((c) => pass(c, useCity, useLang)); }
  if (pool.length < 3 && a.langs?.length) { useLang = false; relaxed.push('language'); pool = all.filter((c) => pass(c, useCity, useLang)); }

  const results = pool
    .map((c) => ({ c, ...score(c, a, !useCity) }))
    .filter((r) => r.s >= 40)
    .sort((x, y) => y.s - x.s || daysUntil(x.c.nextFree) - daysUntil(y.c.nextFree))
    .slice(0, 3)
    .map((r) => ({ coach: r.c, score: r.s, label: r.s >= 60 ? 'Strong match' as const : 'Good match' as const, reasons: r.reasons }));
  return { results, relaxed };
}
