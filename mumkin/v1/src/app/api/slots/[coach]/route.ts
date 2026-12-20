import { connection } from 'next/server';
import { getSlotStates } from '@/lib/bookings-db';

// One coach's future times with open / held / booked, read fresh on every request. No client details.
export async function GET(_: Request, { params }: { params: Promise<{ coach: string }> }) {
  await connection();
  return Response.json({ slots: await getSlotStates((await params).coach) }, { headers: { 'Cache-Control': 'no-store' } });
}
