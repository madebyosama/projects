# BookingCalendar

Mumkin's own booking module (no Cal.com or Calendly). It sits in the right column of a coach profile on desktop and opens as a full-screen sheet from the sticky "Book" bar on phones.

**Data it needs** (from the bookings table, see AdminBookings): the coach's weekly hours, days off, every booking with its status, and holds. The front end only ever receives free/taken per slot, never who booked.

- **Session type** segmented control: Free intro call / Coaching session (and packages, if Mumkin sells them), each with length and price.
- **Month grid**: free days have a border and an `accent` dot. Fully booked, past, and days off are **disabled**: hatched, struck through, `ink-subtle`, `disabled` + an `aria-label` that says why ("unavailable"). Never hide them; the visitor should see that the calendar is busy.
- **Time slots**: three per row, 44px. Booked slots disabled and dashed; slots **on hold** for someone else's pending payment show in `warning` dashed and are disabled. A slot is held for 24 hours (proposed) then released.
- **Time zone** line under the date, defaulting to the visitor's (PKT or AST), with "change". Store everything in UTC.
- **Booking count**: "48 sessions booked on Mumkin", confirmed sessions only.
- Primary button repeats the choice ("Continue: Tue 15 Dec, 4:00 pm"). Disabled until a time is chosen.
- Keyboard: arrow keys move across days; Enter selects. Legend explains the four slot states.
- Double-booking guard: the server re-checks the slot when the form is sent and shows an alert if it was just taken.
