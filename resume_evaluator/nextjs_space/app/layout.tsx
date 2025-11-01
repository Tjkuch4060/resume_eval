
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: 'Resume Evaluator - AI-Powered Resume Analysis',
  description: 'Get comprehensive AI-powered feedback on your resume with detailed analysis, letter grades, and actionable recommendations for improvement.',
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Resume Evaluator - AI-Powered Resume Analysis',
    description: 'Get comprehensive AI-powered feedback on your resume with detailed analysis, letter grades, and actionable recommendations for improvement.',
    images: ['/og-image.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resume Evaluator - AI-Powered Resume Analysis',
    description: 'Get comprehensive AI-powered feedback on your resume with detailed analysis, letter grades, and actionable recommendations.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
