# FormField

Labelled inputs for every form: booking details, consultation inquiry, coach application, book order, learner sign-up.

- Label above the field, always visible (never placeholder-only). Optional fields say "(optional)"; required is the default, so no asterisks.
- Inputs: 48px tall, 16px text (stops iOS zoom), `control-border` outline (3.9:1), `radius-sm`.
- **Error**: 2px `danger` border, `aria-invalid`, message under the field with an icon, linked by `aria-describedby`. Say how to fix it, not just "Invalid".
- **Help text**: `ink-subtle`, 13px, explains why we ask ("We'll only use it to confirm your booking").
- **Option cards** (`.mk-option`) replace small radios for choices that need a line of explanation.
- Use `autocomplete` and `inputmode` (name, email, tel) so phones fill details.
- **Mobile**: one column, fields full width, primary button full width at the end.
- Consent checkboxes are never pre-ticked.
