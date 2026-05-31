import Image from "next/image";
import Link from "next/link";
import { CircleCheck, Play, Rocket, Send } from "lucide-react";

import { heroAssets, heroContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const BRAND_PINK = "#D12E6D";

export function HeroSection() {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-[#F8F9FB]",
        sectionStyles.padding
      )}
    >
      <div
        className="pointer-events-none absolute -left-32 -top-32 size-[420px] rounded-full bg-[#E879F9]/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 top-0 size-[380px] rounded-full bg-[#FCD34D]/30 blur-3xl"
        aria-hidden
      />

      <div
        className={cn(
          "relative grid items-center gap-12 lg:grid-cols-2 lg:gap-8",
          sectionStyles.container
        )}
      >
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-1.5 text-sm font-medium text-purple-700">
            <Rocket className="size-4 shrink-0 text-purple-600" aria-hidden />
            {heroContent.badge}
          </div>

          <h1 className="mt-6 max-w-xl text-4xl font-bold leading-tight tracking-tight text-[#1F2937] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
            {heroContent.headline}
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#6B7280] sm:text-lg">
            {heroContent.subheadline}
          </p>

          <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href={heroContent.primaryCta.href}
              className={cn(
                "inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:text-base",
                "shadow-[0_8px_28px_rgba(209,46,109,0.35)]"
              )}
              style={{ backgroundColor: BRAND_PINK }}
            >
              <Send className="size-4 shrink-0" aria-hidden />
              {heroContent.primaryCta.label}
            </Link>

            <Link
              href={heroContent.secondaryCta.href}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-[#F3F4F6] px-6 text-sm font-semibold text-[#1F2937] transition-colors hover:bg-gray-200 sm:text-base"
            >
              <span className="flex size-6 items-center justify-center rounded-full border border-[#1F2937]">
                <Play
                  className="size-3 fill-[#1F2937] text-[#1F2937]"
                  aria-hidden
                />
              </span>
              {heroContent.secondaryCta.label}
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:justify-start">
            {heroContent.trustItems.map((item) => (
              <li
                key={item}
                className="flex items-center gap-1.5 text-sm font-medium text-[#374151]"
              >
                <CircleCheck
                  className="size-4 shrink-0 text-[#22C55E]"
                  strokeWidth={2.5}
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto flex w-full max-w-[320px] justify-center lg:max-w-none lg:justify-end">
          <div
            className="pointer-events-none absolute -right-8 top-1/4 size-48 rounded-full bg-[#FDE68A]/40 blur-3xl"
            aria-hidden
          />
          <Image
            src={heroAssets.phone}
            alt="Viniyog ONE app preview on mobile"
            width={320}
            height={640}
            className="relative z-10 h-auto w-[260px] drop-shadow-2xl sm:w-[300px] lg:w-[320px]"
            priority
          />
        </div>
      </div>
    </section>
  );
}
