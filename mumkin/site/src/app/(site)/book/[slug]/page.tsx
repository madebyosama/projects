import { cms } from '@/lib/cms';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';

import Booking from './Booking';

export const generateStaticParams = async () => (await cms()).coaches.map((c) => ({ slug: c.slug }));
export const metadata: Metadata = { title: 'Book a session' };

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { getCoach } = await cms();
  const c = getCoach((await params).slug);
  if (!c) notFound();
  return <Suspense fallback={<p className="wrap section">Loading…</p>}><Booking coach={c} /></Suspense>;
}
