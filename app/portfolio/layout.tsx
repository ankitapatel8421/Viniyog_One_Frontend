import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Investment Portfolio Management - Track & Grow Your Wealth',
  description: 'Manage your investment portfolio with ViniyogOne. Track stocks, mutual funds, and investments with AI-powered insights and personalized recommendations.',
  keywords: ['portfolio management', 'investment tracking', 'wealth management India', 'portfolio tracker', 'investment dashboard', 'ViniyogOne portfolio'],
  openGraph: {
    title: 'Investment Portfolio Management - Track & Grow Your Wealth',
    description: 'Manage your investment portfolio with AI-powered insights and personalized recommendations.',
    url: 'https://viniyog.one/portfolio',
    type: 'website',
    images: [
      {
        url: 'https://viniyog.one/CompanyLogo.png',
        width: 1200,
        height: 630,
        alt: 'ViniyogOne Portfolio Management',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Investment Portfolio Management - Track & Grow Your Wealth',
    description: 'Manage your investment portfolio with AI-powered insights.',
    images: ['https://viniyog.one/CompanyLogo.png'],
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
