# CoachCard

The directory card. Its job is comparison at a glance: who they help, proof, where, language, price, how popular, and when you can talk to them. Research found no large coaching site shows all of these together; Mumkin can.

**Consumer provides**: approved portrait (4:5) or nothing, coaching area, one-line "For…" statement written in the client's words, city/format, languages, "from" price, live booking count, next free slot from the booking system, credential status.

- Badge: "Verified" (`shield` icon) only after Mumkin has checked the credential with its issuer; otherwise "Credential pending". Never show an unverified "PCC".
- **Booking count**: "48 sessions booked" from the bookings table (confirmed sessions only, all time). Hide under 5 so new coaches aren't penalised; show "New to Mumkin" instead.
- **Next slot** in `success` with a calendar icon; "Fully booked this week" in `ink-muted` when none.
- One primary action: "Book free call". The name links to the profile. A "Compare" checkbox adds the coach to the compare tray.
- No photo: initials monogram on `surface-sky` with the logo-ring (never a stock face).
- **Grid**: 1 column under `bp-sm` uses the compact list row (88px photo); 2 columns at `bp-md`, 3 at `bp-lg`.
- Only real, approved coaches. Never publish the four invented pitch profiles.
