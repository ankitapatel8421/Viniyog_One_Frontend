import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ViniyogAI - Your AI Financial Advisor & Investment Mentor',
  description: 'Chat with ViniyogAI, your personal AI financial advisor. Get instant answers about investing, mutual funds, stocks, and personalized financial guidance powered by AI.',
  keywords: ['AI financial advisor', 'ViniyogAI', 'chatbot financial advisor', 'AI investment mentor', 'financial chatbot India', 'AI wealth advisor'],
  openGraph: {
    title: 'ViniyogAI - Your AI Financial Advisor & Investment Mentor',
    description: 'Chat with ViniyogAI for personalized financial guidance, investment advice, and instant answers to your money questions.',
    url: 'https://viniyog.one/viniyogai',
    type: 'website',
    images: [
      {
        url: 'https://viniyog.one/CompanyLogo.png',
        width: 1200,
        height: 630,
        alt: 'ViniyogAI - AI Financial Advisor',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ViniyogAI - Your AI Financial Advisor & Investment Mentor',
    description: 'Chat with ViniyogAI for personalized financial guidance and investment advice.',
    images: ['https://viniyog.one/CompanyLogo.png'],
  },
};

export default function ViniyogAILayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
