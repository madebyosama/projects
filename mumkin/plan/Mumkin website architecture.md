# Mumkin website architecture

Dec 13, 2026 · @Insta

Mumkin runs on one WordPress site hosted in Saudi Arabia behind a Cloudflare edge cache, with a custom block theme, a custom booking plugin, WooCommerce for every sale and Tutor LMS for courses. Every choice below aims at three things from the proposal: Mumkin's team edits coaches, courses and books without a developer; pages are fast on mobile networks in Pakistan and KSA; and phase 1 ships in 4 weeks.

## Decisions at a glance

| Area | Choice | Why |
| --- | --- | --- |
| Hosting | Kinsta managed WordPress, Google Cloud Dammam (KSA) | Close to Riyadh coaches and KSA buyers, keeps KSA personal data in the Kingdom, daily backups and staging included |
| CDN and cache | Kinsta's included Cloudflare edge cache | Cloudflare has edge sites in Karachi, Lahore, Islamabad, Riyadh, Jeddah and Dammam |
| Theme | Custom block theme, tokens in theme.json | The team edits pages in the block editor; design tokens live in one file |
| Interactive parts | Custom blocks with the WordPress Interactivity API | Small, server-rendered, no heavy JavaScript framework |
| Content types | Mumkin core plugin + Secure Custom Fields | Types live in code and survive a theme change; fields are versioned as JSON |
| Booking | Custom Mumkin booking plugin, own tables | Bank transfer with transaction ID, live booked times, per-coach counts: no ready tool does all three |
| Double booking | Database lock per coach per 15-minute step | The database itself refuses a second booking for the same time |
| Shop | WooCommerce with Direct Bank Transfer | One cart and one order list for books, ebooks, courses and bundles |
| Courses (phase 2) | Tutor LMS Pro, sold through WooCommerce | Named in the agreement; enrols the student when the order is marked Completed |
| Admin portal | Inside WordPress admin, a "Mumkin" menu and custom roles | One login, nothing extra to secure or build |
| Email | Transactional email service, SPF + DKIM + DMARC | Booking and payment emails reach the inbox |
| Meeting links | Manual at launch, Zoom Server-to-Server OAuth later | Fits week 4; automation once the flow is proven |
| SEO | Yoast SEO + Redirection | Redirects survive any later SEO plugin change |
| Analytics | GA4 + Search Console, consent banner | Measures bookings, inquiries and sales |
| Deployment | Git, automatic deploy to staging, code-only push to live | Live bookings and orders are never overwritten |
| Fallback | FluentBooking Pro | If the custom booking plugin is not ready by the end of week 3 |

## Hosting, CDN and caching

Host on Kinsta in Google Cloud's Dammam data center and let the included Cloudflare edge cache serve pages from inside Pakistan and KSA. Kinsta [announced Dammam (me-central2)](https://kinsta.com/changelog/google-cloud-saudi-arabia-data-center/) with edge caching and CDN included, and Cloudflare's [network map](https://www.cloudflare.com/network-map/) lists Karachi, Lahore, Islamabad, Riyadh, Jeddah and Dammam.

**Plan.** Start on Single 35k: $35 a month, or $30 a month billed yearly, with 35,000 visits, 10 GB storage, staging, daily backups kept 14 days and malware removal ([Kinsta plans](https://kinsta.com/plans/), read 13 Dec 2026). Move up a plan if visits pass 35,000 a month.

**Why Saudi Arabia and not Europe or Mumbai.** Riyadh coaches and KSA buyers sit next to the server. KSA's data protection law limits sending personal data abroad and asks for a risk assessment when safeguards are used ([King & Spalding summary](https://www.kslaw.com/insights/articles/international-personal-data-transfers-under-saudi-arabias-data-protection-law)); hosting in the Kingdom avoids that question for KSA customers. Pakistani visitors mostly get cached pages from Cloudflare in their own city, so the server's location matters only for booking, checkout and admin.

**What is cached, and what never is.**

| Request | Cached at the edge? | Why |
| --- | --- | --- |
| Home, coaches, coach profiles, areas, books, courses, blog | Yes, purged on save | Same for everyone |
| Booking availability (REST) | No | Booked times must grey out at once |
| Booking form, payment step, confirmation | No | Personal and changing |
| Cart, checkout, My account, course lessons | No | WooCommerce and login cookies bypass the cache |
| Admin | No | Logged in |

**Server cache.** Use Kinsta's page cache and an object cache (Redis, a Kinsta add-on) only if the admin portal feels slow with real data; measure first.

**Fallback host.** If Mumkin wants a cheaper host, the minimum is: PHP 8.3 or newer, MySQL 8 or MariaDB 10.6+, SSH and WP-CLI, a staging copy, daily off-site backups, a real server cron, and Cloudflare in front (free plan plus APO at $5 a month, per [Cloudflare](https://www.cloudflare.com/en-gb/automatic-platform-optimization/wordpress/)).

## WordPress theme

Build a custom block theme named Mumkin, with the design system's colours, type and spacing in theme.json, and every page assembled from locked patterns. This is the "custom theme" the proposal promises, built the way current WordPress expects, so the team edits real pages in the block editor instead of a page builder.

- **Tokens in theme.json.** The design system's colours (navy #0B3882, accent #218BC5, accent text #14618F, copy #425976, clay #B95512), type scale and spacing steps become theme.json presets. The editor then only offers on-brand, contrast-checked choices.
- **Templates and patterns.** Templates for home, coach profile, area, book, course and archive pages. Sections such as hero, proof strip, coach grid and call to action are patterns with locked layout and editable text, so an editor can't break a page.
- **Custom blocks** live in the Mumkin core plugin, not the theme: coach card, coach directory with filters, Find my match, booking calendar, testimonial, book card. Their front-end behaviour uses the [Interactivity API](https://developer.wordpress.org/block-editor/reference-guides/interactivity-api/), WordPress's own small layer for interactive blocks, so pages ship little JavaScript and render on the server first.
- **No page builder.** The current mumkin.co runs Elementor and WPBakery together, which is slow and hard to edit. Neither comes back.
- **RTL-ready from day one.** CSS uses logical properties (`margin-inline-start`, `text-align: start`), icons that point a direction flip with `dir`, and every theme string goes through `__()` with the `mumkin` text domain.
- **Accessibility built in.** Skip link, visible focus ring (clay), landmarks, one h1 per page, 44 px touch targets, forms with real labels and error text, and reduced-motion support. Target WCAG 2.2 AA.
- **Fonts** are self-hosted WOFF2, at most two families and four files, with a matching Arabic-script family chosen now and loaded later.

## Content model

Public content lives in WordPress posts the team edits; bookings, payments and customers live in the booking plugin's own tables. Posts suit pages people read and edit; tables suit records that need locking, fast date queries and an audit trail.

The Mumkin core plugin registers the post types and taxonomy in code, so they stay if the theme ever changes. Fields use [Secure Custom Fields](https://wordpress.org/plugins/secure-custom-fields/), the free fields plugin WordPress.org maintains (100,000+ installs), with field groups saved as JSON in the git repo. ACF Pro is the drop-in fallback because it uses the same field API.

| Content | Stored as | Key fields | Who edits |
| --- | --- | --- | --- |
| Coach | Post type `mk_coach`, URL /coaches/name | Photo, headline, who they help, areas (up to 3), credentials with a verify link, city, country, languages, session formats, gender (optional, for Find my match), accepting new clients, bio approved by the coach (date), LinkedIn | Mumkin editor; the coach approves |
| Coaching area | Taxonomy `mk_area`, 10 terms | Name, short problem statement, intro, FAQ, featured coaches | Mumkin editor |
| Testimonial | Post type `mk_testimonial`, no public URL | Quote, full name, role, organisation, coach, area, video link and transcript, consent date | Mumkin editor |
| Book | WooCommerce product | Author (linked coach), language (English or Urdu), formats (print, ebook), ISBN, sample pages, cover alt text | Shop manager |
| Course | Tutor LMS course, sold as a WooCommerce product | Instructor (linked coach), level, length, outcomes, price | Shop manager, instructor |
| Session type and price | Booking table `mk_session_types` | Duration, price in PKR and SAR, needs payment, one per customer | Mumkin admin |
| Booking, payment, customer | Booking plugin tables | See the booking section | Mumkin admin |
| Business inquiry, coach application | Form entries | Organisation, team size, need, contact; or coach CV and credentials | Mumkin admin |
| Pages | WordPress pages from locked patterns | Home, About, For Business, Become a Coach, Contact, policies | Mumkin editor |

**Computed, never typed.** Price and next free time on a coach card come from the booking plugin, and the public session count comes from completed bookings. That way a coach card can't show a price or time that the booking form disagrees with.

**Never publish** the four invented coaches from the pitch concept; seed only the 10 real coaches as drafts until each approves their profile.

## Booking plugin

The Mumkin booking plugin owns availability, holds, bookings, payment checks and customers in its own tables, and the database itself refuses two bookings for one coach at one time. The table design is in `mumkin-planning/booking-schema.sql` and the visitor flow in the booking plan; this section sets how it fits the rest of the site.

**How a time becomes bookable.** Free times = the coach's weekly hours (in the coach's own time zone) minus time off, minus the coach's minimum notice (default 24 hours), minus times already locked, limited to the booking window (default 42 days). All times are stored in UTC. Pakistan is UTC+5 and KSA is UTC+3 all year, with no daylight saving, so conversion is exact.

**How the calendar stays live.** The calendar block calls `GET /wp-json/mumkin/v1/availability?coach=…&from=…&to=…`. That endpoint is never cached, so a time someone just took greys out on the next look. Times show in the visitor's own time zone, read from the browser, with a one-tap switch between Pakistan and KSA time.

**How double booking is stopped.**

1. The visitor picks a time. One database transaction writes the booking as `held` (30-minute hold) and one row per 15-minute step into `mk_slot_locks`, whose primary key is coach + step start.
2. If someone else already holds any of those steps, the insert fails on the key, the transaction rolls back, and the visitor sees "Someone just booked this time" with the next free times.
3. Because the lock is a primary key and not a check-then-write in PHP, two visitors pressing at the same second can't both win, even across several PHP workers.
4. Locks cover the session plus the coach's buffer, and are deleted when a booking ends as declined, expired or cancelled.

**Timed jobs.** Hold expiry, unpaid-booking release, reminders and the count refresh run on Action Scheduler, the job queue that ships with WooCommerce, triggered by a real server cron every minute instead of page visits. A hold that expires frees its time within about a minute.

**Payment check.** On the payment step the visitor enters the transaction ID, sender name and an optional receipt image. The booking moves to `payment_check`. The receipt is stored privately, outside the public uploads folder, and only Mumkin admins can open it.

**One transaction-ID register for the whole site.** A small table `mk_txn_register` holds every transaction ID submitted for a booking or a shop order, with a unique key on bank account + ID. A reused ID is refused at once, whichever form it comes from. This backs the books thread's rule that an ID used for a booking can't pay for an order.

**Per-coach counts.** Each coach's completed sessions are cached in `mk_coaches.completed_count`, refreshed when a booking changes state, so coach cards read one number instead of counting rows on every page view.

**Free discovery calls** need no payment and confirm at once; one per customer, matched by email and phone.

**Reschedule and cancel** use a private link in the confirmation email. Only a hash of its token is stored.

**Effort.** The booking thread estimates 26 to 34 developer days. That is more than week 4 allows alone, so the fallback in Plugins, risks and fallbacks applies if it slips.

## Admin portal and roles

The admin portal is a "Mumkin" menu inside WordPress admin, not a separate app. It reuses WordPress's login, two-factor sign-in, roles and audit trail, so there is no second system to build, secure and keep updated in 4 weeks. The screens are custom and plain, built for the four jobs Mumkin's team does every day.

| Screen | What it does |
| --- | --- |
| Today | Sessions today and tomorrow, payments waiting, holds about to expire, new inquiries |
| Payments to check | One list of booking payments and shop orders waiting on a bank transfer: amount, transaction ID, sender, receipt, age. Buttons: Found, Not found, Wrong amount. Found confirms the booking or completes the order |
| Bookings | Search by reference, customer, coach or date; filter by status; a calendar view per coach; booked-at and session time side by side; manual booking for phone or WhatsApp clients |
| Coaches | Hours, time off, session types and prices, buffer and notice, bookable on or off, completed count |
| Customers | One record per person across bookings, orders and courses, matched by email and linked to their WordPress account when they have one; notes; merge duplicates |
| Reports | Bookings by coach and month, no-shows, payment check times, revenue by currency; CSV export |

**Roles.** Each person gets the narrowest role that covers their job.

| Role | Can | Can't |
| --- | --- | --- |
| Mumkin admin | Everything in the Mumkin menu, check payments, manage users | Install plugins or edit code (only the agency administrator can) |
| Coach | See and manage their own bookings, hours and time off; teach their Tutor courses | See other coaches' clients or any payment detail |
| Shop manager | Books, courses, orders, coupons | Bookings or customers' session notes |
| Editor | Pages, coaches, areas, testimonials, blog | Bookings, payments, orders |
| Administrator (agency) | Updates, plugins, settings | Kept to one or two named people with two-factor sign-in |

**Why not a custom dashboard app.** A separate front-end dashboard means its own login, permissions, API and security review, which the 4-week budget can't carry. The WordPress screens can later be reskinned or given a front-end coach view (Tutor LMS already has an instructor dashboard) once the flow is proven.

**Every change is logged.** Status changes land in `mk_booking_history` with who, when and why; order notes do the same for shop orders.
