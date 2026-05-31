import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign Up - ViniyogOne',
  description: 'Create your free ViniyogOne account. Start your investment journey with AI-powered financial guidance, portfolio management, and gamified learning.',
  keywords: ['ViniyogOne signup', 'create investment account', 'register ViniyogOne', 'join ViniyogOne'],
  openGraph: {
    title: 'Sign Up - ViniyogOne',
    description: 'Create your free ViniyogOne account and start investing smarter with AI-powered guidance.',
    url: 'https://viniyog.one/signup',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
