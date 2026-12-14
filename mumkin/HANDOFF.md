# Mumkin website: handoff

> **The site is built:** [`site/`](site/) (Figma design with Payload CMS; its README covers how to run it and everything that was done). The earlier design is in [`site-alternative/`](site-alternative/).

> **Out of date. The current plan is [`plan/HANDOFF.md`](plan/HANDOFF.md):** start at "First preview plan". Since this file was written, the platform has moved to Next.js on Vercel, and books now link to Gufhtugu. Everything under "Still to plan" below has been planned.

Starting point for planning the new site. Facts and direction only. The detailed planning docs come later (see [Still to plan](#still-to-plan)).

## What we are building

The new website for Mumkin, a coaching company based in Islamabad and Riyadh.

**Main aim:** a better site than the pitch, built around what Mumkin and its visitors need. A visitor should quickly find the right coach, trust them, and book.

| Visitor | Needs to | Main action |
|---|---|---|
| Individual | Find a coach who fits their situation | Book a session |
| Organisation (HR, leaders) | See that Mumkin can help their team | Request a consultation |
| Coach | Understand the network and whether to join | Apply |

Mumkin's own team needs to update coaches, courses and books without a developer.

## What exists

| Path | What it is | How to use it |
|---|---|---|
| `index.html` | Coming soon page | Stays up until the new site launches |
| `assets/logo.png` | Logo, small PNG | Ask Mumkin for a vector version |
| `pitch/Mumkin - Website.html` | Clickable concept shown to the client | Reference only. **Not the new site** |
| `pitch/` proposal and agreement | Agreed scope, timeline and terms | Source of truth for scope |

Take content and lessons from the pitch. Do not copy its design or code.

**This repo is public:** that includes `pitch/` and this file. Do not add passwords, API keys, client personal data or a signed agreement.

## Scope in the proposal

**Phase 1: website and booking (weeks 1–4)**
- Home, About, Contact, For Business, Become a Coach
- Coach directory with search and filters, coach profiles, ten coaching-area pages
- "Find my match" questionnaire
- Booking through Cal.com or Calendly with Zoom or Meet links, for free and paid sessions, in Pakistan and KSA time zones
- Course and book pages (display only), testimonials
- Inquiry and application forms, SEO, analytics, content migration and redirects from mumkin.co

**Phase 2: learning platform (weeks 5–8)**
- Accounts, paid and free courses, video lessons, progress, quizzes, certificates, up to 3 courses

**Platform:** WordPress with a custom theme, and Tutor LMS for phase 2.

**Out of scope:** video sessions inside the site, mobile apps, a custom-coded platform, corporate seats, drip content, video production.

## Where to do better than the pitch

- Lead with the visitor's problem and real coaches, not general coaching language.
- Make coaches easy to compare: who they help, credentials, location, price and next availability. Languages and session format too, if Mumkin can supply them.
- Keep one clear main action per page.
- Show real proof: verified credentials, named testimonials, real photos.
- Design for phones first, and keep pages fast on mobile networks.
- Meet WCAG 2.2 AA for accessibility.

## Content: what is real and what is not

- **Coaches:** the concept has 10 real coaches and 4 invented ones (Kamal Rahman, Farhan Siddiqui, Adeel Farooq, Sana Mirza). Never publish the invented four. The proposal says 12+ coaches, so ask Mumkin for the rest.
- **Coach details:** the real bios were condensed for the pitch. Each coach should approve their own. Several have no photo or location, and Zoia Asif has no email.
- **Testimonials:** the four video cards are still images with no video. The one published quote is from Abubaker Sanaullah Yugovi.
- **Courses:** Leading by Coaching, Empower Yourself to Succeed, Intelligent Parenting. Prices, schedules and instructors are unconfirmed.
- **Books:** The Journey to Excellence is on the current site. Beyond Coaching and Distracted? are unconfirmed, and all covers are placeholders.

## Settle these first

1. **Design approval.** The proposal and agreement say the pitch concept is the approved design for phase 1. A new direction needs Mumkin's written agreement, and only one revision round is included.
2. **Agreement status.** The copy in `pitch/` is unsigned. Confirm it is signed, which phases it covers, and when the 8 weeks start.
3. **Payments.** Paid sessions are in phase 1, but the proposal only lists a payment gateway in phase 2. Check that the booking tool can take payments for a business in Pakistan or KSA before choosing it.
4. **Languages.** English only, or Urdu and Arabic too? Arabic and Urdu need right-to-left layouts, and neither is in the scope.
5. **Success measure.** Which matters most to Mumkin: sessions booked, business inquiries or course sales?
6. **Content owner.** Who at Mumkin supplies and approves content?

## Still to plan

We will work through these together, in this order. Nothing below is decided yet.

- [ ] **Full roadmap:** milestones, owners, dates
- [ ] **Sitemap:** pages, navigation, URLs, redirects
- [ ] **Features:** what each one does, must-have or later
- [ ] **Architecture:** hosting, theme, plugins, content types, booking, payments
- [ ] **Looks:** visual direction, references, imagery
- [ ] **Design system:** colours, type, spacing, components
- [ ] **Importants:** SEO, accessibility, speed, security, privacy, backups, analytics, launch checklist

**Next step:** settle the six questions above, then start the roadmap and sitemap.
