import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { fmt, statusLabel } from '@/lib/booking';
import { getBooking } from '@/lib/bookings-db';
import { getCoach } from '@/content/coaches';
import { setBooking } from '../../actions';
import { signedIn } from '../../store';

export const instant = false; // per-request login check
export const metadata: Metadata = { title: 'Booking · Mumkin app' };

export default async function BookingDetail({ params, searchParams }: { params: Promise<{ ref: string }>; searchParams: Promise<{ saved?: string }> }) {
  if (!(await signedIn())) redirect('/login');
  const [{ ref }, q] = await Promise.all([params, searchParams]);
  const b = await getBooking(ref);
  if (!b) notFound();
  const pkt = fmt(b.at, 'PKT'), ast = fmt(b.at, 'AST');
  const wa = b.phone.replace(/[^\d]/g, '');
  const row = (label: string, value: React.ReactNode) => <div className="row"><span>{label}</span><b>{value}</b></div>;

  return (
    <section className="section tight">
      <div className="wrap" style={{ maxInlineSize: 860 }}>
        <Link href="/app/bookings" className="mk-btn text sm">← Bookings</Link>
        <h1 className="mk-h h2" style={{ marginBlock: '12px 8px' }}>{b.name}</h1>
        <p className="lead-sm" style={{ marginBlockEnd: 24 }}>{b.ref} · {statusLabel[b.status]} · booked {new Date(b.createdAt).toLocaleString('en-GB', { timeZone: 'Asia/Karachi' })} PKT</p>
        {q.saved && <p className="mk-badge success" role="status" style={{ marginBlockEnd: 16 }}>Saved</p>}

        <div className="split" style={{ gap: 'var(--space-8)', alignItems: 'start' }}>
          <div className="mk-bank">
            {row('Coach', getCoach(b.coach)?.name ?? b.coach)}
            {row('Session', b.type === 'free' ? 'Free first call' : 'Coaching session, 60 min')}
            {row('Pakistan time', `${pkt.day}, ${pkt.time}`)}
            {row('Saudi time', `${ast.day}, ${ast.time}`)}
            {row('Email', <a href={`mailto:${b.email}`}>{b.email}</a>)}
            {row('WhatsApp', <a href={`https://wa.me/${wa}`}>{b.phone}</a>)}
            {row('Country', b.country)}
            {b.goal && <p style={{ margin: 0 }}><span className="mk-cap">Wants help with</span><br />{b.goal}</p>}
          </div>

          <div className="mk-bank">
            <h2 className="mk-h h3" style={{ margin: 0 }}>Payment</h2>
            {b.type === 'free' ? <p className="mk-muted" style={{ margin: 0 }}>Free call, no payment.</p> : b.payment ? (
              <>
                {row('Transaction ID', b.payment.txn)}
                {row('Amount sent', b.payment.amount)}
                {row('Sender', b.payment.sender)}
                {b.payment.receipt ? (
                  b.payment.receipt.endsWith('.pdf')
                    ? <a className="mk-btn secondary sm" href={`/app/receipts/${b.payment.receipt}`} target="_blank" rel="noreferrer">Open receipt (PDF)</a>
                    : <a href={`/app/receipts/${b.payment.receipt}`} target="_blank" rel="noreferrer"><img src={`/app/receipts/${b.payment.receipt}`} alt={`Bank receipt for ${b.ref}`} style={{ maxInlineSize: '100%', borderRadius: 8, border: '1px solid var(--line)' }} /></a>
                ) : <p className="mk-cap" style={{ margin: 0 }}>No receipt uploaded.</p>}
                <p className="mk-cap" style={{ margin: 0 }}>Match the transaction ID and amount with the bank statement before confirming.</p>
              </>
            ) : <p className="mk-muted" style={{ margin: 0 }}>The client chose to pay later. Nothing received yet.</p>}
          </div>
        </div>

        <form action={setBooking.bind(null, b.ref)} className="mk-formcard" style={{ marginBlockStart: 'var(--space-8)' }}>
          <fieldset className="mk-field" style={{ border: 0, padding: 0 }}>
            <legend className="mk-legend">Status</legend>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 20px' }}>
              {Object.entries(statusLabel).map(([s, l]) => (
                <label key={s} className="mk-check"><input type="radio" name="status" value={s} defaultChecked={b.status === s} /> {l}</label>
              ))}
            </div>
            <p className="mk-help">Cancelling frees the time for other clients.</p>
          </fieldset>
          <div className="mk-field">
            <label htmlFor="note">Internal note <span className="opt">(optional, clients don’t see it)</span></label>
            <textarea id="note" name="note" className="mk-textarea" defaultValue={b.note ?? ''} />
          </div>
          <button className="mk-btn">Save</button>
        </form>
      </div>
    </section>
  );
}
