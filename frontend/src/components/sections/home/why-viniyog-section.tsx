import { BookOpen, DollarSign, Smile, Sparkles } from "lucide-react";

import { whyViniyogContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const BRAND_PINK = "#D12E6D";

type FeatureCard = (typeof whyViniyogContent.cards)[number];

function FeatureIcon({
  icon,
  accent,
}: {
  icon: FeatureCard["icon"];
  accent: string;
}) {
  return (
    <div
      className="flex size-12 items-center justify-center rounded-2xl"
      style={{
        backgroundColor: accent,
        boxShadow: `0 12px 28px -6px ${accent}55`,
      }}
    >
      {icon === "dollar" && (
        <DollarSign className="size-6 text-white" strokeWidth={2.5} />
      )}
      {icon === "ai" && (
        <span className="flex items-center gap-0.5 text-base font-bold text-white">
          Ai
          <Sparkles className="size-3.5" strokeWidth={2.5} />
        </span>
      )}
      {icon === "smile" && (
        <Smile className="size-6 text-white" strokeWidth={2.5} />
      )}
      {icon === "book" && (
        <BookOpen className="size-6 text-white" strokeWidth={2.5} />
      )}
    </div>
  );
}

export function WhyViniyogSection() {
  return (
    <section id="why-viniyog" className={cn("bg-transparent", sectionStyles.padding)}>
      <div className={sectionStyles.container}>
        {/* Header */}
        <header className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:text-[2.5rem] lg:leading-[1.2]">
            {whyViniyogContent.heading}
          </h2>
          <p
            className={cn(
              sectionStyles.headerSubtitle,
              "text-base text-[#6B7280] sm:text-lg"
            )}
          >
            {whyViniyogContent.subheadingPrefix}
            <span className="font-semibold" style={{ color: BRAND_PINK }}>
              {whyViniyogContent.subheadingHighlight}
            </span>
          </p>
        </header>

        {/* 2×2 Cards */}
        <div
          className={cn(
            sectionStyles.contentTop,
            "grid gap-5 sm:grid-cols-2 sm:gap-6 lg:gap-8"
          )}
        >
          {whyViniyogContent.cards.map((card) => (
            <article
              key={card.title}
              className="flex min-h-[220px] flex-col rounded-3xl bg-[#F3F4F6] p-6 sm:p-8"
            >
              <FeatureIcon icon={card.icon} accent={card.accent} />

              <h3 className="mt-5 text-lg font-bold text-[#1F2937] sm:text-xl">
                {card.title}
              </h3>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                {card.description}
              </p>

              {/* Accent bar */}
              <div
                className="mt-6 h-1 w-14 rounded-full"
                style={{ backgroundColor: card.accent }}
                aria-hidden
              />
            </article>
          ))}
        </div>

        {/* Badges row */}
        <ul
          className={cn(
            sectionStyles.contentTop,
            "flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          )}
        >
          {whyViniyogContent.badges.map((badge) => (
            <li key={badge.label}>
              <span className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-white px-5 py-2.5 text-sm font-medium text-[#374151] shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: badge.dot }}
                  aria-hidden
                />
                {badge.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
