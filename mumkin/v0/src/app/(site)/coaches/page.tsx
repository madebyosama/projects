import { cms } from '@/lib/cms';
import type { Metadata } from 'next';
import { Suspense } from 'react';

import Directory from './Directory';

export const metadata: Metadata = {
  title: 'Find a Coach',
  description: 'Browse Mumkin’s coaches by area, location and language. Read their profiles and book a free first conversation.',
};

export default async function CoachesPage() {
  const { coaches } = await cms();
  return (
    <>
      <Suspense fallback={<p className="section wrap">Loading coaches…</p>}><Directory intro={<>
          <h1 className="mk-h display">Find a coach</h1>
          <p className="lead">{coaches.length} coaches for individuals and teams, online or in Islamabad and Riyadh.</p>
      </>} coaches={coaches} /></Suspense>
    </>
  );
}
