import type { Metadata } from 'next';
import { Suspense } from 'react';
import { coaches } from '@/content/coaches';
import Directory from './Directory';

export const metadata: Metadata = {
  title: 'Find a Coach',
  description: 'Browse Mumkin’s coaches by area, location and language. Read their profiles and book a free first conversation.',
};

export default function CoachesPage() {
  return (
    <>
      <Suspense fallback={<p className="section wrap">Loading coaches…</p>}><Directory intro={<>
          <span className="mk-eyebrow">Our coaches</span>
          <h1 className="mk-h display">Find someone who gets it.</h1>
          <p className="lead">{coaches.length} coaches for individuals and teams, online or in Islamabad and Riyadh. Every Mumkin coach brings real experience and recognised training. Filter by what you want to work on, or let us suggest a match.</p>
      </>} /></Suspense>
    </>
  );
}
