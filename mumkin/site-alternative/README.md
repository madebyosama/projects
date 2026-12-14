# Mumkin site (preview): alternative version

> This is the first build, exactly as it was before the Figma redesign: arch portraits, navy bands, three-ways-in, no CMS. The current site is in [`../site`](../site), and its README records everything that changed.

Frontend for the Mumkin coaching site: Next.js 16, plain CSS on the Mumkin design system. Local only, no CMS or database yet.

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # Find my match rules, incl. the worked example from the questionnaire doc
npm run build
```

## Where things are

| Path | What |
|---|---|
| `src/content/` | All content. Shaped like the planned Payload collections (`coaches`, `areas`, `books`, `courses`, `testimonials`, `site` global), so the CMS can replace these files later without touching the pages |
| `src/styles/tokens.css`, `components.css` | The design system, copied unchanged from `Mumkin design system.zip` (Google Fonts `@import` removed; fonts load via `next/font`) |
| `src/app/globals.css` | Site layer: layout, responsive rules, and the parts the design system lists as still to design |
| `src/lib/match.ts` | Find my match: filters, score out of 100, labels, relaxing rules |
| `public/images/` | Coach portraits (design system + pitch) and scene photos from the pitch |

## Preview rules in the content

- Prices show as `PKR 00,000` / `SAR 000`; bank details are dummies; free times are samples (`SlotPicker.tsx`).
- Languages, formats, roles and next-free times per coach are marked `SAMPLE` in `coaches.ts`.
- Forms check fields and show the confirmation but send nothing.
- No "PCC" or Verified badge: profiles say "Credential check in progress".
- Only the one quote published on mumkin.co. No invented coaches, numbers or client logos.
- Search engines blocked (`robots` in `layout.tsx`).

## Before showing a real audience

- Scene photos (`public/images/scenes/`) come from the pitch; their source and licence need checking.
- Saad Haque's portrait comes from the pitch file; confirm it's the approved photo.
