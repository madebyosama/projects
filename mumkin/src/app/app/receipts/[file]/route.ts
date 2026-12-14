import { readReceipt, receiptType } from '@/lib/bookings-db';
import { signedIn } from '../../store';

// Bank receipts are client data: only for signed-in staff, never cached.
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  if (!(await signedIn())) return new Response('Sign in first', { status: 401 });
  const { file } = await params;
  const bytes = readReceipt(file);
  if (!bytes) return new Response('Not found', { status: 404 });
  return new Response(new Uint8Array(bytes), {
    headers: { 'Content-Type': receiptType(file)!, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'private, no-store', 'Content-Security-Policy': "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'" },
  });
}
