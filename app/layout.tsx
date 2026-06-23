import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'CAMFiN Global Academy — Professional Courses in Accounting, Logistics & HR',
  description:
    'Build a successful career with industry-focused professional courses in Corporate Accounting, Logistics, and HR Management. Multiple branches across Kerala. Free career counseling available.',
  keywords: [
    'professional courses Kerala',
    'accounting course Calicut',
    'logistics course Kerala',
    'HR management course',
    'CAMFiN Global Academy',
    'career counseling Kerala',
    'Tally course',
    'GST course',
  ],
  openGraph: {
    title: 'CAMFiN Global Academy — Admissions Open Now',
    description:
      'Industry-focused professional courses in Accounting, Logistics & HR Management across Kerala. Get free career counseling today. Limited seats available.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'CAMFiN Global Academy',
    // TODO: Add real OG image once brand assets are available
    // images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'CAMFiN Global Academy' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CAMFiN Global Academy — Professional Courses in Kerala',
    description:
      'Build a successful career with industry-focused courses. Free career counseling available.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen antialiased bg-blue-950">{children}</body>
    </html>
  );
}
