# Mumkin site (preview): alternative version

> This is the first build, exactly as it was before the Figma redesign: arch portraits, navy bands, three-ways-in. It now has its own small staff app at `/app` (below), not Payload. The current site is in [`../site`](../site), and its README records everything that changed.

Frontend for the Mumkin coaching site: Next.js 16, plain CSS on the Mumkin design system. Local only, no database: the staff app at `/app` manages bookings, availability and content.

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # Find my match rules, incl. the worked example from the questionnaire doc
npm run build
```

## The app (`/app`)

```bash
echo 'CMS_PASSWORD=choose-a-long-password' > .env.local   # without it, sign-in stays off
npm run dev      # then open http://localhost:3000/login
```

Staff sign in at `/login` with one password, then work in `/app`. It has its own sidebar layout, separate from the website's header and footer (the website's chrome is in `src/app/(site)/layout.tsx`). Sections:

- **Overview**: payments to check, bookings waiting for payment, upcoming confirmed, and the next sessions.

- **Bookings**: every booking from the site, upcoming or past, filtered by status. Open one to see the client, both time zones, the transaction ID and the receipt, then set *Confirmed* or *Cancelled* and add an internal note. Cancelling opens the time to other clients again.
- **Coaches**: a searchable table of coaches with their upcoming confirmed sessions and the next one. Open a coach to see each session in Pakistan and Saudi time, the client, and the booking reference, with links to edit their availability and profile.
- **Availability**: a searchable table of coaches. Open one to add times (date picker, hour boxes, optional weekly repeat for up to 12 weeks) or remove them. All times are Pakistan time. Clients can pick open future times. Held times (payment pending) and booked ones show greyed out, and days with no times are crossed out. Clients never see who booked.
- **Content**: coaches, books, courses, quotes and site settings. Saves go to `src/content/data/*.json`, so commit the change and deploy to publish. Read only on a production build. Coaching areas stay in code, because Find my match and the filters depend on their slugs. In lists, clear every box in an item to remove it and fill the blank last item to add one. Photos are paths under `public/`, not uploads.

**Bookings data** is kept in `data/` (gitignored): `bookings.json`, `availability.json` and `receipts/`. It holds client details and bank receipts, so never commit it and back it up. All reads and writes are in `src/lib/bookings-db.ts`. To move to Supabase, replace that file. The booking rules (open times, form checks, references) are in `src/lib/booking.ts` and are tested.

Booking statuses: a free call is *Confirmed* straight away. A paid session is *Payment to check* if the client sent payment details, or *Waiting for payment* if they chose to pay later. Every booking except a cancelled one holds its time.

Not built yet: emails and WhatsApp messages (staff contact clients from the booking page), automatic expiry of unpaid holds, and real *Next free call* labels on coach cards (still the sample field in Content).

## Where things are

| Path | What |
|---|---|
| `src/content/` | All content. The data is in `data/*.json`, edited in `/app`. Shaped like the planned Payload collections (`coaches`, `areas`, `books`, `courses`, `testimonials`, `site` global), so the CMS can replace these files later without touching the pages |
| `src/styles/tokens.css`, `components.css` | The design system, copied unchanged from `Mumkin design system.zip` (Google Fonts `@import` removed; fonts load via `next/font`) |
| `src/components/hero-examples/` | Three hero concepts (A situation picker, B three random coaches, C navy quote + real next free call), stacked at the top of the home page for review. One folder each; delete the folder and its line in `index.tsx` to drop one |
| `src/app/globals.css` | Site layer: layout, responsive rules, and the parts the design system lists as still to design |
| `src/lib/match.ts` | Find my match: filters, score out of 100, labels, relaxing rules |
| `public/images/` | Coach portraits (design system + pitch) and scene photos from the pitch |

## Preview rules in the content

- Prices show as `PKR 00,000` / `SAR 000`; bank details are dummies. Booking times are real: they come from `/app/availability`.
- Languages, formats, roles and next-free times per coach are marked `SAMPLE` in `coaches.ts`.
- Bookings are saved to `data/`. The other forms (contact, become a coach, for business) check fields but send nothing.
- No "PCC" or Verified badge: profiles say "Credential check in progress".
- Only the one quote published on mumkin.co. No invented coaches, numbers or client logos.
- Search engines blocked (`robots` in `layout.tsx`).

## Before showing a real audience

- Scene photos (`public/images/scenes/`) come from the pitch; their source and licence need checking.
- Saad Haque's portrait comes from the pitch file; confirm it's the approved photo.
