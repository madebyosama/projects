# FilterBar

Search, sort and filters for the coach directory (also reused for courses and books).

- **Order**: search, then area chips (with counts), then "More filters" for language, country / time zone, session format, price range, availability.
- Chips are toggle buttons (`aria-pressed`), 40px tall, `radius-pill`. Selected = `brand` fill.
- A live result line (`aria-live="polite"`) says how many match and lists active filters with "Clear all".
- Sort options: Soonest available, Most booked, Price. "Most booked" uses the same booking counts shown on cards.
- **Desktop** (`bp-md`+): drawer is a left sidebar on `surface-mist`. **Mobile**: search + horizontally scrolling chips; "Filters" opens a bottom sheet with an "Show 6 coaches" button pinned at its foot.
- Filters update the URL (`/coaches?area=leadership&lang=en`) so results can be shared and indexed.
