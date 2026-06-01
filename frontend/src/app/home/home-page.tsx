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

/** Gradient bleed between sections so colours melt instead of hard-cutting */
function SectionMelt({ from, to }: { from: string; to: string }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none h-16 w-full"
      style={{
        background: `linear-gradient(to bottom, ${from}, ${to})`,
      }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SectionMelt from="rgba(249,168,212,0.10)" to="transparent" />

      <WhyViniyogSection />
      <SectionMelt from="transparent" to="rgba(242,242,242,0.6)" />

      <HowViniyogWorksSection />
      <SectionMelt from="rgba(242,242,242,0.6)" to="transparent" />

      <LearningSection />
      <SectionMelt from="transparent" to="rgba(243,244,246,0.7)" />

      <HelpfulToolsSection />
      <SectionMelt from="rgba(243,244,246,0.7)" to="transparent" />

      <PartnersMarqueeSection />
      <SectionMelt from="transparent" to="rgba(249,250,251,0.5)" />

      <FoundersMessageSection />
      <SectionMelt from="transparent" to="rgba(209,46,109,0.04)" />

      <WhyViniyogExistsSection />
      <SectionMelt from="rgba(209,46,109,0.04)" to="rgba(209,46,109,0.08)" />

      <FinalCtaSection />
    </>
  );
}
