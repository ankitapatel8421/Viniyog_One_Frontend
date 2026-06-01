import {
  FinalCtaSection,
  FoundersMessageSection,
  HelpfulToolsSection,
  HeroSection,
  HowViniyogWorksSection,
  LearningSection,
  PartnersMarqueeSection,
  WhyViniyogExistsSection,
  WhyViniyogSection,
} from "@/components/sections/home";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div aria-hidden className="pointer-events-none h-16 w-full" style={{ background: "linear-gradient(to bottom, rgba(249,168,212,0.10), transparent)" }} />

      <WhyViniyogSection />
      <div aria-hidden className="pointer-events-none h-16 w-full" style={{ background: "linear-gradient(to bottom, transparent, rgba(242,242,242,0.6))" }} />

      <HowViniyogWorksSection />
      <div aria-hidden className="pointer-events-none h-16 w-full" style={{ background: "linear-gradient(to bottom, rgba(242,242,242,0.6), transparent)" }} />

      <LearningSection />
      <div aria-hidden className="pointer-events-none h-16 w-full" style={{ background: "linear-gradient(to bottom, transparent, rgba(243,244,246,0.7))" }} />

      <HelpfulToolsSection />
      <div aria-hidden className="pointer-events-none h-16 w-full" style={{ background: "linear-gradient(to bottom, rgba(243,244,246,0.7), transparent)" }} />

      <PartnersMarqueeSection />
      <div aria-hidden className="pointer-events-none h-16 w-full" style={{ background: "linear-gradient(to bottom, transparent, rgba(249,250,251,0.5))" }} />

      <FoundersMessageSection />
      <div aria-hidden className="pointer-events-none h-16 w-full" style={{ background: "linear-gradient(to bottom, transparent, rgba(209,46,109,0.04))" }} />

      <WhyViniyogExistsSection />
      <div aria-hidden className="pointer-events-none h-16 w-full" style={{ background: "linear-gradient(to bottom, rgba(209,46,109,0.04), rgba(209,46,109,0.08))" }} />

      <FinalCtaSection />
    </>
  );
}
