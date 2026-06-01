import { BookOpen, DollarSign, Smile, Sparkles } from "lucide-react";

import { whyViniyogContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const BRAND_PINK = "#D12E6D";

type FeatureCard = (typeof whyViniyogContent.cards)[number];

function FeatureIcon({ icon, accent }: { icon: FeatureCard["icon"]; accent: string }) {
  return (
    <div
      className="flex size-[72px] items-center justify-center rounded-[20px]"
      style={{
        backgroundColor: accent,
        boxShadow: `0 8px 24px -4px ${accent}55`,
      }}
    >
      {icon === "dollar" && (
        <DollarSign className="size-9 text-white" strokeWidth={2.5} />
      )}
      {icon === "ai" && (
        <span className="flex items-center gap-0.5 text-xl font-extrabold text-white">
          Ai
          <Sparkles className="size-4" strokeWidth={2.5} />
        </span>
      )}
      {icon === "smile" && (
        <Smile className="size-9 text-white" strokeWidth={2.5} />
      )}
      {icon === "book" && (
        <BookOpen className="size-9 text-white" strokeWidth={2.5} />
      )}
    </div>
  );
}

export function WhyViniyogSection() {
  return (
    <section id="why-viniyog" className={cn("bg-transparent", sectionStyles.padding)}>
      <div className={sectionStyles.container}>

        {/* Header */}
        <header className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-5xl lg:text-6xl">
            {whyViniyogContent.heading}
          </h2>
          <p className="mt-4 text-base text-[#6B7280] sm:text-lg">
            {whyViniyogContent.subheadingPrefix}
            <span className="font-semibold" style={{ color: BRAND_PINK }}>
              {whyViniyogContent.subheadingHighlight}
            </span>
          </p>
        </header>

        {/* 2×2 Card grid */}
        <div className={cn(sectionStyles.contentTop, "grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6")}>
          {whyViniyogContent.cards.map((card) => (
            <article
              key={card.title}
              className="flex flex-col rounded-3xl bg-[#F3F4F6] p-8 sm:p-10"
            >
              <FeatureIcon icon={card.icon} accent={card.accent} />

              <h3 className="mt-6 text-xl font-bold text-[#1F2937] sm:text-2xl">
                {card.title}
              </h3>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                {card.description}
              </p>

              {/* Accent bar */}
              <div
                className="mt-8 h-[3px] w-12 rounded-full"
                style={{ backgroundColor: card.accent }}
                aria-hidden
              />
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
