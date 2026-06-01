import Image from "next/image";
import { MessageCircle, Signpost, Smile } from "lucide-react";

import { howViniyogWorksContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const BORDER = "#CF2B70";

type WorkStep = (typeof howViniyogWorksContent.steps)[number];

function StepIcon({ icon }: { icon: WorkStep["icon"] }) {
  if (icon === "conversation")
    return <MessageCircle className="size-6 text-white" strokeWidth={2} fill="white" />;
  if (icon === "guidance")
    return <Signpost className="size-6 text-white" strokeWidth={2} />;
  return <Smile className="size-6 text-white" strokeWidth={2} />;
}

function StepCard({ item, index }: { item: WorkStep; index: number }) {
  const isMiddle = index === 1;
  return (
    <article
      className="relative flex flex-col items-center rounded-2xl p-6 text-center backdrop-blur-sm"
      style={{
        background: `linear-gradient(145deg, ${item.gradient.from}18, ${item.gradient.to}28)`,
        border: `1.5px solid ${item.gradient.from}40`,
        boxShadow: `0 4px 24px -4px ${item.gradient.to}30`,
      }}
    >
      {/* Step number badge */}
      <span
        className="mb-3 inline-block rounded-full px-3 py-0.5 text-[11px] font-bold tracking-wide"
        style={{ color: item.stepColor, backgroundColor: item.stepBadgeBg }}
      >
        {item.step}
      </span>

      {/* Icon */}
      <div
        className="flex size-12 items-center justify-center rounded-xl"
        style={{
          background: `linear-gradient(135deg, ${item.gradient.from}, ${item.gradient.to})`,
          boxShadow: `0 6px 18px -4px ${item.gradient.to}55`,
        }}
      >
        <StepIcon icon={item.icon} />
      </div>

      <h3 className="mt-4 text-base font-bold text-[#111827]">{item.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">{item.description}</p>

      {/* Bottom accent line */}
      <div
        className="mt-5 h-[3px] w-10 rounded-full"
        style={{ background: `linear-gradient(90deg, ${item.gradient.from}, ${item.gradient.to})` }}
        aria-hidden
      />
    </article>
  );
}

export function HowViniyogWorksSection() {
  return (
    <section id="how-it-works" className={cn("bg-transparent", sectionStyles.padding)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Outer glass container wrapping everything */}
        <div className="overflow-hidden rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-black/5 backdrop-blur-sm sm:p-6">

          <h2 className="text-center text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
            {howViniyogWorksContent.heading}
          </h2>

          {/* Desktop: Figma export image */}
          <div className={cn(sectionStyles.contentTop, "hidden lg:block")}>
            <div className="mx-auto max-w-[1100px]">
              <Image
                src="/images/how-it-works-circles.png"
                alt="How Viniyog works — three steps connected by a flowing path"
                width={960}
                height={320}
                className="w-full"
                priority
              />
            </div>
          </div>

          {/* Mobile/tablet: 3 styled cards with color effects */}
          <div className={cn(sectionStyles.contentTop, "grid gap-4 sm:grid-cols-3 sm:gap-5 lg:hidden")}>
          {howViniyogWorksContent.steps.map((item, i) => (
            <div key={item.step} className="flex flex-col items-center gap-3 sm:contents">
              <StepCard item={item} index={i} />
              {i < howViniyogWorksContent.steps.length - 1 && (
                <div
                  className="h-6 w-0.5 rounded-full sm:hidden"
                  style={{ backgroundColor: BORDER }}
                  aria-hidden
                />
              )}
            </div>
          ))}
          </div>

        </div>{/* end outer glass container */}

      </div>
    </section>
  );
}
