# BookingStatus

How a booking's state is shown to the client: on the thank-you page, in their account, and in emails.

States (same names in the admin table):
- **Requested / Pending payment** (`warning`, clock icon): slot held, waiting for the transaction ID.
- **Payment submitted** (`warning`): ID received, Mumkin is checking.
- **Confirmed** (`success`, tick): meeting link sent. Free intro calls go straight here.
- **Completed**, **Cancelled**, **No-show** (`ink-muted` badge).
- **Released** (`danger`, cross): hold expired without payment; offers "Pick a new time".

Each state always pairs colour with an icon and a word. The thank-you card shows the reference number, the summary and "Add to calendar" (.ics). Copy says what happens next and when.
