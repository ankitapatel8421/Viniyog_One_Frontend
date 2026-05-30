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
      <WhyViniyogSection />
      <HowViniyogWorksSection />
      <LearningSection />
      <HelpfulToolsSection />
      <PartnersMarqueeSection />
      <FoundersMessageSection />
      <WhyViniyogExistsSection />
      <FinalCtaSection />
    </>
  );
}
