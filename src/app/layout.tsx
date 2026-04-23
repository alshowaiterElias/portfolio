import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Cairo } from 'next/font/google';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { LanguageProvider } from '@/components/providers/LanguageProvider';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Portfolio | Full Stack Developer',
  description:
    'Premium portfolio showcasing modern web and mobile applications built with cutting-edge technologies. Full Stack Developer specializing in Next.js, Flutter, TypeScript, and more.',
  keywords: [
    'portfolio',
    'developer',
    'full stack',
    'web developer',
    'mobile developer',
    'Next.js',
    'Flutter',
    'TypeScript',
    'React',
  ],
  authors: [{ name: 'Developer' }],
  openGraph: {
    title: 'Portfolio | Full Stack Developer',
    description:
      'Premium portfolio showcasing modern web and mobile applications built with cutting-edge technologies.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio | Full Stack Developer',
    description:
      'Premium portfolio showcasing modern web and mobile applications built with cutting-edge technologies.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${jetbrainsMono.variable} ${cairo.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
