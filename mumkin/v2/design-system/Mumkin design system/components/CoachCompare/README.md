# CoachCompare

Side-by-side view of up to 3 coaches, opened from the compare tray.

- **Tray**: appears at the foot of the directory once one coach is ticked; shows faces, count and "Compare". `brand` fill, `shadow-3`, sticky.
- **Table**: rows in this order: Helps with, Credential, Location, Languages, Price from, Sessions booked, Next free slot. Row headers are real `<th scope="row">`.
- Each column header keeps the coach's own primary action ("Book free call", or "Join waitlist" when fully booked).
- **Mobile**: the first column stays sticky and coaches scroll sideways two at a time; the tray becomes a bottom bar.
- Max 3: a fourth tick shows a short alert asking to remove one.
