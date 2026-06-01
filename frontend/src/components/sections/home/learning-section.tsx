import Link from "next/link";
import { Check, Flame, GraduationCap, MessageCircle, User } from "lucide-react";

import { learningSectionContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const BRAND_PINK = "#D12E6D";

type StatItem = (typeof learningSectionContent.stats)[number];

function StatIcon({ icon, color }: { icon: StatItem["icon"]; color: string }) {
  if (icon === "flame") {
    return <Flame className="size-9" style={{ color }} fill={color} strokeWidth={1.5} />;
  }
  if (icon === "questions") {
    return (
      <span className="relative inline-flex size-10 items-center justify-center">
        <User className="absolute -left-0.5 size-8" style={{ color }} strokeWidth={2} />
        <MessageCircle
          className="absolute -right-0.5 bottom-0 size-5"
          style={{ color }}
          strokeWidth={2}
        />
      </span>
    );
  }
  return (
    <span
      className="flex size-9 items-center justify-center rounded-full"
      style={{ backgroundColor: `${color}18` }}
    >
      <Check className="size-6" style={{ color }} strokeWidth={2.5} />
    </span>
  );
}

export function LearningSection() {
  return (
    <section id="learning" className={cn("bg-transparent", sectionStyles.padding)}>
      <div className={sectionStyles.container}>
        {/* Header */}
        <header className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
            {learningSectionContent.heading}
          </h2>
          <p
            className={cn(
              sectionStyles.headerSubtitle,
              "text-base text-[#6B7280] sm:text-lg"
            )}
          >
            {learningSectionContent.subheading}
          </p>
        </header>

        {/* Stat cards */}
        <div
          className={cn(
            sectionStyles.contentTop,
            "mx-auto grid max-w-4xl gap-5 sm:grid-cols-3 sm:gap-6"
          )}
        >
          {learningSectionContent.stats.map((stat) => (
            <article
              key={stat.label}
              className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white px-6 py-8 text-center shadow-[0_2px_20px_rgba(0,0,0,0.05)]"
            >
              <StatIcon icon={stat.icon} color={stat.iconColor} />
              <p className="mt-4 text-3xl font-extrabold text-[#111827]">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-[#6B7280] sm:text-base">
                {stat.label}
              </p>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className={cn(sectionStyles.contentTop, "flex justify-center")}>
          <Link
            href={learningSectionContent.cta.href}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg px-8 text-sm font-bold text-white transition-opacity hover:opacity-90 sm:text-base"
            style={{
              backgroundColor: BRAND_PINK,
              boxShadow: "0 8px 28px rgba(209, 46, 109, 0.35)",
            }}
          >
            <GraduationCap className="size-5 shrink-0" aria-hidden />
            {learningSectionContent.cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
