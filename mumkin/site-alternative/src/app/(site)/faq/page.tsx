import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import { ClosingBand, PageHero } from '@/components/blocks';

export const metadata: Metadata = {
  title: 'Coaching FAQ | How Mumkin Coaching Works',
  description: 'What coaching is, how sessions work, what it costs and how to pay by bank transfer. Answers to the questions people ask before booking.',
};

const faq: [string, [string, string][]][] = [
  ['About coaching', [
    ['What is coaching?', 'Coaching is a focused conversation that helps you get clear on what you want, decide how to get there and follow through. Your coach asks questions, offers tools and keeps you accountable. You stay in charge of the answers.'],
    ['How is coaching different from therapy or counselling?', 'Coaching looks forward, at goals and actions. Therapy helps with mental health conditions and healing from the past. If you’re struggling to cope, please speak to a doctor or mental health professional first.'],
    ['Is coaching right for me?', 'If there’s something you want to change and you’re ready to work on it, coaching can help. The free first conversation is a no-pressure way to find out.'],
  ]],
  ['How it works', [
    ['How long does coaching take?', 'Most clients work with a coach for about 16 weeks (4 months), with the option of 3 more months to set new goals.'],
    ['How long and how often are sessions?', 'Sessions are 60 minutes. You can meet every two weeks, weekly or twice a week.'],
    ['Online or in person?', 'Most sessions are online by video or phone. Some coaches also meet in person in Islamabad or Riyadh. Each profile shows what the coach offers.'],
    ['Which languages do coaches speak?', 'Each coach’s profile lists their languages.'],
    ['Can I choose a woman or a man as my coach?', 'Yes. Use the filter in the coach directory or the question in Find my match.'],
    ['Is what I share confidential?', 'Yes. What you discuss stays between you and your coach.'],
  ]],
  ['Booking and payment', [
    ['Is the first call really free?', 'Yes. One free first conversation per person, with no obligation to continue.'],
    ['How much does coaching cost?', 'Each coach sets their own price, shown on their profile in PKR and SAR.'],
    ['How do I pay?', 'By bank transfer. After you pick a time, you’ll see Mumkin’s bank details and a booking reference. Transfer the amount, then enter your transaction ID, the amount and the name on the sending account.'],
    ['How long is my time held?', 'For 30 minutes while you fill in your details. Once you’ve sent the form, you have 12 hours to add your transaction ID, and the time stays held while we check the payment.'],
    ['When is my booking confirmed?', 'As soon as we’ve matched your payment. You’ll get an email with your meeting link and a calendar invite.'],
    ['Can my company pay?', 'Yes. Ask us for a consultation and we’ll arrange coaching and invoicing for your team.'],
  ]],
  ['Workshops and books', [
    ['Are workshops live or recorded?', 'Current workshops are live online sessions on Saturdays, with a certificate when you complete them. Recorded workshops are planned.'],
    ['How do I buy a book?', 'Each book page has a button to the publisher’s shop, which sets the price and delivery.'],
  ]],
];

export default function FAQ() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions people ask before booking" text="What coaching is, how sessions work, what it costs and how to pay." />
      <section className="section" style={{ paddingBlockStart: 'var(--space-4)' }}>
        <div className="wrap faq" style={{ maxInlineSize: 880 }}>
          {faq.map(([group, items]) => (
            <div key={group}>
              <h2 className="mk-h h2">{group}</h2>
              {items.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}<Icon name="plus" /></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </section>
      <ClosingBand />
    </>
  );
}
