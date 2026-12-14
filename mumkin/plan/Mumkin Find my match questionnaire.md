# Mumkin Find my match questionnaire

Dec 13, 2026 · @Insta

## Summary

Find my match is 6 short questions, one per screen, that take about 90 seconds and end with a visitor's top 3 Mumkin coaches and a free discovery call to book. No sign-up or contact details are needed to see the matches.

- **Who it's for:** individuals looking for a coach. Organisations leave at question 1 for the consultation form, and coaches get a link to Become a Coach.
- **What it asks:** who the coaching is for, what they want help with, which best describes them, how they'd like to meet, languages, and an optional coach preference.
- **How it matches:** hard filters first (accepting clients, city, language and the optional coach preference), then a 100-point score on area, who the coach helps, format, language and next availability.
- **What it ends with:** 3 coaches with plain reasons, price and next free slot from Mumkin's own booking calendar, and one main button: Book a free discovery call.
- **When nothing fits:** an honest "closest matches" view and a short "Let Mumkin find you a coach" form.

&#91;embedded content: Find my match flow · 6 questions, 2 routes, 2 outcomes\]

Organisations leave at the first question; everyone else sees either their top 3 coaches or an honest closest-match view with a way to ask Mumkin.

It replaces the concept's 3-step pop-up, which scored only the coaching area, ignored its own third question and showed a single coach. It borrows from [BetterHelp](https://www.betterhelp.com/find-a-therapist/) (a short quiz with a progress counter, matching on needs, location, preferences and availability, and switching anytime) and [BetterUp](https://support.betterup.com/hc/en-us/articles/360047532451-Selecting-or-Changing-Your-Coach) (focus areas plus language, time zone and style, with a way to browse more matches and switch coach).

## The questions

Every screen has one question, a thin progress bar with a "Question 2 of 6" counter, a Back button that keeps answers, and a Continue button. Questions 5 and 6 can be skipped.

**Start screen.** "Find a coach who fits you, in about 90 seconds. 6 quick questions, no sign-up." One line under it: "Your answers are only used to suggest coaches." with a link to the privacy notice. Small links: "Looking for coaching for your team? Talk to us" and "Are you a coach? Join Mumkin".

### 1. Who is the coaching for?

- Myself
- My team or organisation (goes straight to the consultation form)

**Why:** it splits the two journeys at once, so business visitors don't answer questions meant for individuals.

### 2. What would you like help with? (choose up to 2)

Each answer is written as the visitor's problem, with the coaching area it maps to in the build.

| Answer the visitor sees | Coaching area |
| --- | --- |
| Leading well at a senior level | Executive coaching |
| Becoming a better manager or leader | Leadership development |
| Starting or growing my business | Business & entrepreneurship |
| My next career step or a career change | Career development |
| Confidence and self-belief | Mindset & confidence |
| A big change in my life | Life transitions |
| Communicating better with people at work | Team & communication |
| Focus, habits and getting things done | Performance & focus |
| Motherhood or parenting | Parenting & motherhood |
| Stress, emotions and feeling balanced | Emotional wellbeing |
| I'm not sure yet | No area; favours coaches with broad focus |

**Why:** this is the strongest signal for fit. Up to 2 lets people with linked goals (career and confidence) say so without a long list.

Under the wellbeing answer, a short note: "Coaching isn't a replacement for medical or mental health care. If you're struggling to cope, please reach out to a doctor or a local helpline." with a link to a help page Mumkin keeps up to date.

### 3. Which best describes you?

- Senior leader or executive
- Manager or team lead
- Business owner or founder
- Working professional
- Student or early in my career
- Parent or caregiver
- Something else

**Why:** it matches the coach's "who I help" field, so a first-time manager isn't sent the same coach as a CEO.

### 4. How would you like to meet?

- Online by video
- In person in Islamabad
- In person in Riyadh
- Either is fine

A line under the answers shows the detected time zone, for example "Times will show in Pakistan time (PKT). Change", so slots on the results page are in the visitor's own time.

**Why:** in-person sessions need a coach in the same city; online needs only the time zone.

### 5. Which languages are you comfortable being coached in? (optional, choose any)

- English
- Urdu
- Arabic

**Why:** many visitors talk more easily about personal goals in their first language. The site launches in English, but coach profiles can list languages now. Skipping counts as English.

### 6. Would you prefer a woman or a man as your coach? (optional)

- No preference
- A woman
- A man

**Why:** some visitors, especially for parenting, motherhood or wellbeing topics, are more at ease with a coach of the same gender. It only applies if each coach agrees to list it.

**See my matches** is the last button. There is no free-text box: personal details belong in the conversation with the coach, not in a form.

There is no budget question. The research suggested one, but with about 10 coaches a budget filter would often leave fewer than 3, so every card shows its price instead. Mumkin can add it later as question 7 if visitors ask.

## Matching rules

Matching runs in three steps: filter out coaches who can't serve the visitor, score the rest out of 100, then show the top 3. Mumkin's admin can change the weights and thresholds in a settings page without a developer.

### Step 1: filters

A coach is left out if any of these is true:

- They aren't accepting new clients, or matching is switched off on their profile.
- The visitor chose in person in a city where the coach doesn't meet in person.
- The visitor chose languages and the coach speaks none of them.
- The visitor chose a coach gender and the coach's listed gender differs.

If fewer than 3 coaches are left, filters are relaxed in this order: in-person city (offer online instead), then language. A relaxed result is always labelled, for example "Online only: no in-person coach in Riyadh for this yet". The gender preference is never relaxed silently; the visitor is asked whether to widen it.

### Step 2: score out of 100

| Signal | Visitor answer | Coach field | Points |
| --- | --- | --- | --- |
| Main area | First area picked (Q2) | In the coach's top 3 focus areas / in other areas | 35 / 20 |
| Second area | Second area picked (Q2) | In top 3 / in other areas | 15 / 8 |
| Who they help | Role (Q3) | In the coach's "who I help" list | 20 |
| How they meet | Format and city (Q4) | Offers that format, in that city | 10 |
| Language | Urdu or Arabic picked (Q5) | Speaks it | 10 |
| Availability | (none) | Next free slot within 7 days / within 14 days | 10 / 5 |

With one area picked, the main area is worth up to 50 points (35 + 15 for a top-3 match), so a single focused answer isn't penalised. "I'm not sure yet" gives 20 points to coaches whose focus areas include Life transitions or Mindset & confidence, since they cover broad goals, and the results page leans on the discovery call.

### Step 3: rank and label

- **Strong match:** 60 points or more.
- **Good match:** 40 to 59 points.
- **Below 40:** not shown as a match; see the no-match section.
- **Ties:** the coach with the earlier free slot comes first; equal ties rotate, so the same coach doesn't always win.
- **Featured coaches** on the home page never get extra points in matching.

The visitor sees the label and reasons, never the raw number or a percentage, which would suggest a precision the rules don't have.

### Missing data and edge cases

- **Empty coach field:** never filters a coach out, scores 0 for that signal, and gives no reason on the card. A coach joins matching only once their top focus areas and at least one format are filled in.
- **No free times:** a coach with nothing free in the next 6 weeks of the booking calendar still shows, scores 0 for availability, and the card says "Fully booked for now" with "Ask Mumkin about this coach" in place of the Book button.
- **No discovery call:** if a coach doesn't offer one, the button reads "Book a session" and shows the price.
- **"Either is fine" for meeting:** every coach passes the city filter and online coaches get the format points.
- **No language picked, or none listed by a coach:** both count as English.
- **Fewer than 3 coaches even after relaxing:** show the 1 or 2 that pass, never padded with weak matches.
- **Same answers, same page:** the tie rotation is fixed per submission, so refreshing the results doesn't reshuffle the coaches.

### Starting data from the concept

These focus areas come from the pitch concept's coach records and need each coach's sign-off. The concept has no languages, formats or prices for any coach yet. The current mumkin.co bios give a first "who I help" for six of them, listed under the table.

| Coach | Focus areas in the concept | Location in the concept |
| --- | --- | --- |
| Nayyer Abdul Rab | Leadership, Executive, Team & communication, Business | Riyadh |
| Faisal Yasin Khan | Business, Leadership, Performance & focus | Riyadh |
| Muhammad Umair Akram | Mindset, Career, Life transitions | Islamabad |
| Muhammad Abdul Rab | Life transitions, Mindset | Not given |
| Saad Haque | Mindset, Career, Performance & focus | Not given |
| Hina Farhan | Parenting & motherhood, Life transitions, Emotional wellbeing | Not given |
| Nighat Fatima Haque | Life transitions, Mindset, Emotional wellbeing | Not given |
| Sumaiya Afzal | Emotional wellbeing, Mindset, Life transitions | Not given |
| Syeda Khoula Shafiq | Parenting & motherhood, Life transitions, Emotional wellbeing | Not given |
| Zoia Asif | Emotional wellbeing, Life transitions, Mindset | Not given |

With this data, Executive and Team & communication each have one coach, and Career and Business have two. The matcher works best with at least 2 coaches per area, so the proposal's 12+ coaches should fill those gaps first.

**First "who I help" from today's mumkin.co bios** (each coach to confirm):

- Saad Haque: ambitious professionals.
- Hina Farhan: new mothers.
- Sumaiya Afzal: women building emotional strength.
- Zoia Asif: young women, including stress around fertility.
- Nighat Fatima Haque: people looking for happiness and a positive mindset.
- Syeda Khoula Shafiq: mothers, and parenting.

Muhammad Abdul Rab's bio is about teaching Quran and Arabic, so his coaching areas need confirming before he is included in matching. Gender intelligence (the Mars and Venus approach) is a Mumkin specialty on the current site; it has no area of its own here and is listed as an open question.

**Worked example.** A visitor picks "My next career step" then "Confidence and self-belief", says they're a working professional and wants online sessions. Muhammad Umair Akram and Saad Haque both have Career and Mindset in their top 3, so each scores 50 on areas before role, format, language and availability decide their order. A third coach with Mindset only, such as Nighat Fatima Haque, scores 15 on areas and needs a role and availability match to reach Good match.

## Results page

The results page shows up to 3 coaches, best first, each with the reasons for the match and one main button: Book a free discovery call. It lives at /match/results.

**Top of the page.** "Your top 3 coaches" and a row of the visitor's answers as small chips ("Career step · Confidence · Online · Urdu") with an "Edit answers" link that returns to the question with answers kept.

**Each coach card**

- Photo, name, and headline ("Helps professionals with career changes and confidence").
- Match label: Strong match or Good match.
- "Why we matched you": 2 or 3 reasons built from the rules, for example "Focuses on career changes", "Works with working professionals", "Coaches in Urdu and English", "Meets online".
- Credential, with a "Verified" mark only after Mumkin has checked it against the issuer's public directory.
- Languages, format and city.
- Price per session in PKR and SAR, and the length of the free discovery call.
- Sessions booked through Mumkin ("42 sessions booked"), shown only once the coach passes the minimum Mumkin sets in the booking plugin, for example 10.
- One short testimonial that names the coach, where Mumkin has one. Today's mumkin.co testimonials name Nayyer Abdul Rab, Muhammad Umair Akram, Faisal Yasin Khan and Syeda Khoula Shafiq.
- Next free slot in the visitor's time zone ("Next available: Tue 16 Dec, 6:00 pm PKT"), worked out live by Mumkin's booking plugin from the coach's weekly availability, time off and existing bookings.
- Primary button: **Book a free discovery call**, which opens that coach's booking calendar with the free discovery call already chosen. The free call needs no payment and goes straight to Confirmed, as the booking plan sets out. If the visitor's email has already had its one free call, the booking form offers a paid session instead and shows its price.
- Text link: View profile.

**Below the cards**

- "Not quite right?" with Edit answers, "See all coaches for career development" (the directory filtered by the first area), and "Help me choose", which opens the short Mumkin contact form.
- One line of reassurance: "If the first call doesn't feel right, we'll help you find another coach." Only if Mumkin agrees to offer this.

On a phone the cards stack, the button sits full width under each card, and the coach's booking calendar loads only after the visitor taps Book, which keeps the page fast on mobile networks.

### What the page says in each state

| State | What the visitor sees |
| --- | --- |
| Too many areas picked | "Choose up to 2 areas." next to the question, and Continue stays on the screen. |
| Finding matches | "Finding coaches who fit…" for at most 2 seconds; the cards load in place. |
| City relaxed | "No coach meets in person in Riyadh for this yet, so these coaches meet online." |
| Coach preference would leave fewer than 3 | "Only 1 coach fits all of this. See coaches of any gender too?" with Yes and No. |
| Free call already used | In the booking form: "You've already had a free call with Mumkin, so this will be a paid session." with the price. |
| Slot taken while booking | "Someone has just booked that time. Here are the next free times." |
| Server error | "We couldn't load your matches. Try again, or browse all coaches." Answers are kept. |
| Came back later | Answers are kept only for the browser tab, so a new visit starts fresh with "Start again". |

## No good match and the organisation route

### When no coach scores 40

The page says so plainly: "We don't have a listed coach who fits all of this yet." It then shows:

1. Up to 2 closest coaches, labelled "Closest match" with what they don't cover ("Meets online only").
2. A short **Let Mumkin find you a coach** form: first name, email, phone or WhatsApp (optional), best time to contact, and the follow-up consent box. Mumkin's team replies within the time it commits to, for example 2 working days.
3. Links to browse all coaches and to the coaching area page.

Every no-match is logged with its answers (without contact details unless the form is sent), so Mumkin can see which areas, languages and cities need more coaches.

### Organisations

Choosing "My team or organisation" at question 1 goes straight to the For Business consultation form, with a line at the top: "Tell us about your team and we'll suggest the right coaching." The form keeps to what a first call needs:

- Name, work email, organisation, job title
- Team size: 1 to 10, 11 to 50, 51 to 200, more than 200
- What you'd like help with: Executive coaching, Leadership development, Team & communication, Performance & focus, Business, Other
- Country: Pakistan, Saudi Arabia, Other
- Anything else (optional)
- Follow-up consent

The form records "Source: Find my match" so Mumkin can measure this route. The thank-you page says who will reply and by when.

## Lead capture and privacy

Visitors see their matches without giving a name, email or phone number. Contact details are asked for only at a step that needs them: booking a call, the no-match form, the consultation form, or an optional "Email me my matches".

- **Ask only what's needed.** No date of birth, no health questions, no free-text box in the questionnaire. The wellbeing answer is worded as a goal, not a condition.
- **Adults only.** The start screen says Find my match is for people 18 and over. A parent who wants help for a teenager chooses "Motherhood or parenting" and is coached as the parent.
- **Consent is separate and unticked.** Next to any email field: "Send me occasional coaching tips and news from Mumkin" (unticked). Booking a call never depends on ticking it. Store the wording, the version and the time with each lead.
- **Answers stay out of the URL.** Keep them in the browser's session storage and send them to the server only on submit, so they don't land in analytics or shared links. The directory link carries only the area filter.
- **The coach sees answers only after a booking**, and only if the visitor leaves "Share my answers with my coach" ticked in the booking form, which is ticked by default with a plain explanation.
- **Anonymous answers are kept for improvement**: completion, drop-off per question, areas and languages asked for, no-match rate. These carry no contact details.
- **Retention.** Delete leads that never book after 12 months, and on request at any time (Mumkin to confirm the period).
- **Where the law is stricter.** Saudi Arabia's data protection law treats health data as sensitive and limits sending personal data abroad, which is one more reason the questionnaire collects nothing about health. Mumkin should confirm with its adviser where the site is hosted and what the privacy notice must say for Pakistan and Saudi Arabia.

### Accessibility (WCAG 2.2 AA)

- A full page, not a pop-up, so the browser's back button, zoom and screen readers behave normally.
- Each question is a fieldset with its legend; answers are real radio buttons or checkboxes styled as large tap targets of at least 44 by 44 pixels.
- After Continue, focus moves to the new question's heading, and the counter is text ("Question 3 of 6"), not only a bar.
- No auto-advance and no time limit; errors say what to do ("Choose up to 2 areas").
- Motion respects the reduced-motion setting.

## Data fields for the WordPress build

The matcher needs coach fields Mumkin can edit without a developer, two taxonomies, a record of each submission and a small settings page. Scoring runs on the server through one REST endpoint (for example /wp-json/mumkin/v1/match), so the rules stay in one place. Prices, discovery calls and free times come from Mumkin's own booking plugin (the custom WordPress plugin in the booking plan), not from Cal.com or Calendly, so the matcher and the booking calendar always agree.

### Coach (custom post type, custom fields)

| Field | Type | Used for |
| --- | --- | --- |
| Name, photo, headline, approved bio | Text, image | Card and profile |
| Top focus areas | Coaching area terms, 1 to 3 | Main area points |
| Other focus areas | Coaching area terms | Second-tier area points |
| Who I help | Audience terms | Role points |
| Languages | English, Urdu, Arabic (multi) | Filter and points |
| Formats | Online, In person (multi) | Filter and points |
| In-person cities | Islamabad, Riyadh (multi) | Filter |
| Gender (optional, coach agrees to list) | Woman, Man, Not listed | Q6 filter only |
| Time zone | Select | Showing slots |
| Price per session | Read from the session types, so prices are typed once | Card |
| Discovery call | A session type that needs no payment, with its length | Card and button |
| Session types | Linked from the booking plugin's session types (name, length, PKR and SAR price, needs payment) | Price, discovery call and Book button |
| Next free slot | Worked out by the booking plugin from availability, time off and bookings; cached for 15 minutes | Availability points and card |
| Sessions booked | Counted by the booking plugin; shown from the minimum in its settings | Card |
| Credential, issuer, verified | Text, text, Yes/No + date checked | Verified mark |
| Accepting new clients | Yes/No | Filter |
| Include in matching | Yes/No | Filter (lets Mumkin hide a coach) |

### Taxonomies

- **Coaching area:** the 10 areas, each with its page name and the visitor-facing answer wording from question 2.
- **Audience:** Senior leaders and executives, Managers and team leads, Business owners and founders, Working professionals, Students and early career, Parents and caregivers.

### Match submission (custom table or post type)

| Field | Notes |
| --- | --- |
| ID, created at, source page, campaign tags | Where the visitor started |
| Answers | Who, areas (1 or 2), role, format, city, languages, coach preference |
| Time zone | Detected or chosen |
| Result type | Match, closest match, organisation route |
| Coaches shown | IDs, scores and order |
| Coach clicked, call booked | For measuring results to bookings; the booking plugin stores this submission's ID on the booking, so a confirmed call is traced back to its match |
| Lead ID | Empty unless contact details were sent |

### Lead

Name, email, phone or WhatsApp (optional), best time to contact, form it came from, follow-up consent (yes/no, wording version, time), assigned to, status (new, contacted, booked, closed). A lead and a booking customer with the same email are one person: the lead links to the booking plugin's customer record, so nobody is counted twice.

### Settings page (Mumkin admin)

Point weights, the Strong and Good thresholds, the order filters relax in, the help-page link under the wellbeing answer, who receives no-match and consultation emails, and the promised reply time.

### Events to measure

These feed the measures in the suggestions. None carries a name, email or phone number; areas and coaches are sent as IDs.

- match\_start, with the page it started from
- match\_step, with the question number, sent on Continue and on Back
- match\_complete, with the result type (match, closest match, organisation)
- match\_edit\_answers
- match\_view\_profile and match\_book\_click, with the coach ID and card position
- booking\_confirmed, sent by the booking plugin with the match submission ID
- match\_help\_form\_sent and match\_org\_form\_sent

### Match endpoint

The browser sends the answers once, on See my matches, and gets back up to 3 coaches already ranked and labelled. Scores stay on the server.

```
POST /wp-json/mumkin/v1/match
{ "who": "self", "areas": ["career", "mindset"], "role": "professional",
  "format": "online", "city": null, "languages": ["en", "ur"],
  "coach_gender": null, "timezone": "Asia/Karachi", "source": "/" }

200 OK
{ "submission_id": "m_123", "result": "match", "relaxed": [],
  "coaches": [ { "id": 42, "label": "strong",
    "reasons": ["Focuses on career changes", "Coaches in Urdu and English"],
    "next_slot": "2026-12-16T18:00:00+05:00", "discovery_call": true } ] }
```

The endpoint checks a nonce and limits requests per visitor, and accepts only the answer values listed in the questions, so it can't be used to pull coach data in bulk.

### Tests before launch

1. The worked example above returns Muhammad Umair Akram and Saad Haque as the top two.
2. In person in a city where no coach fits returns online coaches with the relaxed label.
3. A coach preference that leaves fewer than 3 coaches asks before widening, and never widens on its own.
4. A coach switched to not accepting clients never appears, even as a closest match.
5. A coach with no free times shows "Fully booked for now" and no Book button.
6. "I'm not sure yet" returns coaches with Life transitions or Mindset.
7. An email that already had a free call is offered a paid session in the booking form.
8. The whole flow works with a keyboard alone and with a screen reader, on a 360-pixel-wide phone.
9. No answer appears in the page address or in analytics.

## Suggestions

1. **Make it a page, not a pop-up.** The concept opened matching in a modal; a page at /match works with the back button, can be linked from ads and emails, and is easier to make accessible.
2. **Start it from where people already are.** "Help me choose" in the home hero and at the top of the directory, and "Find my match" on each coaching area page with question 2 already answered, which cuts the quiz to 5 questions.
3. **Show 3 coaches, not 1.** A choice of three builds trust; one result feels like a guess, and the concept itself called its rule "illustrative".
4. **Make the free discovery call the one main action.** The research found it's the common first step on the big coaching sites, and it books instantly while paid sessions wait for the bank transfer check.
5. **Offer a second match.** If the first call doesn't feel right, Mumkin suggests another coach at no cost, as BetterHelp and BetterUp let members switch.
6. **Give a human fallback.** "Help me choose" sends a short form, or opens a direct WhatsApp chat with Mumkin's team (the current site's WhatsApp icon opens a community group instead), since many visitors in Pakistan and Saudi Arabia prefer it to email.
7. **Fill gaps before launch.** Aim for at least 2 coaches in every area, and use the no-match log after launch to decide which coaches to recruit next.
8. **Measure four numbers.** Quiz start rate, completion rate (with a target Mumkin sets after the first month), drop-off per question, and the share of results that lead to a booked call.
9. **Keep it ready for Urdu and Arabic.** All question and answer text in translatable strings, as the English-first decision asks.
10. **Retire the current self-discovery questionnaire.** mumkin.co's 3-step quiz rates 19 life areas and then stops, and its "Book your free session" button leads there. Point that button to /match and add the old quiz's address to the redirects list, so returning visitors land on something that ends in a booking.
11. **Verify before showing a credential.** The concept lists Nayyer Abdul Rab as PCC; the Verified mark waits until Mumkin checks each credential in the issuer's public directory.
12. **Use real photos.** About half of the coaches have a photo on mumkin.co today; until the rest do, cards show initials on a plain background rather than a stock image.

### What Mumkin needs to supply for each coach

- [ ] Confirmed top 3 focus areas and other areas
- [ ] Who they help (from the audience list)
- [ ] Languages they coach in
- [ ] Online, in person, and which city
- [ ] Price per session in PKR and SAR
- [ ] Whether they offer a free discovery call, and how long
- [ ] Their weekly availability and time off, entered in the booking plugin
- [ ] Whether they agree to list their gender for the coach-preference question
- [ ] Credential details so Mumkin can verify them
- [ ] A professional photo
- [ ] One short testimonial they're happy to show, with the client's permission

### Open questions for Mumkin

Each has the answer this design assumes until Mumkin says otherwise.

- Is the discovery call free with every coach, and how long is it? Assumed: yes, 20 minutes, one per email.
- Will Mumkin offer a free second match if the first call isn't right? Assumed: yes.
- Who receives no-match and consultation leads, and how fast can they reply? Assumed: the booking manager, within 2 working days.
- Is a coach-gender preference acceptable to Mumkin and its coaches? Assumed: yes, optional, and only for coaches who agree to list it.
- Should the results page offer WhatsApp? Assumed: a direct chat with Mumkin's team, not the community group.
- Should the questionnaire ask about budget? Assumed: no; every card shows its price.
- Should gender intelligence or relationships be an area of its own? Assumed: no for launch; it sits under Team & communication, as the sitemap assumes.
- Is Find my match for adults only? Assumed: 18 and over; parents of teens are coached as parents.
- From how many sessions should a coach's booking count show? Assumed: 10.
- How long are leads that never book kept? Assumed: 12 months.

### Sources

- [BetterHelp find a therapist](https://www.betterhelp.com/find-a-therapist/): 8-step quiz with progress counter; matching on location, preferences and availability; switch therapist anytime.
- [BetterUp: selecting or changing your coach](https://support.betterup.com/hc/en-us/articles/360047532451-Selecting-or-Changing-Your-Coach): focus areas plus time zone, language and coaching style; browse more matches; switch coach.
- [Mumkin research on similar coaching sites](https://claude.ai/artifact/KrzptK7RZsUcBf4kGDMDLY): free first session, short matching quiz, coach cards with price, languages and availability.
- Mumkin handoff, pitch concept (coach focus areas and the 3-step matching pop-up) and the English-first decision, in the project files.
- [Booking plan](https://claude.ai/artifact/Qkq1m4caMaR51B7yHXn16P): Mumkin's own WordPress booking plugin, its calendar, free discovery call and session types.
- [mumkin.co review](https://claude.ai/artifact/4AXPdxuXGA1QXky2VWtGVd): the current self-discovery quiz, coach bios, testimonials, photos and WhatsApp link.
