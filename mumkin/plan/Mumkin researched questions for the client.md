# Mumkin: researched questions for the client

Dec 13, 2026 · @Insta

The 16 priority 1 questions decide the booking flow, the coach directory and the sitemap, so they belong in the week 1 discovery session. Priority 2 can wait until design sign-off, and priority 3 until phase 2. Each question says what we found, why it matters and which decision it unblocks. Already settled and left out: the signed agreement, payment by bank transfer with a transaction ID, English as the main language, and the success measures.

## Priority 1: booking and bank transfer payment

1. **For a paid session, do you want the client to book first and pay within a set time, or pay first and then receive a booking link? If they book first, how many hours do we hold the slot before releasing it?**
   - What we found: the site will have its own booking system, which can hold a slot as awaiting payment until the transaction ID is checked. Ready-made tools could not do this: Cal.com cannot combine a paid session with the coach's approval, and Calendly takes payment only through Stripe or PayPal, not in PKR or SAR.
   - Why it matters: without a rule, unpaid bookings block real clients from a coach's calendar.
   - Unblocks: the booking flow, the booking statuses in the booking table, and the wording of confirmation emails.
2. **Who checks each transaction ID against the bank statement, how quickly, and on which days?**
   - What we found: Riyadh's weekend is Friday and Saturday, while Pakistan's offices close on Sunday and often Saturday. A Thursday evening booking in Riyadh could wait two days for a check.
   - Why it matters: the site has to promise a confirmation time that Mumkin can keep.
   - Unblocks: the promised confirmation time, who gets the payment notification, and the admin screen for marking a booking paid.
3. **Which bank accounts receive payment: one PKR account in Pakistan, one SAR account in KSA, or both? How should a client in the UAE, UK or elsewhere pay?**
   - What we found: the proposal promises paid sessions "in PKR and abroad", and coaches sit in both Islamabad and Riyadh.
   - Why it matters: each coach card shows a price, so we need to know whether it shows PKR, SAR or both, and whether those are fixed prices or converted.
   - Unblocks: price display on coach cards and profiles, and the payment instructions page.
4. **What happens when a client cancels late, does not show up, or a coach cancels? Is money returned by transfer, kept as credit, or moved to a new time?**
   - What we found: a summary of the Saudi e-commerce rules says consumers can get their money back for a service within 7 days, subject to exceptions. Mumkin's adviser should confirm how that applies to coaching.
   - Unblocks: the cancellation rules in the booking system, the refund policy page, and the terms the client accepts at booking.
5. **Will Mumkin agree in writing to a booking system built into the site, in place of the Cal.com or Calendly named in the agreement? And will the video call account belong to Mumkin, or will coaches use their own Zoom or Google Meet?**
   - What we found: the agreement names Cal.com or Calendly for booking, and says Mumkin owns the accounts after handover. Zoom's free plan ends meetings after 40 minutes, which would cut a 60 minute session short, and a paid plan is a running cost the proposal does not include.
   - Why it matters: the booking table keeps every booking in Mumkin's hands, but if a coach leaves with their own video account, the session links go with them.
   - Unblocks: the written change to the booking scope, how session links are created, and Mumkin's monthly budget.
6. **Does every coach offer the free discovery call? How long is it, and can one client book free calls with several coaches?**
   - What we found: large coaching sites lead with a free first step. Tony Robbins offers a free 30 minute session, and MentorCruise a free trial with a mentor.
   - Why it matters: free calls drive bookings, but unlimited free calls can fill coaches' calendars without leading to paid sessions.
   - Unblocks: how many session types each coach has, and the main button on each profile.

## Priority 1: coaches, credentials and the business model

7. **How does Mumkin earn from a session: a share of each fee, a fixed fee per session, or are coaches paid by Mumkin? Does each coach set their own price, and should sessions also be sold in packages of 4 or 6?**
   - What we found: Muhammad Umair Akram has his own profile on Noomii, a large coaching directory, with a rate of $75 to $100 an hour and his own contact form. The concept shows each coach's personal Mumkin email, and LinkedIn links for two coaches. Coaching directories such as Noomii take 15% to 30% of each fee from the coach rather than charging a listing fee.
   - Why it matters: if clients can contact coaches directly, bookings can leave the site and stop counting toward Mumkin's results.
   - Unblocks: whether profiles show prices per coach, personal emails and outside links, or send every contact through Mumkin.
8. **Which ICF credential, if any, does each coach hold, and may we link each one to ICF's public verification directory?**
   - What we found: the concept labels Nayyer Abdul Rab, Faisal Yasin Khan and Muhammad Umair Akram as "PCC", which is a specific ICF credential. Their bios describe Mars Venus, Erickson and Marshall Goldsmith training instead. Umair's Noomii profile lists no ICF credential, while the current site's book page calls him an "ICF Professional Certified Coach" with 2,500+ hours. ICF's public directory can confirm either way.
   - Why it matters: a wrong credential on a coaching site damages trust, and "verified credentials" is one of the main ways this site should beat the pitch.
   - Unblocks: the credential badge design and the rule for checking new coaches before they go live.
9. **Which coaches are live at launch, by name? Are all 10 real coaches from the concept still active, and who are the other 2 or more needed to reach the 12 in the proposal? Are any of the five people who led your 2020 events (Saif ul Islam, Jad Ul Haque, Noureen Akhtar, Surosh Ahmed Wasif and Usman Mazhar) still coaching with Mumkin?**
   - Why it matters: the directory, the filters and the ten coaching-area pages only work if every area has at least one real coach. Parenting and wellbeing have several; business has only Faisal.
   - Unblocks: which coaching areas launch, and whether some areas wait.
10. **Does Mumkin train and certify coaches itself?**
    - What we found: Syeda Khoula Shafiq is listed as a "Certified Mumkin Life Coach", and a testimonial on the current site mentions a professional coaching course.
    - Why it matters: if Mumkin runs coach training, it is a product with its own buyers, and Become a Coach changes from an application form into a sales page.
    - Unblocks: the purpose of the Become a Coach page and whether coach training belongs in the phase 2 courses.
11. **Do clients expect to choose a coach by gender and by session language (English, Urdu or Arabic)?**
    - What we found: six of the ten real coaches focus on women, mothers or emotional wellbeing.
    - Why it matters: in both markets many women prefer a woman coach, and a Saudi client may want a session in Arabic even though the site is in English.
    - Unblocks: the directory filters, the "Find my match" questions and the fields each coach profile needs.

## Priority 1: the current site and what moves across

12. **The current site lists offices in Islamabad (The Jinnah Center) and Karachi (Horizon Tower, Clifton), but none in Riyadh. Which offices should the new site show, and what is the Riyadh address?**
    - Why it matters: the new site presents Mumkin as Islamabad and Riyadh. Addresses drive the contact page, local search results and the business details shown in the footer.
    - Unblocks: the contact page and location filters.
13. **The current site sells by method (Erickson, NLP, Agile, Marshall Goldsmith Stakeholder Centered Coaching, gender intelligence, emotional intelligence assessment, change management). Which of these are still sold, and are the emotional intelligence assessment and Stakeholder Centered Coaching separate paid products? Should gender intelligence, which the current site calls Mumkin's specialty, lead the homepage or sit as one area among ten?**
    - What we found: the new plan groups coaching by the client's problem across ten areas instead. Some of these methods, such as Mars Venus and Marshall Goldsmith, are named training systems with their own rules on using the name.
    - Unblocks: the redirect map for the ten method pages, whether methods become tags on coaches or pages of their own, and which brand names we may use.
14. **The current site lists seven workshops: Intelligent Parenting, Empower Yourself to Succeed, Leading by Coaching, Engage Smart, Lead SMART, Team Effectiveness and an Executive Coaching workshop. Which are sold to companies in person, which to the public, and which three become online courses in phase 2?**
    - What we found: Leading by Coaching is priced at USD 149 early bird and USD 199 regular for four Saturday sessions, and its last listed start date, 18 January 2025, has passed. Intelligent Parenting takes registrations by Google Form for a 24 January 2026 start, which has also passed. Empower Yourself to Succeed, led by Nayyer, shows no price.
    - Unblocks: what the For Business page offers, what the course pages show in phase 1, and the phase 2 course list.
15. **Do the Events page, the Blog (46 posts) and the self-discovery questionnaire get real use? Who reads the questionnaire answers today, and where do the homepage figures come from?**
    - What we found: the questionnaire promises a free assessment. The homepage counters claim 7,500+ coaching hours, 750+ individuals, 150+ business workshops and 350+ life workshops, but nothing says where these figures come from, and they read 0 until the page's scripts load.
    - Unblocks: whether "Find my match" replaces the questionnaire, whether the blog and events carry over, and whether counters appear at all.
16. **Can Mumkin give us access to the current site's Google Analytics, Search Console and WordPress admin, and share last year's monthly numbers for inquiries, sessions booked and books sold?**
    - Why it matters: success is judged on sessions booked, book sales and business inquiries, but there is no starting figure to compare against.
    - Unblocks: the targets in the roadmap and the analytics events we set up at launch.

## Priority 2: books

17. **How should a visitor buy a book, given that book pages are display only in phase 1?**
    - What we found: book sales are a success measure, but the proposal has no checkout for books. Every book in the concept shows "author details to confirm" and a placeholder cover. The current site takes hard copy orders for The Journey to Excellence through a Google Form, and Leading by Coaching already has a shop product page.
    - Options to put to Mumkin: an order form paid by bank transfer, a link to an outside bookshop, or an e-book. A store with a cart would be a change request.
    - Unblocks: the book page's main button and whether a change request is needed.
18. **For each book: what does it cost in PKR and SAR, and where is the stock? Can Mumkin ship to KSA, or only within Pakistan? Should the two Urdu books appear on an English site?**
    - What we found: the current site shows five books. Nayyer wrote Beyond Coaching (sold through Gufhtugu and Amazon), Distracted? (Gufhtugu), and two Urdu books, Andar ki Dastak and Tarbiyat ke Jadeed Usloob (print and e-book). Umair wrote The Journey to Excellence (hard copy by order form, e-book on Amazon). None shows a price.
    - Unblocks: the price and buy button on each book page, the delivery information, and whether the Urdu books get pages of their own.

## Priority 2: business clients

19. **Which Mumkin business sends invoices to Saudi companies, and does it have a commercial registration and a VAT number in KSA?**
    - What we found: Saudi companies usually need a supplier with local registration and an invoice that includes 15% VAT. Training providers that issue certificates may also need a licence from the Saudi technical training authority.
    - Unblocks: the business details in the footer, the For Business promise, and whether Riyadh can take online payment at all.
20. **Which companies may we name as clients, with logos and results, and do you have their written permission?**
    - What we found: the current site names no corporate clients. Its one CFO testimonial has no company name.
    - Unblocks: the proof section on For Business, which matters most to HR buyers.
21. **After a business inquiry, who replies, within what time, and is there a capability document or price guide for companies to download?**
    - What we found: corporate coaching sites such as BetterUp and CoachHub use a short form in two steps, and publish how they choose their coaches. The current site's strongest business offers are the emotional intelligence assessment and Stakeholder Centered Coaching.
    - Unblocks: the inquiry form fields (company size, number of people, in person or online, city, timing) and the confirmation message.

## Priority 2: law, tax and sensitive information

22. **Are session prices shown with tax included? Is Mumkin registered for sales tax on services in Pakistan and for VAT in KSA?**
    - What we found: sales tax on services in Pakistan is 15% to 16% depending on the province or Islamabad. VAT in KSA is 15%.
    - Unblocks: price display and the receipt template.
23. **If Mumkin sells online to people in KSA, which business details must the site show?**
    - What we found: a summary of the Saudi e-commerce rules lists the commercial registration number, the VAT number, proof of registration with the Saudi Business Center, terms, a privacy policy, a refund policy and a way to complain in Arabic. Mumkin's adviser should confirm what applies to coaching.
    - Unblocks: the footer, the policy pages and whether some text must exist in Arabic even with an English site.
24. **What may "Find my match" and the booking form ask about a client's situation, who reads the answers, and how long are they kept?**
    - What we found: some coaches work with emotional difficulty and fertility-related stress. Under Saudi data protection law, health information is sensitive, and sending it outside KSA is restricted. Zoom and many hosting services store data outside both countries.
    - Unblocks: the questionnaire design, consent text, the privacy policy and where the booking table is hosted.
25. **When a client needs more than coaching, such as help for depression or a crisis, what should the coach and the site do?**
    - Why it matters: the emotional wellbeing and parenting areas will attract people in distress. The site needs a short note on what coaching is not, and where to get urgent help in Pakistan and KSA.
    - Unblocks: the wording on wellbeing pages and coach profiles, and the intake questions.

## Priority 2: content and approvals

26. **Since no one approves content yet, who can approve each coach's bio, photo and price, and what do we do with a coach who has not replied by the deadline: publish the short version, or hide the profile?**
    - What we found: the agreement asks for one contact who gives feedback within 3 working days, and the timeline moves back when content is late.
    - Unblocks: the content calendar and the launch date.
27. **Will Mumkin arrange one photo session for all coaches, or should each coach send their own photo?**
    - What we found: only 5 of the 10 coaches on the current site have a real photo, and several have no location.
    - Why it matters: coaches are compared side by side, and mixed photos make some look less credible.
    - Unblocks: the image style in the design system and the photo deadline.
28. **Do any recorded client testimonials exist, and will clients agree to be named?**
    - What we found: the four video testimonial cards have no video. The one published quote, from Abubaker Sanaullah Yugovi, praises "Nayyar Sahab and Umair Sahab", while the coach's profile spells Nayyer.
    - Why it matters: coaching is private, so many clients will only allow initials or a job title.
    - Unblocks: the testimonial format and the consent form we hand to Mumkin.
29. **When a coach leaves Mumkin, what happens to their profile, reviews and booking page?**
    - Unblocks: the coach agreement Mumkin signs with each coach, and the rule for removing or redirecting a profile.

## Priority 3: phase 2 and growth

30. **For course sales, is a manual bank transfer acceptable, or will Mumkin open an online payment account before phase 2?**
    - What we found: Tutor LMS can show bank transfer instructions as a payment method, but someone has to check each payment before the learner gets access. The agreement makes the merchant account Mumkin's job.
    - Unblocks: the course checkout and the phase 2 start date.
31. **What do course certificates claim? Do they count toward any coaching body's hours, and will learners in KSA receive them?**
    - Unblocks: the certificate wording and whether a Saudi training licence question needs an answer before launch.
32. **Who are Mumkin's Riyadh clients today: South Asian professionals, Saudi nationals, or both? If Saudi nationals matter within a year, should we prepare the theme for a right-to-left Arabic version now?**
    - Why it matters: English comes first, but preparing for Arabic during the build costs much less than reworking the theme later.
    - Unblocks: one setting in the theme build and the roadmap after launch.
33. **Which WhatsApp number answers inquiries, and who replies to it? Who controls the mumkin.co domain and the coaches' email accounts?**
    - What we found: the coming soon page and the current site use a personal mobile number, the current site's WhatsApp icon opens a community group rather than a chat, and coaches have mumkin.co email addresses.
    - Why it matters: moving the website must not break email, and inquiries must reach a person who answers.
    - Unblocks: the contact buttons and the launch checklist.

## Sources

- [Current Mumkin website](https://mumkin.co)
- [Calendly payments through Stripe](https://calendly.com/help/calendly-stripe)
- [Cal.com paid events](https://cal.com/help/events/paid-events.md)
- [Tutor LMS manual payment](https://docs.themeum.com/tutor-lms/payment-gateways/manual-payment/)
- [Muhammad Umair Akram on Noomii](https://www.noomii.com/users/muhammad_umair-akram)
- [Salla: seller obligations under the Saudi e-commerce rules](https://help.salla.sa/en/article/merchant-ecommerce-obligations/g0cbvwqncrfmptexs580y6f7.md)
- [King & Spalding: data transfers under Saudi data protection law](https://www.kslaw.com/Insights/Articles/international-personal-data-transfers-under-saudi-arabias-data-protection-law)
- [PwC: Pakistan sales tax on services](https://taxsummaries.pwc.com/Pakistan/Corporate/Other-taxes)
- [Legal 500: training companies in Saudi Arabia](https://www.legal500.com/developments/?p=51080)
- Project files: the proposal, the agreement, the handoff, the pitch concept, our review of every page on mumkin.co, and our research on comparable coaching sites (Tony Robbins, BetterUp, CoachHub, BetterHelp, Psychology Today, MentorCruise, Noomii)
