import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import { locales, type Locale } from '@/lib/i18n';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  title: 'Portfolio - Full-Stack Developer',
  description: 'Modern portfolio website showcasing full-stack development projects and skills',
};

export async function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }));
}

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

export default async function RootLayout({ children, params }: LayoutProps) {
  const resolvedParams = await params;
  const lang = (resolvedParams.lang || 'en') as Locale;

  // Validate locale
  const validLocale = locales.includes(lang) ? lang : 'en';

  return (
    <html lang={validLocale} className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        {/* Performance optimizations */}
        <link rel="preload" as="style" href="https://fonts.googleapis.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body className={`${inter.className} bg-slate-900 text-white`}>
        {children}
      </body>
    </html>
  );
}
