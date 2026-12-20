import type { Metadata } from 'next';
import { cms } from '@/lib/cms';
import Match from './Match';

export const metadata: Metadata = {
  title: 'Find My Coach in 90 Seconds',
  description: 'Answer 6 quick questions and see the 3 Mumkin coaches who best fit your goals, your language and how you’d like to meet. No sign-up.',
};

export default async function MatchPage() {
  const { coaches } = await cms();
  return (
    <section className="section match-page">
      <div className="wrap"><Match coaches={coaches} /></div>
    </section>
  );
}
