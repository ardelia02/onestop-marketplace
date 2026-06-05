import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'OneStop — Singapore\'s Training Marketplace',
    template: '%s | OneStop Training',
  },
  description:
    'Discover, compare, and access professional training courses from 50+ providers in Singapore. SkillsFuture eligible, leadership, AI, cybersecurity, HR, finance and more.',
  keywords: ['training courses Singapore', 'SkillsFuture', 'professional development', 'corporate training', 'online courses Singapore'],
  openGraph: {
    type: 'website',
    locale: 'en_SG',
    url: 'https://onestop.sg',
    siteName: 'OneStop Training',
    title: 'OneStop — Singapore\'s Training Marketplace',
    description: 'Discover, compare, and access professional training courses from 50+ providers in Singapore.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-950 min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
