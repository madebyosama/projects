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

Written 14 December 2026. **Goal:** Mumkin opens a private link on a phone or laptop and clicks through the real WordPress site, at final visual quality, from Home to a finished booking.

### Start here in the morning

1. [ ] Paste the Figma file link here: `____`. The two finished pages set the visual bar, and no doc records the link.
2. [ ] Choose where the preview lives (see [Hosting](#hosting-and-sharing)). Without it there is no link to send.
3. [ ] Get WordPress running locally and activate an empty `mumkin` theme.
4. [ ] Unzip `Mumkin design system.zip` and put its tokens into `theme.json`.
5. [ ] Build the header, footer and buttons, then match the two Figma pages exactly. **Build nothing else until these look right at 390 px and 1440 px.**
6. [ ] Work down the [build order](#build-order).

### What the preview is

| Real in the preview | Looks real, runs on sample data | Not in the preview |
|---|---|---|
| WordPress, theme, menus, all page templates | Free times in the calendar | Saving bookings, holds, locks, bank checks |
| Coaches, areas, books, courses, quotes and posts, all editable in the CMS | Booking and payment steps | Sending email or WhatsApp |
| Directory search, filters, sort | Portal screens | Accounts, video lessons, quizzes |
| Find my match, with the real scoring rules | Form confirmations | 107 redirects, analytics, all 46 blog posts |
| Book buttons that open Gufhtugu | | Urdu and Arabic |

The theme, content types and content carry on into the final site. Only the sample-data parts get replaced.

**Preview rules**

- A slim bar on every page: "Preview: sample times and prices. Nothing is booked or sent."
- Forms check their fields and show the confirmation, but save and send nothing.
- Unknown prices show as `PKR 00,000` / `SAR 000`. Bank details are obvious dummies. Never invent a figure, credential or quote.
- Password on the whole site, and search engines blocked.

### Decisions

**Settled by Osama, 14 December**

- Custom booking, the management portal and the wider sitemap are in scope.
- **Books are not sold on the site.** Every buy button opens the publisher's shop, Gufhtugu.

**What the books decision removes:** `/books/order`, `/books/order/thank-you`, `/portal/orders`, stock, shipping and book payments. WooCommerce isn't needed for phase 1; decide in phase 2 whether paid courses need it. `Mumkin selling books and courses on one site.md` is now out of date for books, and so are the WooCommerce and shared transaction-ID parts of the architecture doc.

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

### Build order

Finish each wave on phone and desktop before starting the next. **The site can be shown after any wave from 2 onwards.** Times are estimates.

| Wave | Build | Est. | Done when |
|---|---|---|---|
| **0. Set up** | WordPress, theme, tokens, fonts, plugin, content types, sample content | 2 h | One command rebuilds the site with all content |
| **1. Match Figma** | Header, footer, buttons, cards, the two Figma pages | 3 h | Side by side with Figma, no visible difference |
| **2. Core journey** | Home, directory, coach profile, Find my match and results, booking steps | 6 h | A visitor gets from Home to "Done" on a phone |
| **3. Rest of the public site** | Areas, For Business, Become a Coach, About, Contact, books, courses, stories, FAQ, blog, policies, 404 | 5 h | No dead link in any menu |
| **4. Portal** | Dashboard, bookings table, booking detail with payment check, coach availability | 3 h | Mumkin can follow a booking from payment to confirmed |
| **5. Check and share** | [Checks](#checks-before-sending), fixes, upload, link | 2 h | Every box ticked |

That is about 21 hours, so **more than one day**. For a review on the evening of 14 December, show waves 0 to 2 plus For Business, and say the rest follows. If time runs short, cut in this order: coach compare, blog, portal, policy pages. Never cut the phone layout.

Learner dashboard and lesson screens stay out until phase 2 design in week 6, because the course content isn't confirmed. If Mumkin wants to see them, show a Figma frame.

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
| Portal, 4 screens | WordPress admin, "Mumkin" menu | See [Features](#features) | Confirm payment | 4 |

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

### CMS

Mumkin edits everything below without a developer. Fields use Secure Custom Fields and are saved as JSON with the code.

| Content | Type | Fields |
|---|---|---|
| Coach | `mk_coach` | Photo, headline, who I help, situations, bio, areas, approach, training, city, languages, formats, gender (optional), prices, accepting clients, in matching, LinkedIn |
| Coaching area | `mk_area` (taxonomy) | Short line, heading, situations, outcomes, icon, related course or book |
| Book | `mk_book` | Cover, author (a coach), language, summary, buy link, shop name, next step |
| Course | `mk_course` | Who it's for, outline, outcomes, format, instructor (a coach), next date, price |
| Quote | `mk_testimonial` | Text, name, role, coach, consent date |
| Blog post | Standard post | Coaching area |
| Pages | Standard pages | Locked layouts with editable text |
| Site details | One settings page | Phone, WhatsApp, email, offices, social links |

- An empty field hides its line. It never leaves a gap or a label with nothing beside it.
- Coach, area, book and course link to each other, so one edit updates every page.
- **Editor test for the review:** change a coach's headline live and show it update on the card and the profile.

### Features

| Feature | Preview | Final site |
|---|---|---|
| Directory | Real search, filters and sort; filters stay in the address | Same |
| Find my match | Real rules from the questionnaire doc (area 50, role 20, format 10, language 10, availability 10) | Adds live availability |
| Calendar | Sample free, taken and held times; PKT or AST switch | Booking plugin and its tables |
| Booking steps | All four screens, hold timer, errors, pay-later path | Holds, locks, emails, receipts |
| Forms | Field checks and confirmation | Saved, emailed, spam-protected |
| Books | Link out to Gufhtugu | Same, with clicks counted |
| Portal | Dashboard, bookings, booking with Confirm and Decline, availability; invented sample customers, clearly marked | All 12 screens, roles, history log |
| WhatsApp | Direct chat button, once the number is confirmed | Same |

Most coaches have no confirmed languages or formats, so matching would look weak. For the preview, use marked sample values and replace them when coaches reply.

### Architecture

```
mumkin/site/
  themes/mumkin/         theme.json, templates, parts, patterns, CSS, fonts
  plugins/mumkin-core/   content types, fields, blocks, matching, portal screens
  seed/                  coaches, areas, books, courses, quotes, images, import script
```

- **Theme** holds the look. **Plugin** holds content and behaviour, so content survives a redesign.
- **Blocks** are rendered by PHP, with WordPress's Interactivity API for filters, match, calendar and booking. No page builder, no React app, no build step.
- **Sample times** come from `GET /wp-json/mumkin/v1/availability`, the address the real booking plugin will use. Later only the data behind it changes.
- **Import script** can run twice without making duplicates. It builds the preview and later the staging site.
- **Plugins:** Secure Custom Fields only. Leave out WooCommerce, Tutor LMS, Yoast and forms plugins for now.
- **Right-to-left ready:** logical CSS properties and translatable text from the first line.
- **Safety:** escape all output, check permissions on portal screens, and keep real bank details and customer data off the preview.
- **Missing files:** `booking-schema.sql` and `mumkin-co-redirects.csv` are named in the docs but aren't in this folder. Neither blocks the preview; find both before the booking build and launch.

#### Hosting and sharing

This computer has Node and Git, but no PHP or Docker.

| Need | Use | If that fails |
|---|---|---|
| Work locally | WordPress Playground through Node (`npx @wp-playground/cli server`). **Not tested on this machine** | Install Docker, or build directly on the hosted site |
| Client link | A password-protected staging site on Kinsta, the host in the architecture doc, from $35 a month | Any WordPress host with PHP 8.3 and SSH |

Use the same WordPress and PHP versions in both places. Put the site on the host in wave 1, not at the end, so hosting problems show up early.

**Keep it private:** this repository is public. Keep `plan/`, coach details and the client documents out of it, or make it private before pushing.

### Checks before sending

- [ ] The whole journey works on a real phone: Home, match, profile, booking, Done
- [ ] Every page checked at 390, 768, 1024 and 1440 px, with no sideways scroll
- [ ] The two Figma pages match side by side
- [ ] No dead links, `[CONFIRM`, lorem ipsum, invented coach or unchecked "PCC"
- [ ] All five book buttons open the right page
- [ ] Keyboard only: visible focus, and menu, filters, match and booking all work
- [ ] Contrast, labels, alt text and one main heading per page
- [ ] Lighthouse on a phone setting: performance 85+, accessibility 95+
- [ ] No browser console errors or PHP warnings
- [ ] Matching tested against the worked example in the questionnaire doc
- [ ] The password works, search engines are blocked and the preview bar shows
- [ ] A copy of the approved version is saved

### The client review

**Show in this order, about 20 minutes:** Home on a phone, Find my match, a profile and booking, For Business, the portal, then a live edit in the CMS.

**Ask Mumkin to decide**

1. Is this the look? Get a written yes. It replaces the pitch concept as the approved design, and only one revision round is included.
2. Is the clay accent all right?
3. Are the four booking steps and the 12-hour payment window right?
4. Which 10 coaches are active, and who are the next two?
5. Where should The Journey to Excellence be sold: Gufhtugu or Amazon?

**Collect feedback** in one list from one person, sorted into "fix now", "before launch" and "later".

**Needed from Mumkin next:** vector logo, coach approvals and photos, languages and formats, prices in PKR and SAR, bank details by a secure channel, WhatsApp number, offices, and quote permissions. `Website content we need from Mumkin.md` is ready to send once its internal notes are deleted.

### After the preview

Feedback and written design approval, then the real booking plugin, forms and email, full content, redirects and launch checks. Dates and owners are in `Mumkin website roadmap.md`. Its book-order and shop tasks no longer apply.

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

The original proposal, kept for reference. Custom booking and the portal have since been added, and books link to Gufhtugu: see [Decisions](#decisions).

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
