import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Download ViniyogOne App - Android & iOS',
  description: 'Download the ViniyogOne mobile app for Android and iOS. Access your portfolio, AI financial advisor, and investment tools on the go.',
  keywords: ['ViniyogOne app download', 'investment app India', 'fintech app download', 'Android investment app', 'iOS investment app'],
  openGraph: {
    title: 'Download ViniyogOne App - Android & iOS',
    description: 'Download the ViniyogOne mobile app and manage your investments anywhere, anytime.',
    url: 'https://viniyog.one/download',
    type: 'website',
    images: [
      {
        url: 'https://viniyog.one/CompanyLogo.png',
        width: 1200,
        height: 630,
        alt: 'Download ViniyogOne App',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Download ViniyogOne App - Android & iOS',
    description: 'Download the ViniyogOne mobile app for seamless investment management.',
    images: ['https://viniyog.one/CompanyLogo.png'],
  },
};

export default function DownloadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
