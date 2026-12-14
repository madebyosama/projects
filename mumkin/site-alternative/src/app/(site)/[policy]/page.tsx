import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/blocks';
import Icon from '@/components/Icon';

const policies: Record<string, { title: string; intro: string; points: string[] }> = {
  privacy: {
    title: 'Privacy policy',
    intro: 'How Mumkin collects, uses and protects your details.',
    points: ['We use your details only to arrange sessions, reply to you and send reminders you asked for.', 'Find my match answers are used only to suggest coaches.', 'We never sell your details.', 'You can ask us to see or delete your details at any time.'],
  },
  terms: {
    title: 'Terms',
    intro: 'The terms for using this website and booking with Mumkin.',
    points: ['Coaching is not therapy or medical care.', 'Each coach sets their own price, shown before you book.', 'Books are sold by their publisher, under the publisher’s terms.'],
  },
  refunds: {
    title: 'Booking and refund policy',
    intro: 'What happens if you need to change or cancel a session.',
    points: ['One free reschedule up to 24 hours before your session.', 'Cancel 24 hours or more before for a refund or credit.', 'Later cancellations and missed sessions aren’t refunded.', 'If we can’t match your payment by the deadline, the time is released and you can book again.'],
  },
};

export const instant = false;
export const generateStaticParams = () => Object.keys(policies).map((policy) => ({ policy }));
export async function generateMetadata({ params }: { params: Promise<{ policy: string }> }): Promise<Metadata> {
  const p = policies[(await params).policy];
  return p ? { title: p.title } : {};
}

export default async function Policy({ params }: { params: Promise<{ policy: string }> }) {
  const p = policies[(await params).policy];
  if (!p) notFound();
  return (
    <>
      <PageHero eyebrow="Draft" title={p.title} text={p.intro} />
      <section className="section">
        <div className="wrap prose">
          <div className="mk-alert warning alert-wrap"><Icon name="info" /><div><b>Draft for Mumkin to review</b>The final wording will be agreed with Mumkin before launch.</div></div>
          <ul className="tick-list" style={{ fontSize: 17 }}>{p.points.map((x) => <li key={x}><Icon name="check" />{x}</li>)}</ul>
        </div>
      </section>
    </>
  );
}
