import { redirect } from 'next/navigation';
import { signedIn } from './store';
import Sidebar from './Sidebar';
import './app.css';

export const instant = false; // per-request login check

// The staff app's own shell: no website header or footer.
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  if (!(await signedIn())) redirect('/login'); // pages and actions check again; this only keeps the shell private
  return (
    <div className="ax">
      <Sidebar />
      <main id="main" className="ax-main">{children}</main>
    </div>
  );
}
