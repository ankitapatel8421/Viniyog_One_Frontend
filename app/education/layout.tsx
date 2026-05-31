import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Financial Education - Learn Investing with ViniyogOne',
  description: 'Master financial literacy with ViniyogOne\'s comprehensive education resources. Learn about investing, mutual funds, stocks, and personal finance for young Indians.',
  keywords: ['financial education India', 'investing basics', 'learn investing', 'financial literacy', 'investment education', 'ViniyogOne education'],
  openGraph: {
    title: 'Financial Education - Learn Investing with ViniyogOne',
    description: 'Master financial literacy with comprehensive education resources designed for young Indian investors.',
    url: 'https://viniyog.one/education',
    type: 'website',
    images: [
      {
        url: 'https://viniyog.one/CompanyLogo.png',
        width: 1200,
        height: 630,
        alt: 'ViniyogOne Financial Education',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Financial Education - Learn Investing with ViniyogOne',
    description: 'Master financial literacy with comprehensive education resources.',
    images: ['https://viniyog.one/CompanyLogo.png'],
  },
};

export default function EducationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
