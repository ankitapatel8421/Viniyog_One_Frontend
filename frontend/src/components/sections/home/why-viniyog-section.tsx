import { DollarSign, GraduationCap, Smile, TrendingUp } from "lucide-react";

import { whyViniyogContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const BRAND_PINK = "#D12E6D";

type FeatureCard = (typeof whyViniyogContent.cards)[number];

function FeatureIcon({ icon, accent }: { icon: FeatureCard["icon"]; accent: string }) {
  return (
    <div
      className="flex size-[76px] shrink-0 items-center justify-center rounded-[22px]"
      style={{ backgroundColor: accent }}
    >
      {icon === "dollar" && (
        <DollarSign className="size-10 text-white" strokeWidth={2.2} />
      )}
      {icon === "ai" && (
        <span className="flex items-end gap-0.5 text-[22px] font-black leading-none text-white">
          Ai
          <TrendingUp className="mb-0.5 size-4 text-white" strokeWidth={2.5} />
        </span>
      )}
      {icon === "smile" && (
        <Smile className="size-10 text-white" strokeWidth={2.2} />
      )}
      {icon === "book" && (
        <GraduationCap className="size-10 text-white" strokeWidth={2.2} />
      )}
    </div>
  );
}

export function WhyViniyogSection() {
  return (
    <section id="why-viniyog" className="bg-transparent pb-10 pt-4 sm:pb-12 sm:pt-6 lg:pb-14 lg:pt-8">
      <div className={sectionStyles.container}>

        {/* Header — full-width, very large heading */}
        <header className="text-center">
          <h2 className="text-2xl font-bold leading-[0.95] tracking-tight text-[#2D2D2D] sm:text-3xl md:text-4xl lg:text-[2.8rem] xl:text-[3.2rem]">
            {whyViniyogContent.heading}
          </h2>
          <p className="mt-4 text-base text-[#6B7280] sm:text-lg">
            {whyViniyogContent.subheadingPrefix}
            <span className="font-semibold" style={{ color: BRAND_PINK }}>
              {whyViniyogContent.subheadingHighlight}
            </span>
          </p>
        </header>

        {/* 2×2 grid — 20% side margins, 5% col gap, 7% row gap */}
        <div className="mt-10 grid grid-cols-1 gap-y-4 sm:mx-[10%] sm:grid-cols-2 sm:gap-x-[5%] sm:gap-y-[7%] lg:mx-[20%]">
          {whyViniyogContent.cards.map((card) => (
            <article
              key={card.title}
              className="feature-card flex min-h-[180px] cursor-pointer flex-col rounded-2xl bg-white/80 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-[4%] hover:shadow-md sm:min-h-[200px] sm:rounded-3xl sm:p-8 lg:p-10"
              style={{ "--card-hover-bg": `${card.accent}18` } as React.CSSProperties}
            >
              {/* Icon */}
              <FeatureIcon icon={card.icon} accent={card.accent} />

              {/* Title */}
              <h3 className="mt-5 text-xl font-bold text-[#1F2937] sm:text-2xl">
                {card.title}
              </h3>

              {/* Description */}
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                {card.description}
              </p>

              {/* Accent bar — bottom left */}
              <div
                className="mt-7 h-[3.5px] w-12 rounded-full"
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
