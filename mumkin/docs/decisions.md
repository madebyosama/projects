# Mumkin v2: decisions so far

What the client asked for while redesigning v2 (`mumkin/v2`). Read this before changing any page.

## Direction
- The home page is for organisations only: hero, "Bring Mumkin in", the three founders, books, closing call to action. Nothing for individuals.
- The site should inspire, not sell. A visitor should feel the work is premium; we don't push them to hire us.
- Keep the design system: the existing tokens, Stack Sans fonts and mk-* components. Change layout and copy only.
- Copy is global ("worldwide"), not "Pakistan and Saudi Arabia".

## Words and tone
- Never use "free".
- Never use "client" in visible copy. Use "people", "in their words" and so on.
- Nothing salesy: no stacked reassurances like "no payment, no commitment", no pushy buttons.
- No eyebrows (the small labels above headings), anywhere.
- No left-border quote bars.
- One call to action per section. Cards in a list can each link, but a section never has two buttons.
- The organisations page is labelled "For Organisations" (its URL is still /for-business).

## Images
- Never use the same photo twice on a page.
- No images with text on them (posters, slides).
- Mumkin has only 4 distinct real photos. nayyer-teaching.webp is the same picture as leading-by-coaching.webp. Free stock sites had nothing premium, so a photo shoot is the real fix.

## Layout references
- Books page and workshop history follow Mark Manson's books page and story timeline (markmanson.net/books, /about).
- Workshop history is a timeline: a big year, one headline, one line and a recording upfront, with the session list tucked under it.
- Coaches on the home page are three tall portraits with a centred heading. The whole card opens the profile, with no "browse" or "view profile" links.

## Header
- Home: transparent over a full-screen hero. It hides while you scroll down and comes back on scroll up.
- Every other page: the normal white sticky header, which never hides.

## Removed sections are kept, not deleted
- `/archive` (hidden, not indexed) holds every hero example (A to F) and every section taken off a page.
- When a section leaves a page, move its JSX into `src/app/(site)/archive/page.tsx` under a `<Gone>` label.

## Still open
- The testimonials are made-up samples (now in the archive). Real, approved quotes are needed.
- The policy pages are still drafts, but no longer say so.
- "Omar" is assumed to be Muhammad Umair Akram. This is not confirmed.

## Update (20 Dec 2026)
- Header stays visible on every page (no hide on scroll). Hero pages (/, /books, /about, /for-business, /workshops) start transparent over the hero, with a "Talk to us" button.
- Each hero matches its page's job: Home has the video; For Leaders has a photo bleeding off the right edge plus three ways we work; About is text-only with the ممکن watermark; Books has the fanned covers; Workshops has a full-screen video with the text centred near the bottom.
- No boxy design: cards, lists, notes and forms sit on hairlines and white space, with no borders, fills or shadows.
- Process steps are one row per step with a big number, never columns that look like slides.
- Every `.section` is at least 600px tall.
- Browser tab titles use each page's headline: "<Page>: <headline> | Mumkin".
- Top menu: For Leaders, + Coaching (a dropdown with Workshops and Books), About. Hero pages have no button in the header. Other pages keep "Find my coach".
- For Leaders' second section is "You've heard this before": things leaders say, and tapping one shows what coaching changes.

## Simplification (20 Dec 2026), modelled on francoisbach.com
- Each section is a headline, a line or two of text and pictures. No step-by-step "how it works" sections, no grids of boxes, no closing bands.
- Cut and moved to /archive: the home closing band; For Leaders programmes and its 4 steps; About's 5 steps, methods, "People at every stage" and closing band; the Workshops note and closing band; the coach profile's booking button and price, availability panel, and "More coaches like".
- Individual-coaching pages (match, coach directory, coaching areas, booking, Stories, FAQ, Become a coach) are no longer linked from the menus, footer or kept pages. The pages still exist.
- Coach profiles end with "Bring <name> to your team", which goes to the consultation form.
- Footer: logo, one line, email, phone, social icons, and links to For Leaders, Workshops, Books, About and Contact.
- The consultation form asks one question at a time, starting with "What would you like to achieve?".

## Akaneya-style pass: not adopted (20 Dec 2026)
- Kept on branch mumkin-akaneya-style. Its centred home hero with quiet text links and the two About story sections are saved in /archive.
- Footer is back to its link columns (Coaching, Leaders, Learn, Mumkin). The line under the logo stays worldwide.
- Home is now the video hero and the Books section only. "Bring Mumkin in" and the coaches portraits moved to /archive.
- "For Leaders" is renamed "For Organisations" (the URL stays /for-business). Its page is now the hero and the consultation form: "You’ve heard this before" and the coaches portraits moved to /archive.
- Books hero: light sky background, centred headline with "Books" highlighted, two real facts (number of books, languages) and the covers lying on the table, the outer two cut off by the screen edge. The navy fan hero moved to /archive. /books is no longer a transparent-header page.
- Home hero is the centred video hero with quiet text links (Talk to us, Workshops, Books). The earlier left-aligned hero is ConceptE in /archive.
