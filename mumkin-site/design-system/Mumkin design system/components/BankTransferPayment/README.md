# BankTransferPayment

The pay-by-bank-transfer step, shared by paid sessions, packages, book orders and paid course enrolments. Stripe doesn't support Pakistan or Saudi Arabia, so this is the payment path.

- **Heading states the amount** ("Transfer PKR 15,000 to confirm").
- **Hold countdown** in `warning`: date, time and time left. The slot or stock is held until then.
- **Account switch** PKR / SAR, chosen from the visitor's country.
- **Bank details** on `surface-mist`, tabular numbers, each line with a "Copy" button. A unique **reference** (MK-YYMM-####) ties the transfer to the booking.
- **Transaction ID** field (required) with help text on where to find it; screenshot upload optional.
- **What happens next** stepper: Time chosen → Details → Transfer → Mumkin checks → Confirmed. Current step `brand`, done steps `success` ticks.
- The refund and reschedule rule is shown before the visitor pays.
- Bank details in the preview are dummy placeholders. Real ones come from Mumkin and live in settings, never in templates.
- **Mobile**: stepper collapses to "Step 3 of 3" at the top; copy buttons stay 32px+ with spacing.
