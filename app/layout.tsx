import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from 'next/font/local';
import "./globals.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const mokoto = localFont({
  src: './fonts/mokoto-regular.ttf',
  variable: '--font-mokoto',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://viniyog.one'),
  title: {
    default: "ViniyogOne - AI-native behavioral wealth copilot for India's first-time investors",
    template: "%s | ViniyogOne"
  },
  description: "ViniyogOne is your AI financial mentor, built for young Indians who want clarity, not confusion. Get personalized investment advice, portfolio management, and financial education.",
  keywords: [
    "ViniyogOne",
    "Viniyog One",
    "AI Financial Advisor",
    "Investment Platform India",
    "Financial Planning",
    "Young Investors India",
    "Portfolio Management",
    "Viniyog AI",
    "SIP Calculator",
    "Mutual Funds India",
    "Stock Market India",
    "Investment Education",
    "Financial Literacy",
    "Gamified Investing",
    "AI Investment Assistant"
  ],
  authors: [{ name: "ViniyogOne Team", url: "https://viniyog.one" }],
  creator: "ViniyogOne",
  publisher: "ViniyogOne",
  applicationName: "ViniyogOne",
  referrer: 'origin-when-cross-origin',
  category: 'Finance',
  classification: 'Financial Technology',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/CompanyLogo.png", sizes: "any" },
      { url: "/CompanyLogo.png", sizes: "32x32", type: "image/png" },
      { url: "/CompanyLogo.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/CompanyLogo.png",
    apple: "/CompanyLogo.png",
    other: {
      rel: "apple-touch-icon-precomposed",
      url: "/CompanyLogo.png",
    },
  },
  manifest: '/manifest.json',
  openGraph: {
    title: "ViniyogOne - AI-native behavioral wealth copilot for India's first-time investors",
    description: "India's first gamified AI investing platform. Invest Smarter, Grow Faster with personalized AI-powered financial guidance.",
    url: "https://viniyog.one",
    siteName: "ViniyogOne",
    images: [
      {
        url: "https://viniyog.one/CompanyLogo.png",
        width: 1200,
        height: 630,
        alt: "ViniyogOne - AI Financial Companion for Young Indians",
        type: "image/png",
      },
    ],
    locale: "en_IN",
    type: "website",
    countryName: "India",
  },
  twitter: {
    card: "summary_large_image",
    title: "ViniyogOne - AI-native behavioral wealth copilot for India's first-time investors",
    description: "India's first gamified AI investing platform. Get personalized investment advice powered by AI.",
    images: ["https://viniyog.one/CompanyLogo.png"],
    creator: "@ViniyogOne",
    site: "@ViniyogOne",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: "https://viniyog.one",
  },
  verification: {
    google: "zXTOwt4GriZaVV00giY86G8rmoS7CPRoGIaK9yeyJ0E",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "name": "ViniyogOne",
    "alternateName": "Viniyog One",
    "url": "https://viniyog.one",
    "logo": "https://viniyog.one/CompanyLogo.png",
    "image": "https://viniyog.one/CompanyLogo.png",
    "description": "ViniyogOne is your AI financial mentor, built for young Indians who want clarity, not confusion. Get personalized investment advice, portfolio management, and financial education. Educational purposes only - not financial advice.",
    "disclaimer": "ViniyogOne provides educational content and AI-powered insights for informational purposes only. This is not financial advice. Please consult a certified financial advisor before making investment decisions.",
    "priceRange": "Free",
    "areaServed": {
      "@type": "Country",
      "name": "India"
    },
    "availableLanguage": ["English", "Hindi"],
    "founder": {
      "@type": "Organization",
      "name": "ViniyogOne Team"
    },
    "foundingDate": "2025",
    "applicationCategory": "FinanceApplication",
    "operatingSystem": "Web, iOS, Android",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR"
    },
    "sameAs": [
      "https://viniyog.one"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Service",
      "availableLanguage": ["English", "Hindi"],
      "areaServed": "IN"
    },
    "potentialAction": {
      "@type": "UseAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://viniyog.one/viniyogai",
        "actionPlatform": [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform"
        ]
      }
    }
  };

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://viniyog.one"
      }
    ]
  };

  return (
    <html lang="en-IN">
      <head>
        <meta name="theme-color" content="#ec4899" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="ViniyogOne" />
        <link rel="canonical" href="https://viniyog.one" />
        <meta name="google-site-verification" content="zXTOwt4GriZaVV00giY86G8rmoS7CPRoGIaK9yeyJ0E" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${mokoto.variable} antialiased`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
