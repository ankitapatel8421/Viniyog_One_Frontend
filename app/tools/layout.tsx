import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Financial Tools & Calculators - ViniyogOne',
  description: 'Free financial calculators and tools for smart investing. SIP calculator, EMI calculator, retirement planner, and more investment tools for young Indians.',
  keywords: ['SIP calculator', 'EMI calculator', 'investment calculator', 'financial tools India', 'retirement calculator', 'ViniyogOne tools'],
  openGraph: {
    title: 'Financial Tools & Calculators - ViniyogOne',
    description: 'Free financial calculators and tools for smart investing. Calculate SIP returns, EMI, and plan your financial future.',
    url: 'https://viniyog.one/tools',
    type: 'website',
    images: [
      {
        url: 'https://viniyog.one/CompanyLogo.png',
        width: 1200,
        height: 630,
        alt: 'ViniyogOne Financial Tools',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Financial Tools & Calculators - ViniyogOne',
    description: 'Free financial calculators and tools for smart investing.',
    images: ['https://viniyog.one/CompanyLogo.png'],
  },
};

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
