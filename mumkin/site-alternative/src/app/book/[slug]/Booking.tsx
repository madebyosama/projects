'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { Coach } from '@/content/coaches';
import Icon from '@/components/Icon';
import SlotPicker from '@/components/SlotPicker';
import { countries, fmt, isSlot, type Status } from '@/lib/booking';
import { createBooking } from '../actions';
import { Portrait } from '@/components/blocks';

function Field({ id, label, optional, help, error, children }: { id: string; label: string; optional?: boolean; help?: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}{optional && <span className="opt"> (optional)</span>}</label>
      {children}
      {help && !error && <span className="help" id={`${id}-help`}>{help}</span>}
      {error && <span className="err" id={`${id}-err`}><Icon name="info" size={16} /> {error}</span>}
    </div>
  );
}

export default function Booking({ coach }: { coach: Coach }) {
  const sp = useSearchParams();
  const type = sp.get('type') === 'paid' ? 'paid' : 'free';
  const atParam = sp.get('at') ?? '';
  const at = isSlot(atParam) ? atParam : null;
  const tzCode = sp.get('tz') === 'AST' ? 'AST' : 'PKT';
  const slot = at ? fmt(at, tzCode) : null;
  const tz = tzCode === 'AST' ? 'Saudi time' : 'Pakistan time';
  const first = coach.name.split(' ')[coach.name.startsWith('Syeda') ? 1 : 0];
  const [step, setStep] = useState(at ? 2 : 1);
  const [stepAt, setStepAt] = useState(at);
  if (at !== stepAt) { setStepAt(at); if (at) setStep(2); } // picking a time on step 1 only changes the address
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [name, setName] = useState('');
  const [later, setLater] = useState(false);
  const details = useRef<FormData>(null);
  const [busy, setBusy] = useState(false);
  const [sendError, setSendError] = useState('');
  const [result, setResult] = useState<{ ref: string; status: Status }>();
  const steps = type === 'free' ? ['Choose a time', 'Your details', 'Done'] : ['Choose a time', 'Your details', 'Pay', 'Done'];
  const doneStep = steps.length;
  const when = slot ? `${slot.day}, ${slot.time} (${tz})` : '';

  // Sends the details (and payment, for paid sessions) to the server, which saves the booking.
  const send = async (payment?: FormData) => {
    const fd = new FormData();
    details.current?.forEach((v, k) => fd.append(k, v));
    payment?.forEach((v, k) => fd.append(k, v));
    if (!payment && type === 'paid') fd.set('later', '1');
    fd.set('coach', coach.slug); fd.set('type', type); fd.set('at', at ?? ''); fd.set('tz', tzCode);
    setBusy(true); setSendError('');
    try {
      const r = await createBooking(fd);
      if ('error' in r) { setSendError(r.error); if (r.taken) setStep(1); return; }
      setResult(r); setLater(r.status === 'awaiting-payment'); setStep(doneStep);
    } catch {
      setSendError('Something went wrong sending your booking. Please try again.');
    } finally { setBusy(false); }
  };
  const ref = result?.ref ?? 'your booking reference';

  useEffect(() => { window.scrollTo({ top: 0 }); document.getElementById('step-title')?.focus(); }, [step]);

  const check = (form: HTMLFormElement, rules: Record<string, (v: string) => string>) => {
    const fd = new FormData(form);
    const e: Record<string, string> = {};
    Object.entries(rules).forEach(([k, fn]) => { const m = fn(String(fd.get(k) ?? '').trim()); if (m) e[k] = m; });
    setErrors(e);
    if (Object.keys(e).length) (form.querySelector(`[name="${Object.keys(e)[0]}"]`) as HTMLElement)?.focus();
    return !Object.keys(e).length;
  };
  const inv = (k: string) => (errors[k] ? { 'aria-invalid': true as const, 'aria-describedby': `${k}-err` } : {});

  return (
    <div className="wrap section" style={{ paddingBlockStart: 'var(--space-10)', maxInlineSize: 880 }}>
      <ol className="mk-steps book-steps" aria-label="Booking steps">
        {steps.map((s, i) => <li key={s} className={i + 1 < step ? 'done' : i + 1 === step ? 'now' : ''} aria-current={i + 1 === step ? 'step' : undefined}>{s}</li>)}
      </ol>

      <div className="book-summary">
        <span className="avatar"><Portrait coach={coach} /></span>
        <div><b>{coach.name}</b><span className="mk-muted">{type === 'free' ? 'Free first call, about 20 minutes' : 'Coaching session, 60 minutes · PKR 00,000'}</span>{when && <span>{when}</span>}</div>
      </div>

      {sendError && <div className="mk-alert danger alert-wrap" role="alert"><Icon name="info" /><div>{sendError}</div></div>}

      {step === 1 && (
        <section>
          <h1 id="step-title" tabIndex={-1} className="mk-h h1">Book a session with {first}</h1>
          <p className="lead-sm">Not sure yet? Start with the free call. There’s no obligation to continue.</p>
          <div style={{ maxInlineSize: 420, marginBlockStart: 24 }}><SlotPicker slug={coach.slug} /></div>
        </section>
      )}

      {step === 2 && (
        <section>
          <h1 id="step-title" tabIndex={-1} className="mk-h h1">Your details</h1>
          <p className="lead-sm">No account or password needed.</p>
          <form className="form-card mt-8" noValidate onSubmit={(e) => {
            e.preventDefault();
            const ok = check(e.currentTarget, {
              name: (v) => (v ? '' : 'Please add your full name.'),
              email: (v) => (!v ? 'Please add your email.' : /^\S+@\S+\.\S+$/.test(v) ? '' : 'That email doesn’t look right. Please check it.'),
              phone: (v) => (!v ? 'Please add your WhatsApp number.' : /^\+\d[\d\s-]{7,}$/.test(v) ? '' : 'Please include your country code, for example +92 or +966.'),
              country: (v) => (v ? '' : 'Please choose your country.'),
            });
            if (!ok) return;
            details.current = new FormData(e.currentTarget);
            setName(String(details.current.get('name')).split(' ')[0]);
            if (type === 'free') send(); else setStep(3);
          }}>
            {Object.keys(errors).length > 1 && <div className="mk-alert danger alert-wrap" role="alert"><Icon name="info" /><div><b>Please check {Object.keys(errors).length} fields</b>{Object.values(errors).join(' ')}</div></div>}
            <div className="form-grid">
              <Field id="name" label="Full name" error={errors.name}><input id="name" name="name" className="mk-input" autoComplete="name" {...inv('name')} /></Field>
              <Field id="email" label="Email" error={errors.email}><input id="email" name="email" type="email" className="mk-input" autoComplete="email" {...inv('email')} /></Field>
              <Field id="phone" label="WhatsApp number" help="Only for reminders about this session." error={errors.phone}><input id="phone" name="phone" type="tel" className="mk-input" placeholder="+92 300 0000000" autoComplete="tel" {...inv('phone')} /></Field>
              <Field id="country" label="Country" error={errors.country}>
                <select id="country" name="country" className="mk-select" defaultValue="" {...inv('country')}><option value="" disabled>Choose</option>{countries.map((c) => <option key={c}>{c}</option>)}</select>
              </Field>
              <div className="full"><Field id="goal" label="What would you like help with?" optional help="A sentence is enough. It helps your coach prepare."><textarea id="goal" name="goal" className="mk-textarea" /></Field></div>
            </div>
            <div className="btn-row" style={{ marginBlockStart: 24 }}>
              <button className={`mk-btn${busy ? ' is-loading' : ''}`} type="submit" disabled={busy}>{type === 'free' ? 'Confirm my free call' : 'Continue to payment'} <Icon name="arrow" className="mk-flip" /></button>
              <button type="button" className="linkbtn" onClick={() => setStep(1)}>Change the time</button>
            </div>
            <p className="consent">{type === 'free' ? 'Free, no payment, no commitment. ' : ''}We’ll use your details only to arrange your session. See our <Link href="/privacy">privacy policy</Link>.</p>
          </form>
        </section>
      )}

      {step === 3 && type === 'paid' && (
        <section>
          <h1 id="step-title" tabIndex={-1} className="mk-h h1">Pay PKR 00,000 to confirm your session</h1>
          <p className="lead-sm">Transfer the amount from your bank app, then tell us the transaction ID. Raast and Sarie transfers arrive straight away.</p>
          <div className="split mt-8" style={{ gap: 'var(--space-8)' }}>
            <div className="mk-bank">
              <div className="row"><span>Transfer note</span><b>{name ? `${name}, ${coach.name.split(' ')[0]}, ${slot?.day}` : 'Your name and session date'}</b></div>
              <p className="mk-cap" style={{ margin: 0 }}>Put this in the transfer note so we can match your payment. You’ll get a booking reference next.</p>
              <div className="row"><span>Bank</span><b>Sample Bank Ltd</b></div>
              <div className="row"><span>Account title</span><b>Mumkin (sample)</b></div>
              <div className="row"><span>IBAN</span><b>PK00 SAMP 0000 0000 0000 0000</b></div>
              <p className="mk-cap" style={{ margin: 0 }}>Preview: these are dummy details. Do not send money.</p>
            </div>
            <form noValidate onSubmit={(e) => {
              e.preventDefault();
              if (check(e.currentTarget, {
                txn: (v) => (v ? '' : 'Please enter the transaction or reference ID from your bank receipt.'),
                amount: (v) => (v ? '' : 'Please add the amount you sent.'),
                sender: (v) => (v ? '' : 'Please add the name on the sending account.'),
              })) send(new FormData(e.currentTarget));
            }} style={{ display: 'grid', gap: 16 }}>
              <Field id="txn" label="Transaction or reference ID" help="It’s on your bank’s confirmation screen or SMS." error={errors.txn}><input id="txn" name="txn" className="mk-input" {...inv('txn')} /></Field>
              <Field id="amount" label="Amount sent" error={errors.amount}><input id="amount" name="amount" className="mk-input" inputMode="decimal" {...inv('amount')} /></Field>
              <Field id="sender" label="Name on the sending account" error={errors.sender}><input id="sender" name="sender" className="mk-input" {...inv('sender')} /></Field>
              <Field id="receipt" label="Receipt screenshot" optional help="Image or PDF, up to 5 MB."><input id="receipt" name="receipt" type="file" accept="image/*,application/pdf" /></Field>
              <div className="mk-alert info"><Icon name="info" /><div>One free reschedule up to 24 hours before. Cancel 24 hours or more before for a refund or credit. Later cancellations and missed sessions aren’t refunded. <Link href="/refunds">Read the full policy</Link></div></div>
              <button className={`mk-btn block${busy ? ' is-loading' : ''}`} type="submit" disabled={busy}>Send payment details</button>
              <p className="mk-cap" style={{ margin: 0, textAlign: 'center' }}>We’ll confirm by email once we’ve matched your transfer.</p>
              <button type="button" className="mk-btn secondary block" disabled={busy} onClick={() => send()}>I’ll pay later</button>
              <p className="mk-cap" style={{ margin: 0, textAlign: 'center' }}>We’ll hold your time and contact you on WhatsApp about the payment.</p>
            </form>
          </div>
        </section>
      )}

      {step === doneStep && (
        <section>
          <div className="done-mark" aria-hidden="true"><Icon name="check" size={32} /></div>
          {type === 'free' ? (
            <>
              <h1 id="step-title" tabIndex={-1} className="mk-h h1">You’re booked with {coach.name} on {slot?.day} at {slot?.time} ({tz}).</h1>
              <p className="lead">Your reference is <b>{ref}</b>. We’ll send your meeting link before the call. Come with one thing you’d like to change. That’s all you need.</p>
            </>
          ) : (
            <>
              <h1 id="step-title" tabIndex={-1} className="mk-h h1">Thanks{name ? `, ${name}` : ''}. Your time is held while we {later ? 'wait for' : 'check'} your payment.</h1>
              <div className="mk-bank mt-8" style={{ maxInlineSize: 520 }}>
                <div className="row"><span>Coach</span><b>{coach.name}</b></div>
                <div className="row"><span>When</span><b>{when}</b></div>
                <div className="row"><span>Reference</span><b>{ref}</b></div>
                <div className="row"><span>Amount</span><b>PKR 00,000</b></div>
                <div className="row"><span>Status</span><b className={later ? 'warn' : ''}>{later ? 'Waiting for your payment' : 'We’re checking your payment'}</b></div>
              </div>
              {later && <div className="mk-alert warning mt-8"><Icon name="clock" /><div><b>Please send PKR 00,000 within 12 hours</b>Use reference {ref} in the transfer note, then send us the transaction ID on WhatsApp.</div></div>}
              <h2 className="mk-h h3 mt-8">What happens next</h2>
              <ol className="mk-steps" style={{ marginBlockStart: 16 }}>
                <li>We check payments a few times each day.</li>
                <li>You get a confirmation email with your meeting link and a calendar file.</li>
                <li>We remind you 24 hours and 1 hour before.</li>
              </ol>
            </>
          )}
          <div className="btn-row">
            <button className="mk-btn secondary" disabled title="Comes with the live booking system"><Icon name="calendar" /> Add to my calendar</button>
            <Link className="mk-btn" href="/">Back to home</Link>
          </div>
        </section>
      )}
    </div>
  );
}
