# Button

Buttons start an action: book, enrol, order, send. Use one **primary** (`brand` fill) per screen for the page's main action, and secondary or text buttons for everything else.

- **Primary**: `brand` fill, `on-brand` text, `radius-sm`, 48px tall (`tap-min` is 44px). Hover `brand-hover`.
- **Secondary**: `surface` fill with a `control-border` outline. For "View profile", "See syllabus".
- **Text**: underlined `accent-text`, for low-stakes links like "Compare coaches".
- **States**: hover, pressed (1px drop), focus (3px `focus` ring, 2px offset), loading (spinner, `aria-busy`), disabled (only when the reason is shown next to it, e.g. "Choose a time first").
- **In the navy band** the primary flips to white with navy text automatically through the `navy` theme.
- **Mobile**: full width (`.block`) in forms and sticky bars; label stays one line.

Copy: verb first, sentence case, say what happens. "Book a free call", "Enrol for PKR 0,000", "Place order", "Send request". Never "Submit" or "Click here". Arrows only on forward-moving buttons; they flip in RTL (`.mk-flip`).
