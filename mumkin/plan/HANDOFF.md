# Mumkin website: handoff

Starting point for the new site. **To start building, go to the [First preview plan](#first-preview-plan).** The sections after it are background.

## What we are building

The new website for Mumkin, a coaching company based in Islamabad and Riyadh.

**Main aim:** a better site than the pitch, built around what Mumkin and its visitors need. A visitor should quickly find the right coach, trust them, and book.

| Visitor | Needs to | Main action |
|---|---|---|
| Individual | Find a coach who fits their situation | Book a session |
| Organisation (HR, leaders) | See that Mumkin can help their team | Request a consultation |
| Coach | Understand the network and whether to join | Apply |

Mumkin's own team needs to update coaches, courses and books without a developer.

## First preview plan

Rewritten 14 December 2026 for **Next.js on Vercel**. The WordPress version of this plan is saved as `HANDOFF (WordPress version, 14 Dec).md`.

**Goal:** Mumkin opens a private link on a phone or laptop and clicks through the real site, at final visual quality, from Home to a finished booking. They also watch a coach's details change live from the CMS.

### Start here in the morning

1. [ ] **Platform check, 10 minutes, before any code.** The signed proposal names WordPress and Tutor LMS, and lists "a custom-coded platform" as out of scope. Next.js on Vercel is a platform change, so Mumkin must agree to it in writing, the same way as the custom booking. Send them the note in [Platform change](#platform-change-to-agree-with-mumkin). Build the preview while you wait: the look, content and journeys carry over whichever platform they choose.
2. [ ] Unzip `Mumkin design system.zip` next to the site and open the Figma file: https://www.figma.com/design/wVpIaGLiBqCqXqSQGTiiLs/Mumkin-website-wireframes?node-id=5-3. On its **Website** page, two finished pages set the visual bar: **Home** (`node-id=2-2`: 390 px and 1440 px frames) and **Coach directory** (`node-id=4-2`: 390 px, phone filters, and 1440 px). Hide the "Why · rationale" layer before comparing. The **Sitemap** page is the one the link opens. The **Admin portal** page is empty, so the portal has no design yet.
3. [ ] Create a **private** GitHub repo `mumkin-site`. This planning repo is public, so the site and its seed content can't live in it.
4. [ ] Run [Wave 0](#build-order): create the app, the database and the first Vercel deploy. **Get a working preview link before building any page.**
5. [ ] Build the header, footer and buttons, then match the two Figma pages (Home and Coach directory). **Build nothing else until they look right at 390 px and 1440 px.**
6. [ ] Work down the [build order](#build-order).

### Next.js or Vite: Next.js

| Need | Next.js | Vite |
|---|---|---|
| ~40 pages that Google and WhatsApp link previews can read | Pages rendered on the server | A single-page app by default; SEO needs extra work |
| Forms, availability and booking endpoints | Route handlers in the same app | A separate backend |
| 107 redirects from mumkin.co | `redirects()` in `next.config` | Vercel config by hand |
| CMS and admin portal | Payload runs inside the Next app | No equivalent |
| Images and fonts | `next/image` (WebP, sizes) and `next/font` (self-hosted) | Plugins |
| Vercel | Made by the same company, zero config | Works, but static only |

### What the preview is

| Real in the preview | Looks real, runs on sample data | Not in the preview |
|---|---|---|
| Next.js app, all page templates, menus | Free times in the calendar | Saving bookings, holds, locks, bank checks |
| Coaches, areas, books, courses, quotes and posts, all editable in the CMS | Booking and payment steps | Sending email or WhatsApp |
| Directory search, filters, sort | Sample bookings in the portal | Accounts, video lessons, quizzes |
| Find my match, with the real scoring rules | Form confirmations | 107 redirects, analytics, all 46 blog posts |
| Buy buttons that open Gufhtugu | | Urdu and Arabic |

The code, content types and content carry into the final site. Only the sample-data parts get replaced.

**Preview rules**

- A slim bar on every page: "Preview: sample times and prices. Nothing is booked or sent."
- Forms check their fields and show the confirmation, but save and send nothing.
- Unknown prices show as `PKR 00,000` / `SAR 000`. Bank details are obvious dummies. Never invent a figure, credential or quote.
- Password on the whole site, and search engines blocked.

### Decisions

**Settled by Osama, 14 December**

- **Platform: Next.js with Payload CMS on Vercel**, replacing WordPress. Needs Mumkin's written okay (see [Platform change](#platform-change-to-agree-with-mumkin)).
- Custom booking, the management portal and the wider sitemap are in scope.
- **Books are not sold on the site.** Every buy button opens the publisher's shop, Gufhtugu.

**What the books decision removes:** `/books/order`, `/books/order/thank-you`, `/portal/orders`, stock, shipping, book payments and the shared transaction-ID register for orders. `Mumkin selling books and courses on one site.md` is out of date for books.

**What the platform decision changes:** the architecture doc's WordPress, Kinsta, WooCommerce, Tutor LMS, Secure Custom Fields and Interactivity API choices no longer apply. Its booking rules (holds, locks per 15-minute step, statuses, UTC times, payment check) still apply, built in Postgres instead of MySQL.

**Where the docs disagree, build this**

| Topic | Conflict | Use |
|---|---|---|
| Look | Pitch, design system, Figma | Figma, then design system. The pitch is reference only |
| Wording | Sitemap notes and copy plan | Copy plan |
| Time to pay | 24 hours or 12 hours | 30-minute hold, then 12 hours to pay (booking plan) |
| Booking steps | 3, 4 or 5 steps | 4: Choose a time, Your details, Pay, Done |
| Session count on cards | Shown from 5 or from 10 | "Sessions completed", from 10 |
| Find my match | 5 to 7 questions with budget, or 6 without | 6 questions, no budget |
| Main button on a coach card | View profile or Book | **Book a free call**; the name links to the profile |
| Business button | "Book a free consultation" or "Request a consultation" | **Request a consultation** |
| Form labels | "(required)" or "(optional)" | Mark only optional fields "(optional)" |
| Stories address | `/success-stories` or `/stories` | `/stories` |
| Blog topics | `/blog/area-name` clashes with `/blog/post-name` | `/blog/topic/area-name` |
| Courses | `/courses` and `/learn/course-name` | `/courses` is the public page; `/learn` is the phase 2 classroom |
| Founder names | Media plan says "Fatima Yasmin Khan" and "Umair Ahmed" | **Faisal Yasin Khan** and **Muhammad Umair Akram** |
| Fonts | `bundle.css` loads Google Fonts | Self-host with `next/font`; delete the `@import` |

### Build order

Finish each wave on phone and desktop before starting the next. **The site can be shown after any wave from 2 onwards.** Times are estimates.

| Wave | Build | Est. | Done when |
|---|---|---|---|
| **0. Set up** | App, database, CMS, tokens, fonts, password, first Vercel deploy | 2 h | The preview link opens behind a password and shows the header |
| **1. Match Figma** | Header, footer, buttons, cards, the two Figma pages | 3 h | Side by side with Figma, no visible difference |
| **2. Core journey** | Content types and seed, Home, directory, coach profile, Find my match and results, booking steps | 7 h | A visitor gets from Home to "Done" on a phone |
| **3. Rest of the public site** | Areas, For Business, Become a Coach, About, Contact, books, courses, stories, FAQ, blog, policies, 404 | 5 h | No dead link in any menu |
| **4. Portal** | Bookings collection, admin dashboard, Confirm and Decline, coach availability | 3 h | Mumkin can follow a booking from payment to confirmed |
| **5. Check and share** | [Checks](#checks-before-sending), fixes, link | 2 h | Every box ticked |

That is about 22 hours, so **more than one day**. For a review on the evening of 15 December (the first build day), show waves 0 to 2 plus For Business, and say the rest follows. If time runs short, cut in this order: coach compare, blog, portal, policy pages. Never cut the phone layout.

**Wave 0, step by step**

1. `npx create-payload-app@latest` → name `mumkin-site`, template **blank**, database **PostgreSQL** (not "Vercel Postgres": that adapter uses `@vercel/postgres`, which is deprecated). Use the Next.js version it installs; don't upgrade Next on its own.
2. On Vercel: import the repo, then add **Neon Postgres** and **Blob storage** from the Storage tab. Pull the keys locally with `vercel env pull .env.local`. Use a separate Neon branch for local work so the preview's data stays clean. Neon sets `DATABASE_URL`, the pooled address, which is the name the template already reads; keep it pooled, because every Vercel function opens its own connection.
3. Add `@payloadcms/storage-vercel-blob` so uploaded photos and covers go to Blob (Vercel's disk is wiped on every deploy). Pass `token: process.env.BLOB_READ_WRITE_TOKEN` and `clientUploads: true`. Without the token the plugin turns itself off with no error and files go to the disk. Without client uploads, files over Vercel's 4.5 MB request limit fail.
4. **Migrations.** Payload only creates tables by itself in development, never in production. Before the first deploy, run `npx payload migrate:create`, commit the `migrations` folder, and set Vercel's build command to `payload migrate && next build`. Repeat `migrate:create` after every change to a content type. Otherwise the first deploy has no tables and every page errors.
5. Copy `tokens.css` and `components/bundle.css` into `src/styles/`, delete the Google Fonts `@import`, and load Stack Sans Headline, Text and Notch with `next/font/google` (all three are in its list from Next 16.4.5, the oldest 16.x Payload 3.96 accepts). If the app ends up on Next 15, check first: download the WOFF2 files and use `next/font/local` if they're missing.
6. Add `src/proxy.ts` (`src/middleware.ts` if the installed Next is older than 16, which renamed it): a password prompt on every page (`PREVIEW_PASSWORD` in Vercel's settings) and an `X-Robots-Tag: noindex` header. Add `robots.ts` that disallows everything while `PREVIEW` is set. Guard `/admin` and `/api` too: Payload ignores a `Basic` header and logs in by its own cookie, so the two don't clash (checked in Payload 3.96). Only a script calling the API with a token would be blocked, and the preview has none.
7. Push. Open the preview link on your phone.

Learner dashboard and lesson screens stay out until phase 2 design in week 6, because the course content and the LMS choice aren't settled. If Mumkin wants to see them, show a Figma frame.

### Pages

About 40 addresses, but only about 20 layouts.

| Page | Address | Sections, in order | Main action | Wave |
|---|---|---|---|---|
| Home | `/` | Hero, three paths, areas, coaches, how it works, business band, proof, books and courses, closing band | Find my coach | 2 |
| Directory | `/coaches` | Search, area chips, filters, sort, cards, "Not sure?" band, compare tray (last) | Book a free call | 2 |
| Coach profile | `/coaches/name` | Header, how I can help, approach and credentials, sessions and calendar, quotes, books and courses, related coaches | Book a free call | 2 |
| Find my match | `/match` | Start, 6 questions | See my matches | 2 |
| Matches | `/match/results` | Answer chips, 3 cards with reasons, other options | Book a free call | 2 |
| Booking | `/book/name` | Time, details, pay, done; the free call skips pay | Send payment details | 2 |
| Areas hub and 10 areas | `/coaching`, `/coaching/area` | Hero, "Does this sound like you?", outcomes, coaches, related course or book | Book a free call | 3 |
| For Business | `/for-business` | Hero, programmes, how it works, proof, form, thank-you | Request a consultation | 3 |
| Become a Coach | `/become-a-coach` | Hero, who we look for, what you get, process, form, thank-you | Apply to join | 3 |
| About | `/about` | Meaning of Mumkin, beliefs, how we coach, approaches, founders | Find my coach | 3 |
| Contact | `/contact` | Form, WhatsApp, email, offices | Send my message | 3 |
| Books, book | `/books`, `/books/name` | Grid; cover, summary, author, next step | Buy at Gufhtugu | 3 |
| Courses, course | `/courses`, `/courses/name` | Cards; outline, instructor, format, interest form | Get the next dates | 3 |
| Stories | `/stories` | Quote cards | Find my coach | 3 |
| Blog, topic, post | `/blog/...` | List and article, with 3 existing posts | Find my coach | 3 |
| FAQ, 3 policies, 404 | `/faq` and others | Text layout; policies marked "Draft" | Find my coach | 3 |
| Portal, 4 screens | `/admin` (Payload) | See [Features](#features) | Confirm payment | 4 |

**Menu:** Coaches, Coaching areas, For Business, Courses, Books, About, Contact, plus the **Find my coach** button. Stories, Blog, FAQ, Become a Coach and policies go in the footer. Phones get a menu button and a sticky main action.

### Design

- **Order of trust:** Figma, then `tokens.css` and the component READMEs in the design system. If Figma and a token differ, use Figma, then update the token once.
- **Already specified (11):** Button, FormField, Hero, CoachCard, CoachCompare, FilterBar, AreaTile, ProfileHeader, BookingCalendar, BankTransferPayment, BookingStatus. Reuse `components/bundle.css`; don't rewrite it.
- **Still to design (12):** header and phone menu, footer, quote card, book card, course card, step list, question screen, match card, FAQ accordion, article layout, portal table, empty states. Build them from the same tokens.
- **Signature details to keep:** arch portrait crop, pale logo rings, eyebrow with a short rule, navy band sections. Use each with restraint, not in every section.
- **Avoid the template look:** no row after row of identical cards. Alternate white, sky and navy sections, and let real portraits lead.
- **Type:** Stack Sans, hosted on the site, not loaded from Google.
- **Clay accent:** use it only for the focus ring until Mumkin approves it.
- **Motion:** 150 to 250 ms on hover, panels and steps. No scroll effects. Respect reduced motion.
- **Screens to design for:** 390, 768, 1024 and 1440 px, phone first.
- **States:** every interactive part needs hover, focus, error, empty and loading.

### Content

**Source:** `Mumkin website copy and media plan.md` has English copy for every public page. Paste it, don't rewrite it. `[CONFIRM: ...]` must never appear on the site: leave the line out, or use the placeholders from the preview rules.

**Coaches: 10 real, 5 with photos**

| Coaches | Photo |
|---|---|
| Nayyer Abdul Rab, Faisal Yasin Khan, Muhammad Umair Akram | 720 px portraits in the design system (mumkin.co has only 400 px) |
| Muhammad Abdul Rab, Saad Haque | On mumkin.co/our-coaches |
| Hina Farhan, Nighat Fatima Haque, Sumaiya Afzal, Syeda Khoula Shafiq, Zoia Asif | None: use the initials tile |

- Never show the four invented coaches: Kamal Rahman, Farhan Siddiqui, Adeel Farooq, Sana Mirza.
- Don't show "PCC" or a Verified badge until the credential is checked. Show the training schools instead.
- Keep Muhammad Abdul Rab out of Find my match until his areas are confirmed.

**Books: 5 real titles.** Covers are on mumkin.co/books. These links opened on 14 December:

| Book | Buy button opens |
|---|---|
| Beyond Coaching | https://gufhtugu.com/beyond-coaching-recollections-of-a-coach/ |
| Distracted? | https://gufhtugu.com/distracted/ |
| Andar ki Dastak (Urdu) | https://gufhtugu.com/andar-ki-dastak/ |
| Tarbiyat ke Jadeed Usloob (Urdu) | https://gufhtugu.com/tarbiyat-ke-jadeed-asloob/ |
| The Journey to Excellence | **Not found on Gufhtugu.** Use Amazon for now: https://www.amazon.com/dp/B0G93RHCD6/ |

Label the button "Buy at Gufhtugu", open it in the same tab, and show no price, because the shop sets it.

**Everything else**

- **Courses:** Leading by Coaching, Empower Yourself to Succeed, Intelligent Parenting. No dates or prices.
- **Quotes:** only those published on mumkin.co, word for word. No video cards and no client logos. Leave out the 7,500+ hours counters until Mumkin gives a source.
- **Pictures:** real portraits and covers first. Free stock only for scenes, never as a coach or client. Keep a list of each photo's source.
- **Icons:** 10 area icons plus interface icons, as inline SVG in one line style.
- **Voice:** the visitor's problem first, short sentences, one main action per page.

### CMS: Payload

Payload runs inside the same Next.js app at `/admin`, stores content in Postgres and photos in Vercel Blob. Mumkin edits everything below without a developer. One login, one deploy, one bill, and the same admin becomes the booking portal.

| Content | Payload type | Fields |
|---|---|---|
| Coach | Collection `coaches` | Photo, name, slug, headline, who I help, situations, bio, areas (up to 3 top, others), approach, training, city, languages, formats, gender (optional), prices PKR and SAR, offers free call, accepting clients, in matching, LinkedIn, bio approved on (date) |
| Coaching area | Collection `areas` (10) | Name, slug, short line, heading, situations, outcomes, icon, related course or book |
| Book | Collection `books` | Cover, title, author (a coach), language, summary, buy link, shop name |
| Course | Collection `courses` | Who it's for, outline, outcomes, format, instructor (a coach), next date, price |
| Quote | Collection `testimonials` | Text, name, role, coach, area, consent date |
| Blog post | Collection `posts` | Title, body (rich text), area, author, date |
| Photos and files | Collection `media` | File, alt text (required), source and licence |
| Site details | Global `site` | Phone, WhatsApp, email, offices, social links, preview bar on or off |
| Match settings | Global `matching` | Weights and thresholds from the questionnaire doc |
| Page copy | Code in the preview; a global per page after approval | Hero lines, section text, button labels |
| Bookings (portal) | Collection `bookings` | Reference, coach, customer name, email, phone, session type, start (UTC), status, transaction ID, sender, receipt, notes |
| Users | Collection `users` | Role: admin, editor, coach |

- An empty field hides its line. It never leaves a gap or a label with nothing beside it.
- Coach, area, book and course link to each other through relationship fields, so one edit updates every page.
- Pages are statically rendered and refreshed when an editor saves: an `afterChange` hook calls `revalidatePath` for the pages that show that item.
- **Seed script** `src/seed/index.ts` loads the 10 coaches, 10 areas, 5 books, 3 courses, quotes, 3 posts, images and sample bookings from the copy plan. It updates by slug, so running it twice makes no duplicates. It builds the preview and later the staging site.
- **Editor test for the review:** change a coach's headline in `/admin` and show it update on the card and the profile.

### Features

| Feature | Preview | Final site |
|---|---|---|
| Directory | Real search, filters and sort; filters stay in the address (`?area=&city=&lang=`) | Same |
| Find my match | Real rules from the questionnaire doc, in `src/lib/match.ts` with a test against its worked example | Adds live availability; weights from the `matching` global |
| Calendar | Sample free, taken and held times from `GET /api/availability?coach=&from=&to=`; PKT or AST switch | Same address, real data from Postgres |
| Booking steps | All four screens, hold timer, errors, pay-later path | Holds, locks, emails, receipts |
| Forms | Field checks and confirmation | Saved in Payload, emailed, spam-protected |
| Books | Link out to Gufhtugu | Same, with clicks counted |
| Portal | Payload admin: dashboard, bookings list, booking with Confirm and Decline, coach availability; invented sample customers, clearly marked | All screens from the booking plan, roles, history log |
| WhatsApp | Direct chat button, once the number is confirmed | Same |

Most coaches have no confirmed languages or formats, so matching would look weak. For the preview, use marked sample values and replace them when coaches reply.

### Architecture

```
mumkin-site/                    private repo, deployed by Vercel
  src/app/(site)/               public pages: /, /coaches, /coaches/[slug], /match, /book/[slug], ...
  src/app/(payload)/admin/      Payload admin, also the booking portal
  src/app/api/                  availability, forms, later booking
  src/collections/  globals/    the content types above
  src/components/               Header, Footer, CoachCard, FilterBar, BookingCalendar, ...
  src/lib/                      match.ts, availability.ts, time zones
  src/styles/                   tokens.css, components.css (from bundle.css)
  src/seed/                     content, images, import script
```

- **Server components by default.** Only the interactive parts are client components: menu, filters, match questions, calendar, booking steps, compare tray. That keeps pages light on phone networks.
- **Plain CSS with the design tokens.** No Tailwind or UI kit: the tokens and `bundle.css` already exist. Class names stay as in the design system (`mk-btn`, `mk-eyebrow`).
- **Sample times** come from `/api/availability`, the address the real booking will use. Later only the data behind it changes.
- **Booking, final site:** a `slot_locks` table with a unique key on coach + 15-minute step, written in the same transaction as the booking, so the database refuses a double booking. A hold is expired when its `expires_at` has passed, checked in the query, so no timer is needed to free a time. Vercel Cron sends reminders.
- **Dependencies:** Next.js, Payload and its Postgres and Blob adapters. Nothing else until a need appears; Resend for email and Cloudflare Turnstile for spam come with real forms.
- **Right-to-left ready:** logical CSS properties (already in `bundle.css`) and every string in one place so Urdu and Arabic can be added.
- **Safety:** Payload access rules on every collection (coaches see only their own bookings), receipts in a private Blob store, real bank details and customer data never in the preview.
- **Missing files:** `booking-schema.sql` and `mumkin-co-redirects.csv` are named in the docs but aren't in this folder. Neither blocks the preview; find both before the booking build and launch.

#### Hosting and sharing

| Need | Use | Note |
|---|---|---|
| Preview link | Vercel deployment of the `main` branch, behind the middleware password | Vercel's own Password Protection is a paid add-on; the middleware does the same job free |
| Vercel plan | **Preview: Osama's free Hobby account. Launch: Pro, about $20 a month, paid by Mumkin** (ask at the review) | Hobby's terms are for non-commercial use, so keep the preview there briefly and move before launch: create Mumkin's Pro team and transfer the project, then re-add the Neon and Blob connections. Hobby also allows only one function region (fine with `sin1`) and cron jobs once a day, which only the final booking reminders need |
| Database | Neon Postgres from the Vercel Storage tab | The free tier covers the preview |
| Photos | Vercel Blob | Free on Hobby up to 1 GB, 10,000 reads, 2,000 uploads/list calls and 10 GB transfer a month. Over the limit it **stops working for 30 days** (no bill), so: the seed script skips images already uploaded, and don't browse the Blob dashboard much (it counts too) |
| Server region | **Singapore for both:** Neon `aws-ap-southeast-1`, and Vercel functions on `sin1` (`"regions": ["sin1"]` in `vercel.json`; the default is Washington). Pick it when creating the Neon project, because Neon's region can't be changed later | Vercel has Mumbai (`bom1`) but Neon has nothing in India or the Gulf, so a Mumbai function would talk to a far-away database. Frankfurt for both is the other option if most clients are in KSA. Pages are pre-built and served from Vercel's nearby edge, so the region mostly affects the admin and forms. Vercel has no Middle East region. Before storing real KSA customer data, check KSA's data protection rules on transfers abroad (see the architecture doc) |
| Domain | `preview.mumkin.co` or the `vercel.app` address; mumkin.co stays on the coming-soon page | |

This computer already has Node 26, Git and the Vercel CLI. No PHP or Docker is needed.

### Platform change to agree with Mumkin

Send this before the review, or raise it in it. Mumkin's written yes covers both this and the custom booking.

> We propose building your site with Next.js and Payload CMS on Vercel instead of WordPress. What you get: faster pages on phones, one admin for coaches, courses, books and bookings, and no plugins to update or patch. What changes: hosting moves from a WordPress host to Vercel (about $20 a month plus storage), and the course platform in phase 2 needs a separate decision, because Tutor LMS is a WordPress plugin. Your team still edits everything without a developer.

**Phase 2 decision this opens:** paid courses with video, progress, quizzes and certificates. Either build them in Payload (more weeks) or use a hosted course platform and link to it, the same way books link to Gufhtugu. Decide in week 5 with Mumkin. Don't build anything for it now.

### Checks before sending

- [ ] The whole journey works on a real phone: Home, match, profile, booking, Done
- [ ] Every page checked at 390, 768, 1024 and 1440 px, with no sideways scroll
- [ ] The two Figma pages match side by side
- [ ] No dead links, `[CONFIRM`, lorem ipsum, invented coach or unchecked "PCC"
- [ ] All five book buttons open the right page
- [ ] Keyboard only: visible focus, and menu, filters, match and booking all work
- [ ] Contrast, labels, alt text and one main heading per page
- [ ] Lighthouse on a phone setting: performance 85+, accessibility 95+
- [ ] No browser console errors and no errors in the Vercel logs
- [ ] `match.ts` test passes against the worked example in the questionnaire doc
- [ ] A headline edit in `/admin` shows on the card and the profile
- [ ] The password works, search engines are blocked and the preview bar shows
- [ ] The repo is private and `.env.local` is not committed
- [ ] The approved deployment is kept: note its Vercel URL so it can be reopened later

### The client review

**Show in this order, about 20 minutes:** Home on a phone, Find my match, a profile and booking, For Business, the portal, then a live edit in the CMS.

**Ask Mumkin to decide**

1. Is this the look? Get a written yes. It replaces the pitch concept as the approved design, and only one revision round is included.
2. Do they agree to Next.js on Vercel instead of WordPress, and to the custom booking? Get a written yes.
3. Is the clay accent all right?
4. Are the four booking steps and the 12-hour payment window right?
5. Which 10 coaches are active, and who are the next two?
6. Where should The Journey to Excellence be sold: Gufhtugu or Amazon?
7. Will Mumkin open a Vercel Pro account (about $20 a month) for the live site? The preview runs on Osama's free account until then.

**Collect feedback** in one list from one person, sorted into "fix now", "before launch" and "later".

**Needed from Mumkin next:** vector logo, coach approvals and photos, languages and formats, prices in PKR and SAR, bank details by a secure channel, WhatsApp number, offices, and quote permissions. `Website content we need from Mumkin.md` is ready to send once its internal notes are deleted.

### After the preview

1. Written approval of design and platform.
2. Real booking: Postgres tables, locks, holds, the payment check in the portal, Vercel Cron reminders.
3. Real forms: saved in Payload, emailed with Resend (SPF, DKIM and DMARC on mumkin.co), Turnstile against spam.
4. Page copy moved into Payload globals so Mumkin can edit it.
5. Full content, the blog posts Mumkin keeps, the 107 redirects in `next.config`.
6. Launch: SEO (metadata, `sitemap.ts`, structured data for coaches and books), GA4 and Search Console with a consent banner, Neon backups, domain move, the launch checks in the booking plan.

Dates and owners are in `Mumkin website roadmap.md`. Its book-order, shop and WordPress tasks no longer apply.

## What exists

| Path | What it is | How to use it |
|---|---|---|
| `coming-soon/index.html` | Coming soon page | Stays up until the new site launches |
| `coming-soon/assets/logo.png` | Logo, small PNG | Ask Mumkin for a vector version |
| `pitch/Mumkin - Website.html` | Clickable concept shown to the client | Reference only. **Not the new site** |
| `pitch/` proposal and agreement | Agreed scope, timeline and terms | Source of truth for scope |

Take content and lessons from the pitch. Do not copy its design or code.

**This repo is public:** that includes `pitch/` and this file. Do not add passwords, API keys, client personal data or a signed agreement.

## Scope in the proposal

The original proposal, kept for reference. Custom booking and the portal have since been added, books link to Gufhtugu, and the platform is now Next.js on Vercel: see [Decisions](#decisions).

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
- **Coach details:** the real bios were condensed for the pitch. Each coach should approve their own. Five have no photo, and seven have no location.
- **Testimonials:** the four video cards are still images with no video. The one published quote is from Abubaker Sanaullah Yugovi.
- **Courses:** Leading by Coaching, Empower Yourself to Succeed, Intelligent Parenting. Prices, schedules and instructors are unconfirmed.
- **Books:** five real titles, all listed on mumkin.co with covers. See [Content](#content).

## Settle these first

1. **Design approval.** The proposal and agreement say the pitch concept is the approved design for phase 1. A new direction needs Mumkin's written agreement, and only one revision round is included.
2. **Agreement status.** The copy in `pitch/` is unsigned. Confirm it is signed, which phases it covers, and when the 8 weeks start.
3. **Payments.** Bank transfer with a transaction ID. Still needed: the accounts, and who checks them.
4. **Languages.** English first. Urdu and Arabic come later and are quoted separately.
5. **Success measure.** Which matters most to Mumkin: sessions booked, business inquiries or course sales?
6. **Content owner.** Who at Mumkin supplies and approves content?
7. **Platform.** Next.js and Payload on Vercel instead of WordPress. Needs Mumkin's written okay, and decides how phase 2 courses are built.
