import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers at ViniyogOne - Join Our Mission',
  description: 'Build the future of financial clarity with ViniyogOne. Join our trust-first fintech team. Explore career opportunities and open roles.',
  keywords: ['ViniyogOne careers', 'fintech jobs India', 'AI startup jobs', 'financial technology careers', 'work at ViniyogOne', 'fintech opportunities'],
  openGraph: {
    title: 'Careers at ViniyogOne - Join Our Mission',
    description: 'We\'re building a trust-first fintech for India. If you care about ethics, design, and impact — we\'d love to hear from you.',
    url: 'https://viniyog.one/career',
    type: 'website',
    images: [
      {
        url: 'https://viniyog.one/CompanyLogo.png',
        width: 1200,
        height: 630,
        alt: 'Join ViniyogOne Team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Careers at ViniyogOne - Join Our Mission',
    description: 'Build the future of financial clarity with ViniyogOne. Explore career opportunities.',
    images: ['https://viniyog.one/CompanyLogo.png'],
  },
};

export default function CareerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
