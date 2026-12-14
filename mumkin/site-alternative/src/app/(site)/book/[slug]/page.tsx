import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { coaches, getCoach } from '@/content/coaches';
import Booking from './Booking';

export const instant = false; // all slugs prerendered below
export const generateStaticParams = () => coaches.map((c) => ({ slug: c.slug }));
export const metadata: Metadata = { title: 'Book a session' };

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCoach((await params).slug);
  if (!c) notFound();
  return <Suspense fallback={<p className="wrap section">Loading…</p>}><Booking coach={c} /></Suspense>;
}
