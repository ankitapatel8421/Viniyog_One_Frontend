export const siteConfig = {
  name: "ViniyogOne",
  description:
    "A modern web application built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.",
  url: "https://viniyogone.com",
  links: {
    github: "https://github.com",
    docs: "https://nextjs.org/docs",
  },
} as const;

/** Header navigation — swap `icon` keys when adding custom icons */
export const headerNavItems = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/about", label: "About", icon: "about" },
  { href: "/portfolio", label: "Portfolio", icon: "portfolio" },
  { href: "/education", label: "Education", icon: "education" },
  { href: "/career", label: "Career", icon: "career" },
  { href: "/download", label: "Download", icon: "download" },
] as const;

export const headerAssets = {
  logo: "/images/header/Viniyog-logo.png",
  coin: "/images/header/coin.png",
  profile: "/images/header/profile-placeholder.svg",
} as const;

export const heroContent = {
  badge: "Trusted by India's Young Investors",
  headline: "Invest Smarter, Grow Faster",
  subheadline:
    "Viniyog ONE is your AI financial mentor, built for young Indians who want clarity, not confusion.",
  primaryCta: {
    label: "Start Chat with Viniyog AI",
    href: "#chat",
  },
  secondaryCta: {
    label: "Watch How It Works",
    href: "#how-it-works",
  },
  trustItems: ["Free to start", "No spam", "Secure by design"] as const,
} as const;

/** Replace with your phone mockup image when ready */
export const heroAssets = {
  phone: "/images/hero/phone-placeholder.svg",
} as const;

export const whyViniyogContent = {
  heading: "Money feels confusing. You're not alone.",
  subheadingPrefix: "Viniyog ONE helps you ",
  subheadingHighlight: "understand before you invest.",
  cards: [
    {
      title: "Understand your money",
      description:
        "Track spending, savings, and investments in one place.",
      icon: "dollar" as const,
      accent: "#3B82F6",
    },
    {
      title: "Get AI insights",
      description:
        "Ask questions. Get instant, personalised financial guidance.",
      icon: "ai" as const,
      accent: "#F97066",
    },
    {
      title: "Behavioral Nudges",
      description:
        "Know where your money is working - and where it isn't.",
      icon: "smile" as const,
      accent: "#22C55E",
    },
    {
      title: "Learn as you go",
      description:
        "Short lessons and real examples, not boring finance theory.",
      icon: "book" as const,
      accent: "#F97316",
    },
  ],
  badges: [
    { label: "AI-Powered", dot: "#22C55E" },
    { label: "100% Secure", dot: "#3B82F6" },
    { label: "Made for India", dot: "#EC4899" },
  ],
} as const;

export const howViniyogWorksContent = {
  heading: "How Viniyog works?",
  steps: [
    {
      step: "Step 1",
      stepColor: "#3B5BDB",
      stepBadgeBg: "#E8EDFF",
      title: "Start a conversation",
      description: "Ask anything about money — no question is too basic.",
      icon: "conversation" as const,
      gradient: { from: "#7B61FF", to: "#4831D4" },
    },
    {
      step: "Step 2",
      stepColor: "#D12E67",
      stepBadgeBg: "#FCE4EC",
      title: "Get clarity-first guidance",
      description: "Simple explanations tailored to you, not sales pitches.",
      icon: "guidance" as const,
      gradient: { from: "#FF4B91", to: "#D12E67" },
    },
    {
      step: "Step 3",
      stepColor: "#E53935",
      stepBadgeBg: "#FFEBEE",
      title: "Build better money habits",
      description: "Track your learning, earn rewards, grow confident.",
      icon: "habits" as const,
      gradient: { from: "#FF2E2E", to: "#FF4B91" },
    },
  ],
} as const;

export const learningSectionContent = {
  heading: "Learning pays off — clarity is a habit",
  subheading: "No rankings based on money or returns.",
  stats: [
    {
      value: "7 days",
      label: "Learning streak",
      icon: "flame" as const,
      iconColor: "#F97316",
    },
    {
      value: "24",
      label: "Questions asked",
      icon: "questions" as const,
      iconColor: "#3B82F6",
    },
    {
      value: "5",
      label: "Modules completed",
      icon: "check" as const,
      iconColor: "#22C55E",
    },
  ],
  cta: {
    label: "Start Learning",
    href: "#learning",
  },
} as const;

export const helpfulToolsContent = {
  headingLine1: "Helpful tools — when you need",
  headingLine2: "them",
  subheading: "Use tools to validate decisions — not replace understanding.",
  tools: [
    {
      title: "SIP Calculator",
      description: "See how regular investing grows over time",
      href: "#sip-calculator",
      icon: "sip" as const,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
    },
    {
      title: "FD Calculator",
      description: "Compare fixed deposit returns easily",
      href: "#fd-calculator",
      icon: "fd" as const,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
    },
    {
      title: "Inflation Calculator",
      description: "Understand how inflation affects your money",
      href: "#inflation-calculator",
      icon: "inflation" as const,
      iconBg: "#FFEDD5",
      iconColor: "#EA580C",
    },
  ],
  ctaLabel: "Calculate",
} as const;

/** Partner logos — set `image` when assets are ready */
export const partnersMarquee = [
  {
    name: "IIFL Finance",
    image: "",
    bg: "#1E3A5F",
    placeholder: "IIFL",
  },
  {
    name: "SBI Mutual Fund",
    image: "",
    bg: "#0EA5E9",
    placeholder: "SBI MF",
  },
  {
    name: "SBI General Insurance",
    image: "",
    bg: "linear-gradient(180deg, #2563EB 0%, #7C3AED 100%)",
    placeholder: "SBI GI",
  },
  {
    name: "Bharti AXA",
    image: "",
    bg: "#1D4ED8",
    placeholder: "AXA",
  },
  {
    name: "smallcase",
    image: "",
    bg: "#3B82F6",
    placeholder: "smallcase",
  },
  {
    name: "Partner",
    image: "",
    bg: "#111827",
    placeholder: "Partner",
  },
] as const;

export const founderMessageContent = {
  videoLabel: "Founder Message",
  videoThumbnail: "",
  videoHref: "#founder-video",
  name: "Soum Chakraborty",
  title: "Founder",
  headline:
    "We built Viniyog ONE because young Indians deserve financial clarity before financial products.",
  mission:
    "Our mission is simple: help you think clearly about money — one conversation at a time.",
  taglines: ["A Hustler's Journey.", "A Mission-Driven Startup."] as const,
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" as const },
    { label: "X", href: "https://x.com", icon: "x" as const },
    { label: "Medium", href: "#", icon: "medium" as const },
  ],
} as const;

export const whyViniyogExistsContent = {
  heading: "Why Viniyog exists.",
  intro:
    "Finance shouldn't feel intimidating or exclusive. Viniyog was built to make money decisions",
  checklist: ["Simple", "Transparent", "Accessible"] as const,
  closing: "for India's next generation.",
  illustration: "/images/why-exists/illustration-placeholder.svg",
} as const;

export const finalCtaContent = {
  heading: "Ready to feel confident about money?",
  subheading:
    "Join thousands of young Indians building better money habits with AI guidance.",
  cta: {
    label: "Start Chat with Viniyog AI",
    href: "#chat",
  },
  disclaimer: "Free to start • No credit card required",
} as const;

/** Upcoming pages — replace section when each page is built */
export const upcomingPagesContent = {
  about: {
    title: "About",
    description:
      "Learn more about Viniyog ONE and our mission. This page is on the way.",
  },
  portfolio: {
    title: "Portfolio",
    description:
      "Explore tools and insights for your financial journey. Coming soon.",
  },
  education: {
    title: "Education",
    description:
      "Courses and learning paths to build money confidence. Stay tuned.",
  },
  career: {
    title: "Career",
    description:
      "Join our team and help young Indians master their finances. Opening soon.",
  },
  download: {
    title: "Download",
    description:
      "Get the Viniyog ONE app on your device. Available shortly.",
  },
} as const;

export const footerContent = {
  logo: headerAssets.logo,
  brandLine1: "VINIYOG",
  brandLine2: "ONE",
  description:
    "India's AI Investing Companion. Built for the young, the curious, and the financially fearless.",
  copyright: "© 2026 VINIYOG FUTURISTICS TECHNOLOGIES PVT LTD",
  socials: [
    { label: "LinkedIn", href: "#", icon: "linkedin" as const, color: "#0A66C2" },
    { label: "X", href: "#", icon: "x" as const, color: "#111827" },
    { label: "Telegram", href: "#", icon: "telegram" as const, color: "#229ED9" },
    { label: "Facebook", href: "#", icon: "facebook" as const, color: "#1877F2" },
    { label: "Instagram", href: "#", icon: "instagram" as const, color: "#E4405F" },
    { label: "Reddit", href: "#", icon: "reddit" as const, color: "#FF4500" },
    { label: "Medium", href: "#", icon: "bookmark" as const, color: "#F97316" },
    { label: "Discord", href: "#", icon: "discord" as const, color: "#5865F2" },
  ],
  columns: [
    {
      title: "Product",
      links: [
        { label: "Viniyog AI v1.0 alpha", href: "#" },
        { label: "SIP Calculator", href: "#sip-calculator" },
        { label: "FD Calculator", href: "#fd-calculator" },
        { label: "Inflation Tool", href: "#inflation-calculator" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Careers", href: "/career" },
        { label: "Blog", href: "#" },
        { label: "Press", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Webinar", href: "#" },
        { label: "Courses", href: "#" },
        { label: "Portfolio Check", href: "/portfolio" },
        { label: "Community", href: "#" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Cookie Policy", href: "#" },
        { label: "Disclaimer", href: "#" },
      ],
    },
  ],
} as const;
