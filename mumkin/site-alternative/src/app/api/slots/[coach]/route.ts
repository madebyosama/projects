import { connection } from 'next/server';
import { getOpenSlots } from '@/lib/bookings-db';

// Open times for one coach, read fresh on every request.
export async function GET(_: Request, { params }: { params: Promise<{ coach: string }> }) {
  await connection();
  return Response.json({ slots: await getOpenSlots((await params).coach) }, { headers: { 'Cache-Control': 'no-store' } });
}
