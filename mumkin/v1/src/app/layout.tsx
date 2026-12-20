import type { Metadata } from 'next';
import { Stack_Sans_Headline, Stack_Sans_Text, Stack_Sans_Notch } from 'next/font/google';
import '@/styles/tokens.css';
import '@/styles/components.css';
import './globals.css';
import '@/styles/motion.css';

// No size-matched fallback: Next has no metrics for Stack Sans (it would skip it anyway, with a build warning).
const head = Stack_Sans_Headline({ weight: ['700'], subsets: ['latin'], variable: '--ff-head', adjustFontFallback: false });
const text = Stack_Sans_Text({ weight: ['400', '600'], subsets: ['latin'], variable: '--ff-text', adjustFontFallback: false });
const notch = Stack_Sans_Notch({ weight: ['700'], subsets: ['latin'], variable: '--ff-notch', adjustFontFallback: false });

export const metadata: Metadata = {
  title: { default: 'Mumkin | Find a Coach in Pakistan, Saudi Arabia & Online', template: '%s | Mumkin Coaching' },
  description: 'Talk to a Mumkin coach about your career, leadership, family or wellbeing. Online or in person. Your first conversation is free.',
  robots: { index: false, follow: false }, // preview: keep out of search engines
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${text.variable} ${notch.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
