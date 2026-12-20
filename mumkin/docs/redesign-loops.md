# v2 home page: 10 improvement loops

20 December 2026. Same design system (tokens, Stack Sans, `mk-*` components). Only copy, section order and section content changed.

## Scoring (10 rules from the research, 10 points each)
Clear in 5 seconds · company value · individual value · hooks between sections · simple words · named proof · one clear button per audience · truthful · global · order and flow

## Scores by loop
- **Loop 0, baseline: 42.** Two heroes and two H1s. "Find my coach" six times. The company offer was the 7th section. "Pakistan and Saudi Arabia". Sample "next free call" dates.
- **Loop 1: 49.** One hero, the video one. The second hero and the random-coach card were removed. Copy made global.
- **Loop 2: 57.** Two doors in the hero ("Coaching for my team" / "Coaching for me"). "One Mumkin. Three ways in." became "Is this for your team, or for you?" The coaches door moved to the footer only.
- **Loop 3: 62.** The organisations band moved up to 3rd. New copy: "Your strategy is only as good as the people leading it." Founders' corporate background, and four outcomes: coach leaders, prove it worked, lift teams, anywhere.
- **Loop 4: 64.** The CFO testimonial from mumkin.co (names Nayyer and Faisal) shows beside the client quote.
- **Loop 5: 68.** Headings chain together: "What's on your mind?" → "Coaches who have been where you are" → "Four steps. The first one is free." → "Watch a coach at work first" → "Not ready to talk yet?" The closing band has a button for each audience.
- **Loop 6: 70.** Order: hero → two doors → organisations → areas → coaches → how it works → quotes → videos → workshops and books → close. Section backgrounds alternate again.
- **Loop 7: 76.** Repetition removed, claims tightened to what the research supports ("technology and finance"), individual copy sharpened.
- **Loop 8: 78.** Type-check, lint and tests pass. Desktop render checked.
- **Loop 9: 79.** Shortened the photo caption on the organisations band.
- **Loop 10:** this log.

## What would lift it further (not done)
- The site header still says "Find my coach" on every page. It could say "Talk to us", but that changes every page.
- Client logos, once Mumkin gives permission. This is the biggest proof gain left.
- The CFO quote is the part published on mumkin.co. Check the full wording and permission with the client.
- `/for-business` still has the old copy. It should match the new band.
- Check the phone layout on a real phone. The headless screenshot can't go narrower than about 500px.

## Files changed
- `v2/src/app/(site)/page.tsx`: sections, copy and order
- `v2/src/components/hero-examples/concept-e/ConceptE.tsx`: hero copy and buttons
- `v2/src/components/blocks.tsx`: `ClosingBand` takes optional `actions`, and other pages are unchanged
- `v2/src/app/globals.css`: `.mk-paths.two`, a two-column version of the existing doors grid
- `v2/src/content/data/quotes.json`: added the CFO quote, which also shows on Stories and the coaches' pages
