import Image from "next/image";
import Link from "next/link";
import { CircleCheck, Play, Rocket } from "lucide-react";

import { heroAssets, heroContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const BRAND_PINK = "#D12E6D";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20">
      {/* Pink-lavender wash — left side only, matches Figma */}
      <div
        className="pointer-events-none absolute -left-24 -top-24 size-[520px] rounded-full bg-[#F9A8D4]/30 blur-[110px]"
        aria-hidden
      />
      {/* Subtle warm glow — top right, behind phone */}
      <div
        className="pointer-events-none absolute -right-12 top-4 size-[380px] rounded-full bg-[#FDE68A]/20 blur-[90px]"
        aria-hidden
      />

      <div
        className={cn(
          "relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
          sectionStyles.container
        )}
      >
        {/* ── Left: content block ── */}
        <div className="flex flex-col items-start text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-1.5 text-sm font-medium text-purple-700">
            <Rocket className="size-4 shrink-0 text-purple-500" aria-hidden />
            {heroContent.badge}
          </div>

          {/* Headline */}
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#1A1A1A] sm:text-5xl lg:text-[3.2rem]">
            {heroContent.headline}
          </h1>

          {/* Subheadline */}
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#6B7280] sm:text-lg">
            {heroContent.subheadline}
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={heroContent.primaryCta.href}
              className="inline-flex h-11 items-center gap-2 rounded-xl px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:text-base"
              style={{
                backgroundColor: BRAND_PINK,
                boxShadow: "0 6px 22px rgba(209,46,109,0.30)",
              }}
            >
              <Play className="size-4 shrink-0 fill-white text-white" aria-hidden />
              {heroContent.primaryCta.label}
            </Link>

            <Link
              href={heroContent.secondaryCta.href}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 text-sm font-semibold text-[#1F2937] transition-colors hover:bg-gray-50 sm:text-base"
            >
              <span className="flex size-5 items-center justify-center rounded-full border border-[#1F2937]">
                <Play className="size-2.5 fill-[#1F2937] text-[#1F2937]" aria-hidden />
              </span>
              {heroContent.secondaryCta.label}
            </Link>
          </div>

          {/* Trust items */}
          <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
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

        {/* ── Right: phone mockup ── */}
        <div className="hidden items-center justify-end lg:flex">
          <Image
            src={heroAssets.phone}
            alt="Viniyog ONE app on mobile"
            width={260}
            height={520}
            className="h-auto w-[240px] drop-shadow-2xl xl:w-[260px]"
            priority
          />
        </div>
      </div>
    </section>
  );
}
