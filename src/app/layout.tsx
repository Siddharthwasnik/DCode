import type { Metadata } from 'next';
import { Sora, Space_Grotesk } from 'next/font/google';
import { ReactNode } from 'react';
import { DcgProvider } from '@/components/DcgProvider';
import { SiteShell } from '@/components/SiteShell';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sora',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DCode Gurukul (DCG) — Technology Education',
  description:
    'Psychology-driven technology education built around clear thinking, honest feedback, and deliberate engineering craft.',
  openGraph: {
    title: 'DCode Gurukul (DCG) — Technology Education',
    description:
      'Psychology-driven technology education built around clear thinking, honest feedback, and deliberate engineering craft.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`dark ${spaceGrotesk.variable} ${sora.variable}`}>
      <body className="bg-black text-white antialiased">
        <DcgProvider>
          <SiteShell>{children}</SiteShell>
        </DcgProvider>
      </body>
    </html>
  );
}
