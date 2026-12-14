# Mumkin design system

Mumkin is a coaching company in Islamabad and Riyadh. This system covers its three surfaces with one set of tokens and components:

1. **Coaching site**: find a coach, compare, book.
2. **Lead portal**: consultation inquiries, "Find my match", coach applications, corporate requests.
3. **Learning platform**: courses on Tutor LMS (phase 2), plus book sales.

It **evolves the approved pitch**, it doesn't replace it: same navy and blue, Stack Sans, the eyebrow-with-rule, the arch portrait crop and the decorative rings. Changes are listed under *What changed from the pitch*; anything marked **needs Mumkin's okay** is a new direction.

## Principles

1. **Start from the visitor's problem.** Someone searching for coaching arrives with a goal ("I want to lead better", "I'm a new mum and overwhelmed"). Every page opens on that goal, then shows the coaches who solve it.
2. **Real people, real proof.** Only Mumkin's real coaches, real photos, real testimonials with consent. No stock faces as coaches. No invented numbers: if a figure isn't confirmed, show the layout with a placeholder.
3. **One main action per screen.** Book a free call, enrol, order. Everything else is secondary.
4. **Show the price and the next step before asking for anything.** Price, length, language and next free time sit on the coach card.
5. **Trust before payment.** Payment is by bank transfer, so the flow is explicit: hold, transfer, send the ID, confirmation, with times at each step.
6. **Mobile first, slow-network friendly.** Most visitors arrive from WhatsApp and Instagram on phones. Sticky action bars, 44px targets, images under 120 KB.
7. **Accessible by default.** WCAG 2.2 AA. Colour never carries meaning alone.
8. **Ready for Urdu and Arabic.** Logical CSS properties, mirrored icons, Arabic fallback fonts, so RTL is a stylesheet, not a redesign.

## Voice

Warm, direct, plain. Second person. Short sentences. Name the outcome, not the method: "Lead a team that trusts you" beats "Executive coaching solutions". Prices with currency first: **PKR 15,000**, **SAR 450**. Times with zone: **4:00 pm PKT**. Sentence case everywhere except proper names.

## Colour

Two themes: **Light** (default) and **Navy band** (hero, featured course, footer, trust strip). Components read semantic tokens, so the same markup works on both.

| Role | Light | Navy band | Use |
|---|---|---|---|
| brand | #0B3882 | #FFFFFF | Primary buttons, headings, selected states |
| accent | #218BC5 | #7FC3EA | Icons, rules, large text only (3.8:1 on white) |
| accent-text | #14618F | #7FC3EA | Small links and eyebrows (6.7:1) |
| ink | #17283E | #FFFFFF | Body text (14.9:1) |
| ink-muted | #425976 | #C9DDF0 | Secondary text (7.2:1). Replaces the pitch's #6F92B8, which failed at 3.2:1 |
| surface-sky | #EDF6FC | #13539B | Section bands, selected rows |
| line / line-strong | #DCE7F2 / #CADAE9 | | Dividers, card borders |
| control-border | #6B84A3 | #AAC8E7 | Input outlines (3.9:1, meets 3:1 for controls) |
| focus | #B95512 | #F2A66B | Focus ring, 3px (4.8:1 on white) |
| clay | #B95512 | #F2A66B | Warm accent for "new", "early bird", featured. **Needs Mumkin's okay** |
| success / warning / danger | #1B7A4C / #8A5A00 / #B42318 | | Status text and icons, each with a soft background |

Rules: body text only in `ink` or `ink-muted`. `accent` never for text under 18px bold / 24px regular. On the navy band, `accent-text` only on the navy surface, not on `surface-sky` there (4.0:1 fails). Status always pairs colour with an icon and a word.

## Type

**Stack Sans Headline** (700) for headings, **Stack Sans Text** (400/600) for body and UI, **Stack Sans Notch** (700) for eyebrows and badges. Arabic and Urdu fall back to Noto Kufi Arabic (headings) and Noto Naskh Arabic (body).

| Style | Size/line | Use |
|---|---|---|
| display-xl | 64/68 | Home hero only (40/44 on mobile) |
| display | 48/52 | Page heroes (34/40 on mobile) |
| h1 / h2 / h3 / h4 | 40/46, 32/38, 24/30, 20/28 | Page, section, card, sub-card |
| body-lg / body / body-sm | 18/30, 16/26, 14/22 | Intros, default, meta |
| label / caption | 14/20 600, 13/20 | Form labels, help and meta |
| eyebrow / badge | 12/16, .095em tracking, uppercase | Section kicker with 22px rule; badges |
| price | 24/28, tabular | Prices on cards and buy boxes |

Line length 60–75 characters (`container-text` 720px). Numbers tabular in tables and prices.

## Spacing and grid

4px base: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96 (`space-1` … `space-24`). Section padding 96px desktop, 64px mobile (the pitch used 120px; tightened so more fits above the fold on laptops).

Grid: 12 columns, max width 1280px, gutters 40px desktop / 20px mobile. Breakpoints 480, 768, 1024, 1280. Coach and course cards: 3 across ≥1024, 2 across ≥768, 1 below (coach list rows on phones).

## Radii and elevation

`xs` 2 (tags), `sm` 5 (buttons, inputs: the brand's 5px), `md` 8 (cards), `lg` 16 (panels, sheets), `arch` 320 (portrait arch top), `pill` 999 (chips, badges). Shadows are soft and navy-tinted: `shadow-1` cards at rest, `shadow-2` hover and dropdowns, `shadow-3` modals and sticky bars. Prefer borders to shadows on content cards.

## Iconography

The pitch used Font Awesome Free. Ship a **subset as inline SVG** (about 40 icons) so pages don't load the whole font: 1.75px stroke, 24px grid, round caps, `currentColor`. Sizes 16, 20, 24. Directional icons (arrows, chevrons) mirror in RTL. The previews use simple stand-in strokes; swap in the FA set when building.

## Photography

- **Real coaches only**, from a consistent shoot: the existing portraits use a **blue studio backdrop**, chest-up, natural expression. Keep that for every new coach so the grid looks like one team.
- Portrait 4:5, minimum 1200×1500, exported 720px WebP under 80 KB. Profile header uses the **arch crop** (`radius-arch` top corners).
- Until a coach has a photo, use the **monogram** (initials on `surface-sky`), never a stock face or an avatar illustration.
- Session and workshop photos: real Mumkin events, with written consent from anyone recognisable. No stock "handshake" images.
- Alt text names the person and role: "Nayyer Abdul Rab, executive and leadership coach".

## Motion

150 ms for hover and press, 200–250 ms for panels and sheets, `ease-out` in, `ease-in` out. Nothing loops except the loading spinner. With `prefers-reduced-motion`, transitions become instant fades.

## Accessibility checklist

Contrast checked for every pair above. 3px focus ring on everything focusable. 44px targets. Labels above fields, errors in text with an icon and linked via `aria-describedby`. Disabled booking dates and times keep an `aria-label` that says why. Skip link, landmarks, one `h1` per page. Video lessons need captions; course PDFs need tagged text.

## What changed from the pitch

- **Darker secondary text** (#425976) and a darker small-link blue (#14618F) to pass AA.
- **Tighter section spacing** (96px instead of 120px).
- **Status colours** (success, warning, danger) added for booking and payment states.
- **Clay warm accent** for "new", "early bird" and the featured course. **Needs Mumkin's okay**; drop it and use `accent` if they prefer.
- **Custom booking** (calendar, holds, bank transfer, admin table) replaces Cal.com in the proposal's "Approach A". **Changes scope; needs Mumkin's okay.**

Sample content in previews (prices, counts, times, bank details) is placeholder until Mumkin confirms it. Only Nayyer Abdul Rab, Faisal Yasin Khan and Muhammad Umair Akram have photos so far.
