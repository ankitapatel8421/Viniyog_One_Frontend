import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About ViniyogOne - Our Mission, Vision & Values',
  description: 'Learn about ViniyogOne\'s mission to empower young Indians with AI-driven financial guidance. Built for clarity, designed for trust. Discover our core values and team.',
  keywords: ['ViniyogOne about', 'fintech mission', 'AI financial platform', 'financial clarity', 'trust-first fintech', 'young investors India'],
  openGraph: {
    title: 'About ViniyogOne - Our Mission, Vision & Values',
    description: 'ViniyogOne is an AI-first fintech platform helping young Indians make smarter money decisions without confusion or pressure.',
    url: 'https://viniyog.one/about',
    type: 'website',
    images: [
      {
        url: 'https://viniyog.one/CompanyLogo.png',
        width: 1200,
        height: 630,
        alt: 'ViniyogOne About Us',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About ViniyogOne - Our Mission, Vision & Values',
    description: 'Learn about ViniyogOne\'s mission to empower young Indians with AI-driven financial guidance.',
    images: ['https://viniyog.one/CompanyLogo.png'],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
