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
- (Superseded below: the header hides on scroll down again.) Header stays visible on every page (no hide on scroll). Hero pages (/, /books, /about, /for-business, /workshops) start transparent over the hero, with a "Talk to us" button.
- Each hero matches its page's job: Home has the video; For Leaders has a photo bleeding off the right edge plus three ways we work; About is text-only with the ممکن watermark; Books has the fanned covers; Workshops has a full-screen video with the text centred near the bottom.
- No boxy design: cards, lists, notes and forms sit on hairlines and white space, with no borders, fills or shadows.
- Process steps are one row per step with a big number, never columns that look like slides.
- Every `.section` is at least 600px tall.
- Browser tab titles use each page's headline: "<Page>: <headline> | Mumkin".
- Top menu: For Organisations, Workshops, Books, About. No dropdown (the dropdown code stays in Header.tsx for later). Hero pages have no button in the header. Other pages keep "Find my coach".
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
- "Talk to us" is its own page, /talk (was a section on For Organisations). One question at a time with a progress bar; short choice lists show as big options and picking one moves on. Seven questions: job title and country were dropped (ask on the call). Every consultation link points to /talk.
- Single book page: the 3D cover opens on click and turns four front-matter pages (half title, title page, credits, contents or summary), built only from real book details. No buttons: click the page in front to turn, the turned page to go back; past the last page it closes. Arrow keys, Enter and Escape work too.
- Talk to us opens as a popup over the current page (intercepting route @modal/(.)talk); visiting /talk directly shows the full page. Phone asks for the country (flag, name, code), guessed from the time zone.
- Splash curtain and trailing cursor dot copied from research/Loved v8. Parallax is CSS scroll-timeline only, on hero media, the book pile and in-page photos.
- Coach pages: booking sidebar restored.
- For Organisations: "What do you want to work on?" and "See our coaches at work" copied from the old home (still in /archive).
- Splash: logo draws on, a hairline fills under it, logo lifts away, then the navy curtain rises with a curved lower edge while the page settles in. CSS only.
- Smooth scroll (Lenis) was tried and removed: native scrolling.
- Single book: one element for shut and open (no cross-fade). Closing reverses opening: pages back, cover lands on the page block, then the book tilts back.
- Header hides while scrolling down and comes back on any scroll up (reverses the earlier "keep it visible" decision). Never hidden in the top 120px, while the mobile menu is open, or while keyboard focus is inside it.
- Books hero fills the first screen (100svh).
- Header no longer hides. Any scroll folds its links into a round burger (always a burger below 1100px). The burger opens a full-screen navy menu in the style of markmanson.net: wipes down from the top, then big links and a side column (Talk to us, Become a coach, FAQ, Contact, newest book) fade up one after another. Escape or Close reverses the wipe; focus moves to Close and back to the burger.
- Folded header has no bar: the background and logo fade away and only the burger stays, as a solid navy circle with a soft shadow. The empty header area lets clicks through to the page.
- Header follows markmanson.net: never a bar. At the top, logo and links sit over the page (white over dark heroes). Once folded, the logo and the burger float as white shapes with mix-blend-mode: difference, so they show black on light sections and light on dark ones. Replaces the navy floating burger.
- Header shows only the logo and the burger from the start, on every page (no links in the header). All pages reach every link through the full-screen menu.
- Over a hero the logo keeps its real colours (white-and-blue version on dark heroes, full-colour on light ones, burger to match); once the hero has scrolled past, logo and burger switch to the blended version.
- Single book page: one full-screen section (book, details, Get your copy); the author section moved to /archive. The header floats over it like the other hero pages.
- Book page: no panel behind the book, bigger book, solid back cover in the cover's own colour (books.json `board`), light shadows; section sits a little above centre.
- Under "Get your copy" the store's logo (Amazon or Gufhtugu, from their own sites) and five rating stars. The stars store nothing and show no score; picking one links to that store's review page.
- Book rating: 4–5 stars links to the store review; 1–3 stars asks privately "What would have made it better?" and still shows a smaller store review link (no review gating). The note is not sent anywhere yet, like the other forms.
- Book rating update: 1–3 stars open a popup ("What would have made it better?", with an "Or review it on Amazon/Gufhtugu" link); 4 stars shows the review link; 5 stars opens the store review page in a new tab. Open book: back board under the right page only, the left rim is the inside of the front cover and turns with it.
- Book preview ends on page iv with "The rest is in the book. Get your copy ↗"; trying to turn further makes the page tug instead of closing. Turning back past the first page (or Escape) closes the book. The low-star popup has no store link (the link stays under the stars).
- Smooth scroll (Lenis) is back, off for reduced motion and inside dialogs and the menu. Books hero: hover lift moved onto the cover image so it eases under the parallax.
- Book opens in two steps (settles flat, then the cover turns); clicking anywhere off the open book closes it. Header colour check ignores pages Next keeps mounted but hidden (fixed the wrong logo on Home after Workshops).
- Home hero video is a 22s trailer cut (hero-trailer.mp4): seven stock shots with quick dissolves, fading through black at the loop, and one coach shot, Nayyer (his original studio clip, logo painted out), right after the first. Other coach clips looked unprofessional, so they are not used. Stock: Mixkit 46677, 46752, 42666, Pexels 31867956 (the research/Loved clip), Mixkit 16106, 46750, 4802 (Mixkit Free License and Pexels licence, no attribution needed).
- Home ends with the closing band "Let’s talk about your team." (Talk to us → /talk), restored from /archive, right before the footer.
- Sections reused from /archive are copied, not moved: the archive keeps every removed section even after it comes back on a page.
- Home, after the hero: navy band with the Faisal photo, "Strong teams start with leaders who keep growing." with subtext and a "For organisations" button. Header uses the white logo over any navy section (the blended one turned gold).
- For Organisations, after the hero: "From first call to measurable change" (4 steps), with "on site with your team" instead of named cities.
- Home order: trailer hero, navy band (Faisal presenting), "The coaches who lead our work" (Nayyer, Faisal, Umair portraits, copied from /archive), books, closing band.
- For Organisations ends with a closing band before the footer: "Start with one conversation." with a Talk to us button (/talk). Workshops timeline: no line under the last year.
- Pages without a hero: the first section runs up behind the floating header, so the header sits on that section's colour (sky on policy, contact, coach pages) instead of a white strip.
- Closing bands keep the circle background (an infinity swoosh traced from the logo was tried and reverted).
- Footer: just "© 2026 Mumkin" (no cities); the booking and refund policy link is gone from the footer, the page stays.
- Every page starts with the logo in its real colours over its first section (white version on dark heroes, colour version on light ones); the blended black logo only appears once that section scrolls away.
- Workshops ends with the "Prefer one-to-one support?" closing band (copied from /archive), button Find my coach → /match.
- Step lists (.how): no line under the last step, same as the Workshops timeline.
- From research/Loved (components/Loved.tsx, TurningPoints.tsx; Unsplash photos self-hosted in /images/org): For Organisations now opens hero → "Leaders call us at a turning point." (pick a moment, its photo shows) → "Three ways to work with us." (stacking panels, the middle one navy) → numbers (counted from the content: since 2017, workshops and Majlis, books, coaches) → 4 steps → areas → videos → closing band. Copy cleaned for the rules: no "free", no cities.
- Home has a moving logo lane under the hero (Elm and COMSATS, supplied by Mumkin, in public/images/logos; pauses on hover, still for reduced motion). The other sample logos stay in the git-ignored sample-logos folder.
- Every section of research/Loved is copied into /archive under "research/Loved" (hero, logo lane, turning points, three ways, belief, coaches, numbers, teach in the open, closing).
- "Three ways to work with us" (without its title) and the numbers moved from For Organisations to Home, after the navy band. Home order (updated): trailer hero, logo lane, navy band, three ways, books, numbers, closing band. "The coaches who lead our work" is off Home again (its archive copy stays). For Organisations keeps the turning points, 4 steps, areas, videos and closing band.
- Three ways panels: all stick at the same line (each covers the last fully) and have no top line.
- Three ways panels are full screen, edge to edge; the photo fills the right half to the top, bottom and right edges, and each panel slides over the last.
- Numbers count up the first time they scroll into view (the year from 2000, the rest from 0; still for reduced motion), no top line.
- Turning points (For Organisations): full-screen split like the three panels. The section title is the largest type, the moments are smaller (quiet until opened), and the photo fills the right half to the top, bottom and right edges.
- Home: logo lane now sits inside the hero, in white (COMSATS uses comsats-white.png, the seal with its lettering cut out). Navy band moved after the three ways. "We write down what we learn" (books shelf) moved from Home to Workshops, before its closing band. Home order: trailer hero (logos), three ways, navy band, numbers, closing band.
- Header tone now reads what is painted under it (elementsFromPoint), so a navy panel covered by the next sticky panel no longer turns the logo and menu white.
- Home uses its own footer, from research/Loved: big page links (site.nav), email and WhatsApp list, one bottom line with logo, social, privacy, terms and ©. Every other page keeps the column footer.
- Home footer links: one line each, no underline; hover slides the word right and shows an arrow.
- Home footer contact list: only the line between Email and WhatsApp, no top or bottom line.
- Inputs (mk-input, mk-select, mk-textarea, everywhere): 56px tall, 8px corners (radius-md), calm hover shadow, navy border plus soft halo on focus (keyboard focus ring kept), custom chevron on selects, textareas grow with the text (no drag grip), no autofill yellow.
- Home footer contacts: on hover only the email or number is underlined, not the Email or WhatsApp label.
- Home footer, take 2: the four page links are a calm list (about 24px); the brand line "What’s next is possible." runs large across the width above the bottom row. Take 1 (huge links) is in git history only.
- Home footer brand line moved to the very bottom, cut through the middle by the page edge (top half of the letters shows).
- Home footer brand line is in capitals and sized to fill the content width (8.6cqi); about two thirds of the letters show above the page edge.
- Home footer layout: logo above the page links; bottom row has the social links (icon plus name) on the left and privacy, terms and © on the right.
- Home footer: Email and WhatsApp sit at the bottom of their column, level with the last page link.
- Home: testimonials slider before the numbers (components/Testimonials.tsx). One quote at a time, moves every 8s with a progress line, stops on hover or focus, arrows and 01 / 05 count, still for reduced motion. Quotes are the ones published on mumkin.co, word for word (content/data/quotes.json). Left out: the one signed "Sumaiya Afzal", the same name as a Mumkin coach. Consent from each person still needed (see plan).
- Testimonials made simple: just the quote, who said it, and two small arrows (no quote mark, count or progress line). Still moves every 8s.
- Testimonials: all quotes share one grid cell, so the arrows never move between slides; a small light-blue quote mark sits above each quote.
- Testimonials rebuilt as a card row (from a reference the owner sent): large card in the middle, faded small cards either side, small arrows at the page edges, role and "2/5" over the big card, quote and name under it. Cards show initials, not photos: we have no photos of these people, and stock faces would pass as them. Swap in their own photos once they agree.
- Testimonial arrows: 52px round outlined buttons in the site style (like the menu button), on the page margins.
- Testimonials scroll away like the hero: arrows, cards and quote sink and fade as the section leaves the top (scroll-driven CSS, still for reduced motion).
- The navy band ("Strong teams start…") scrolls away the same way.
- The numbers scroll away the same way.
- Testimonial cards show Mumkin’s own photos, labelled "Pictured: …" above the card: the coach the quote names (Nayyer for the CFO, Umair for Abubaker) or a Mumkin workshop or session for the rest. Never a stock face, never presented as the person quoted. Swap in each person’s own photo once they consent. (The flipchart photo was skipped: it has handwriting on it.)
- Testimonials rebuilt again from a second reference: title "In their words." left, round arrows right, a row of tall photo cards running off the right edge (scrolls by arrow, touch or trackpad, snaps to cards), quote, name, role and "Pictured: …" under each. No play buttons (no testimonial videos exist). Older slider CSS removed. The workshop photo is cropped to keep its projected slide out.
- Testimonial cards look like video stills (9:16 frames, soft dark fade, slow zoom on hover; no play button since there is no video). Under each: the quote, clamped to exactly three lines, and the person’s name only (kept so the quote is not read as the words of the coach in the photo).
- Testimonial cards: no names; each shows one whole sentence lifted word for word from a published quote (quotes.json "short"), always three lines, no "…"; the anonymous quote has no short sentence and stays on Stories. Quote text 19px regular in body ink, like the reference.
- Declined for the testimonials: the six video thumbnails supplied (they are another company’s customers, from the reference site, with its captions burned in), a play icon with no video behind it, and invented testimonials. mumkin.co publishes only six testimonials (home and workshops pages, the same six).
- Testimonial cards: no photos (no coaches either); each card is brand navy at 50% with a round white play mark in the middle. The play mark is decoration only until Mumkin records real client videos; then each card should play its video. Photo fields removed from quotes.json.
- Testimonials (live): back to the centred carousel (big card in the middle, faded small cards either side, the quote under it, moves every 8s), under the row version’s header ("In their words." left, round arrows right). Cards are navy at 50% with the play mark, no photos, no names; the cards repeat so both sides stay full. The row version is saved in /archive ("In their words." as a scrolling row of cards).
- Testimonials carousel: the card that wraps round from one end to the other now jumps there while off screen instead of flying across in front; cards nearer the middle sit on top.
- Testimonials carousel runs edge to edge at any width: the cards repeat four times and only the two at the very ends (always off screen) are hidden.
- The earlier testimonials carousel (two cards each side, not edge to edge) is saved in /archive; Home keeps the edge-to-edge one.
- Testimonials title on Home: "Told by the people we coach." (the archived row version keeps "In their words.").
- Home numbers now use only figures proven by the site data: since 2017 (counts up from 2000), 96 workshops and Majlis sessions since 2019, 84 sessions recorded and online, 3 languages. All four start counting together when the section comes into view (1.8s). mumkin.co’s 7,500+ hours / 750+ people / 150+ business workshops wait for Mumkin to confirm a source. The archive keeps the first version (LovedNumbers).
- Numbers: 96+ workshops and Majlis sessions, 84+ sessions recorded and online (the list on file is a floor, not a total).
- Numbers: "3 languages" replaced by "5 books written by our coaches".
- Numbers: books shows 6 = the 5 published plus a sixth shown as "Coming soon" at the end of the Books page list (plain navy cover, "A new book from our coaches is on the way."). Replace the placeholder with a real books.json entry once it has a title and cover, and drop the + 1.
- Books page ends with a closing band to Workshops: "Learn it in the room, too." / "Our coaches teach the ideas in these books in workshops for leaders and teams." / See workshops.
- Books page counts the coming-soon book too: "6 books by Mumkin coaches" and "All books (6)".
