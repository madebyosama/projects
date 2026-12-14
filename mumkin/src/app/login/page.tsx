import Link from 'next/link';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { signIn } from '../app/actions';
import { signedIn } from '../app/store';
import '../app/app.css';

export const instant = false; // per-request login check
export const metadata: Metadata = { title: 'Sign in · Mumkin staff' };

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await signedIn()) redirect('/app');
  const q = await searchParams;
  return (
    <main id="main" className="ax-login">
      <div className="ax-login-card">
        <img src="/images/mumkin-logo.png" alt="Mumkin" width={124} height={40} />
        <h1>Staff sign in</h1>
        {process.env.CMS_PASSWORD ? (
          <form action={signIn}>
            <div className="mk-field">
              <label htmlFor="pw">Password</label>
              <input id="pw" name="password" type="password" className="mk-input" required autoComplete="current-password"
                aria-invalid={q.error ? true : undefined} aria-describedby={q.error ? 'pw-err' : undefined} />
              {q.error && <p id="pw-err" className="mk-error" role="alert">That password isn’t right.</p>}
            </div>
            <button className="mk-btn block">Sign in</button>
          </form>
        ) : (
          <p className="mk-muted">Sign-in is off. Set <code>CMS_PASSWORD</code> in <code>.env.local</code> and restart the server.</p>
        )}
        <Link className="ax-login-back" href="/">← Back to the website</Link>
      </div>
    </main>
  );
}
