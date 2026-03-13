import type { Metadata } from "next";
import { Unbounded, Onest } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://your-domain.ru';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Веб-студия — Создадим сайт, который работает',
    template: '%s | Веб-студия',
  },
  description:
    'Подберите оптимальное веб-решение за 2 минуты — пройдите квиз и получите персональное предложение по разработке сайта.',
  keywords: [
    'разработка сайта', 'заказать сайт', 'веб-студия', 'создание сайтов',
    'интернет-магазин', 'корпоративный сайт', 'лендинг', 'квиз',
  ],
  authors: [{ name: 'Веб-студия' }],
  creator: 'Веб-студия',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: SITE_URL,
    siteName: 'Веб-студия',
    title: 'Веб-студия — Создадим сайт, который работает',
    description:
      'Подберите оптимальное веб-решение за 2 минуты — пройдите квиз и получите персональное предложение.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Веб-студия — квиз по разработке сайта',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Веб-студия — Создадим сайт, который работает',
    description: 'Подберите оптимальное веб-решение за 2 минуты.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${unbounded.variable} ${onest.variable}`}>
        {children}
      </body>
    </html>
  );
}
