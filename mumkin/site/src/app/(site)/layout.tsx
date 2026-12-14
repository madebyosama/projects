import type { Metadata } from 'next';
import { Stack_Sans_Headline, Stack_Sans_Text, Stack_Sans_Notch } from 'next/font/google';
import '@/styles/tokens.css';
import '@/styles/components.css';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const head = Stack_Sans_Headline({ weight: ['700'], subsets: ['latin'], variable: '--ff-head' });
const text = Stack_Sans_Text({ weight: ['400', '600'], subsets: ['latin'], variable: '--ff-text' });
const notch = Stack_Sans_Notch({ weight: ['700'], subsets: ['latin'], variable: '--ff-notch' });

export const metadata: Metadata = {
  title: { default: 'Mumkin | Find a Coach in Pakistan, Saudi Arabia & Online', template: '%s | Mumkin Coaching' },
  description: 'Talk to a Mumkin coach about your career, leadership, family or wellbeing. Online or in person. Your first conversation is free.',
  robots: { index: false, follow: false }, // preview: keep out of search engines
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${text.variable} ${notch.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <div className="preview-bar" role="note">Preview: sample times and prices. Nothing is booked or sent.</div>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
