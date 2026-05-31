import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login - ViniyogOne',
  description: 'Login to your ViniyogOne account. Access your investment portfolio, AI financial advisor, and personalized wealth management tools.',
  keywords: ['ViniyogOne login', 'investment account login', 'portfolio access'],
  openGraph: {
    title: 'Login - ViniyogOne',
    description: 'Login to your ViniyogOne account to manage your investments and access AI-powered financial guidance.',
    url: 'https://viniyog.one/login',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
