# Mumkin: selling books and courses on one site

Dec 13, 2026 · @Insta

## Summary

Use WooCommerce as the one shop for books and courses, with Tutor LMS set to WooCommerce as its eCommerce engine. Customers then have one cart, one checkout, one account and one order history, and Mumkin's team checks every bank transfer in one place.

- **Products:** print book (shipped), ebook (download), course (enrols in Tutor LMS), and a bundle that can add a coaching session credit.
- **Payment:** WooCommerce Direct Bank Transfer, plus one required Transaction ID field at checkout. Orders wait as On hold until an admin checks the bank.
- **Admin:** the portal shows a single Payments to verify list. Approving an order releases the ebook, enrols the course and sends the print book to packing.
- **Customer records:** the portal's customer page reads each person's WooCommerce orders, Tutor courses and session bookings by their one WordPress account.
- **Books:** of Mumkin's five books, only The Journey to Excellence is sold on the site by default; the other four link to their publisher until Mumkin holds stock.

Selling books is a scope change: the agreed proposal lists course and book pages as display only, with a payment gateway only in phase 2. The default here sells books in phase 1 and adds courses to the same shop in phase 2.

## How well-known sites sell books and courses together

The large English sites use a book as the first step toward a course, class or coaching, and keep the shop next to the programmes in the menu.

| Site | Books | Courses and coaching | What Mumkin can take from it |
| --- | --- | --- | --- |
| [Simon Sinek](https://simonsinek.com/books/start-with-why/) | Print and audiobook bought through Amazon and Books-A-Million, not on the site | Own store sells on-demand courses and [The Optimism Library](https://wp.simonsinek.com/product/the-optimism-library/) ($24.99 a month or $299 a year); the book page's FAQ points to a live class, an on-demand course and one-to-one coaching | Every book page ends with the next step: a course or a session |
| [Simon Sinek offers](https://simonsinek.com/homepage) | Companion workbook beside the main book | "Buy The Art of Presenting, get two months of The Optimism Library free", plus team bundles with "Bundle & Save" | Bundles and a bonus for buying a course |
| [Robin Sharma](https://www.robinsharma.com/llms.txt) | A page per title under /books | A companion digital course for several books, such as The 5AM Club Method | Pair each book with one course |
| [Tony Robbins](https://www.tonyrobbins.com/products/rpm-3-pack) | Shop menu with Books and Digital categories | Same menu links programmes, events and coaching | One shop menu for books, digital products and programmes |

Mumkin differs in one way: payment is by bank transfer, so nothing unlocks instantly. The thank-you page and emails have to say clearly what happens next and when.

Sources checked 12 to 13 December 2026. The Robin Sharma course and store pages did not load, so its checkout is not confirmed.

## WordPress options compared

Only WooCommerce handles print books, ebooks and courses in one cart; Tutor LMS's own checkout sells courses only. Tutor LMS lets one eCommerce engine run at a time ([monetization settings](https://docs.themeum.com/tutor-lms/tutor-lms-2-0-settings/monetization)).

| Option | One cart for books and courses | Bank transfer and checking | Shipping and ebooks | Build effort |
| --- | --- | --- | --- | --- |
| **A. WooCommerce + Tutor LMS (recommended)** | Yes: each course is linked to a WooCommerce product ([Tutor and WooCommerce](https://tutorlms.com/integration/woocommerce/)) | Built-in [Direct Bank Transfer](https://woocommerce.com/document/payments/bacs/): order goes On hold, bank details show on the order page and email; a Transaction ID field is a small addition | Shipping zones, tracking, and [downloadable products](https://woocommerce.com/document/digital-downloadable-product-handling/) with limits and expiry | Low to medium: setup, one checkout field, portal views |
| B. Tutor LMS native eCommerce | Courses only ([native eCommerce](https://tutorlms.com/blog/sell-course-native-ecommerce-lms)) | [Manual payment](https://docs.themeum.com/tutor-lms/payment-gateways/manual-payment/) with instructions text; no documented transaction ID field | None for print books, so books need a second system | Low for courses, but two carts and two order lists |
| C. Custom cart in the portal | Yes, built by hand | Fits the booking system exactly | Shipping, coupons, tax, downloads and emails all built by hand | High, and every later change needs a developer |

**Costs (list prices seen 13 December 2026):** WooCommerce is free. [Tutor LMS Pro](https://tutorlms.com/pricing/) is $199 a year or $499 lifetime for one site; course bundles, the certificate builder and advanced quizzes need it. [Product Bundles](https://woocommerce.com/products/product-bundles/) is $79 a year if bundles mix books, courses and sessions.

## Recommended setup

One WordPress account per customer, WooCommerce for every sale, Tutor LMS for learning, and the custom portal as the team's single screen.

### Product types

| Product | WooCommerce type | What unlocks after approval |
| --- | --- | --- |
| Print book Mumkin stocks | Simple, physical, with weight | Order moves to packing; tracking number added when shipped |
| Book sold by its publisher | External/Affiliate product with a "Buy at Gufhtugu" or "Buy on Amazon" button | Nothing on site; the click is counted in analytics |
| Ebook | Simple, virtual and downloadable | Download link in My account and the email |
| Course | Simple, virtual, linked to the Tutor LMS course | Enrolment in Tutor LMS |
| Coaching session credit | Simple, virtual | A credit the customer spends in the booking calendar |
| Bundle | Product Bundles item (book + course, or book + course + session credit) | Each part unlocks as above |

### The five real books

The [mumkin.co review](https://claude.ai/artifact/4AXPdxuXGA1QXky2VWtGVd) found five books, all with no price shown today. Default until Mumkin confirms stock:

| Book | Author | Sold today through | Default on the new site |
| --- | --- | --- | --- |
| The Journey to Excellence | Muhammad Umair Akram | Hard copy by Google Form, ebook on Amazon | Sell the hard copy on site (replaces the Google Form); keep the Amazon ebook link; free sample chapter |
| Beyond Coaching | Nayyer Abdul Rab | Gufhtugu, Amazon | Publisher link until Mumkin holds stock |
| Distracted? | Nayyer Abdul Rab | Gufhtugu | Publisher link until Mumkin holds stock |
| Andar ki Dastak (Urdu) | Nayyer Abdul Rab | Gufhtugu | Listed with an "Urdu" label, publisher link |
| Tarbiyat ke Jadeed Usloob (Urdu) | Nayyer Abdul Rab | Gufhtugu, print and ebook | Listed with an "Urdu" label, publisher link |

### Pairing books with courses

Each book page ends with one next step, as Simon Sinek and Robin Sharma do. Default pairings: Beyond Coaching, Distracted? and Andar ki Dastak point to Empower Yourself to Succeed (Nayyer is its named trainer); Tarbiyat ke Jadeed Usloob, a parenting book, points to Intelligent Parenting; The Journey to Excellence points to a session with Umair. Leading by Coaching (USD 149 early bird, USD 199 regular on mumkin.co) gets a "read first" book once Mumkin picks one.

### Settings

- **Checkout:** customers create an account at checkout (needed for courses and downloads); guest checkout off.
- **Bank transfer:** [Direct Bank Transfer](https://woocommerce.com/document/payments/bacs/) on, with Mumkin's Pakistani and Saudi accounts. A small custom snippet shows only the account for the buyer's country.
- **Transaction ID:** one required checkout field ("Transfer reference or transaction ID"), saved on the order and shown in the portal. Optional receipt screenshot upload.
- **Ebooks:** "Grant access to downloadable products after payment" on, so access starts when an admin sets the order to Processing; force downloads; 5 downloads and 30 days per purchase ([downloadable products](https://woocommerce.com/document/digital-downloadable-product-handling/)).
- **Courses:** Tutor LMS with WooCommerce as its eCommerce engine. Tutor support says access waits for WooCommerce to change the order status, and its suggested fix sets orders to Completed. So the portal's Approve button sets digital-only orders straight to Completed. For an order that also has a print book to ship, Approve sets Processing and enrols the buyer in Tutor LMS directly (a small custom step). Test both cases, including a course inside a bundle, on staging.
- **Shipping zones:** Pakistan (flat rate by city band), Saudi Arabia (flat rate), everywhere else off at launch. Courier booking starts by hand, with the tracking number added to the order.
- **Coupons:** WooCommerce coupons only, so one code works on books, courses and bundles.
- **Currency:** prices in PKR for Pakistan and SAR for Saudi Arabia need a multi-currency plugin; until one is chosen, one currency per bank account. Leading by Coaching is priced in USD on mumkin.co today, so it needs PKR and SAR prices too.
- **Analytics:** count paid orders, publisher-link clicks and "read first" clicks from book to course, since book sales are one of Mumkin's success measures.

## Buyer flow with bank transfer

&#91;embedded content: buyer and admin flow · 8 steps, 1 check\]

The buyer pays once for everything in the cart, then waits for one check. The order-received page and email show Mumkin's bank details, the amount, the transaction ID they entered and what happens next: "We check transfers several times a day. Your ebook and course unlock as soon as we find it." On phones, the account number, amount and order number each get a Copy button, since most buyers pay from a banking app on the same phone. A free sample chapter of The Journey to Excellence downloads at once, so the buyer has something while they wait.

## Admin flow and the portal

The portal reads and changes WooCommerce orders; it does not keep a second copy of them. WooCommerce stays the record of what was sold, and the portal is where the team works.

### Portal screens this adds

| Screen | What it shows | Main action |
| --- | --- | --- |
| Payments to verify | Every On hold order and every unpaid session booking, oldest first: name, items, total, bank account used, transaction ID, receipt, time waiting | Approve or Reject with a reason |
| Shop orders | All orders with search by name, phone, email, order number or transaction ID; filters by status, product and date | Open, add tracking, refund note |
| Book stock | Print books Mumkin holds, units left, low-stock flag | Adjust stock |
| Customer record | One person's details, orders, ebooks, courses and progress from Tutor LMS, session bookings and credits | Contact, resend access email |

### Order statuses

| Status | Meaning at Mumkin | Who moves it |
| --- | --- | --- |
| On hold | Waiting for the bank check | Set by checkout |
| Processing | Paid; ebook unlocked; print book waiting to ship | Admin approves |
| Completed | Paid and delivered (or digital only) | Admin approves digital orders straight to Completed; print orders after shipping |
| Cancelled | Transfer not found, or no payment after 3 days | Admin rejects, or a daily check cancels it and returns stock |

WooCommerce's own unpaid-order timer applies to Pending payment orders, not On hold ones, so the 3-day cancel needs a small scheduled job.

### Linking records

One person, one record. WooCommerce and Tutor LMS share the WordPress user account. The booking plan's customer table is keyed by email, so it gets one extra column for the WordPress user ID, filled when the email matches an account. The customer record then shows sessions beside orders and courses.

- **One transfer pays once:** the booking plan already refuses a transaction ID it has seen before on the same bank account. The shop's Transaction ID field checks the same list, so one transfer can't be claimed for both a session and an order.
- **Session credits:** a credit bought in a bundle is stored against the customer and spent in the booking calendar, so the booking system needs a "use my credit" option at the payment step.

## Trade-offs, scope and open questions

**What this setup costs Mumkin:**

- **Waiting:** nothing unlocks until a person checks the bank. Sarie (KSA) and Raast (Pakistan) transfers are instant, so waits depend on how often the team checks; a few times a day keeps them short.
- **Two systems:** WooCommerce for sales and a custom booking system for sessions. The portal joins them, but a change to one may need a change to the other.
- **Plugins to keep updated:** WooCommerce, Tutor LMS Pro and Product Bundles, each with yearly updates.
- **Rules for selling online:** KSA e-commerce needs a commercial registration, VAT number and published refund policy; Pakistan charges sales tax on services. Mumkin's accountant should confirm before launch.

**Scope change:** the proposal lists course and book pages as display only in phase 1 and a payment gateway only in phase 2. Selling books, ebooks and bundles, the transaction ID check and the portal screens above are new work that needs Mumkin's written agreement and a price.

**Defaults used until Mumkin answers:**

| Question | Default used |
| --- | --- |
| Which print books does Mumkin hold stock of? | Only The Journey to Excellence; the rest link to their publisher |
| Do the Urdu books appear on the English site? | Yes, labelled "Urdu", with publisher links |
| Prices of books, ebooks, Empower Yourself to Succeed and Intelligent Parenting | Left blank; Leading by Coaching uses its mumkin.co prices |
| Which bank accounts, and which currency each takes | One Pakistani account in PKR, one Saudi account in SAR |
| Shipping cost and courier per country | Flat rate per zone, courier booked by hand |
| Do bundles include a coaching session? | Yes, as a session credit the booking system accepts |
| How long before an unpaid order is cancelled? | 3 days |
| How many downloads and days per ebook purchase? | 5 downloads within 30 days |
| Do ebooks need a watermark with the buyer's name? | No at launch |
| Is selling books a phase 1 or phase 2 item? | Print books and ebooks in phase 1, since book sales are a success measure and the sitemap already has a book order page; courses and bundles with courses in phase 2 |

## Sources

Pages opened 12 to 13 December 2026.

- [Tutor LMS and WooCommerce](https://tutorlms.com/integration/woocommerce/)
- [Tutor LMS monetization settings](https://docs.themeum.com/tutor-lms/tutor-lms-2-0-settings/monetization)
- [Tutor LMS manual payment](https://docs.themeum.com/tutor-lms/payment-gateways/manual-payment/)
- [Tutor LMS native eCommerce](https://tutorlms.com/blog/sell-course-native-ecommerce-lms)
- [Tutor LMS pricing](https://tutorlms.com/pricing/)
- [Tutor LMS support on enrolment after payment](https://wordpress.org/support/topic/after-payment-i-cant-enroll-the-course/page/2/)
- [WooCommerce Direct Bank Transfer](https://woocommerce.com/document/payments/bacs/)
- [WooCommerce downloadable products](https://woocommerce.com/document/digital-downloadable-product-handling/)
- [WooCommerce Product Bundles](https://woocommerce.com/products/product-bundles/)
- [Simon Sinek, Start with Why](https://simonsinek.com/books/start-with-why/), [The Optimism Library](https://wp.simonsinek.com/product/the-optimism-library/), [offers page](https://simonsinek.com/homepage)
- [Robin Sharma site index](https://www.robinsharma.com/llms.txt)
- [Tony Robbins shop](https://www.tonyrobbins.com/products/rpm-3-pack)
- [Review of mumkin.co](https://claude.ai/artifact/4AXPdxuXGA1QXky2VWtGVd) and [coaching websites research](https://claude.ai/artifact/KrzptK7RZsUcBf4kGDMDLY)
