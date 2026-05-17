import type { Metadata } from 'next';
import { Space_Grotesk, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import AppInitializer from './AppInitializer';
import Header from '@/components/layout/Header';
import { Toaster } from 'react-hot-toast';
import ChatbotLoader from '@/components/ChatbotLoader';

const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
});

const sans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
});

const BASE_URL = 'https://interviewready-xi.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: 'InterviewReady — Ace Your Tech Interview',
    template: '%s | InterviewReady',
  },
  description:
    'AI-powered mock interviews, DSA practice, coding cheatsheets, and curated learning resources to help you land your next tech job.',
  keywords: [
    'interview preparation',
    'coding interview',
    'mock interview',
    'DSA practice',
    'system design',
    'technical interview',
    'AI interview',
    'cheatsheet',
    'MERN stack',
  ],
  authors: [{ name: 'InterviewReady', url: BASE_URL }],
  creator: 'InterviewReady',
  publisher: 'InterviewReady',

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'InterviewReady',
    title: 'InterviewReady — Ace Your Tech Interview',
    description:
      'AI-powered mock interviews, DSA practice, coding cheatsheets, and curated learning resources to help you land your next tech job.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'InterviewReady — Ace Your Tech Interview',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'InterviewReady — Ace Your Tech Interview',
    description:
      'AI-powered mock interviews, DSA practice, coding cheatsheets, and curated learning resources.',
    images: ['/og-image.png'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  },

  alternates: { canonical: BASE_URL },
};

// Inline script runs before React hydrates — prevents flash of wrong theme/brand.
const themeScript = `(function(){try{var t=localStorage.getItem('theme'),b=localStorage.getItem('brand');if(t==='light')document.documentElement.setAttribute('data-theme','light');if(b&&b!=='lime')document.documentElement.setAttribute('data-brand',b);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <Providers>
          <AppInitializer />
          <Header />
          <ChatbotLoader />
          <main className="flex-1">{children}</main>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border)',
                boxShadow: 'none',
              },
              success: { iconTheme: { primary: '#5fd28a', secondary: 'var(--bg-surface)' } },
              error:   { iconTheme: { primary: '#ff6b6b', secondary: 'var(--bg-surface)' } },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
