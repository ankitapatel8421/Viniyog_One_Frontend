import Image from "next/image";
import Link from "next/link";
import { CircleCheck, Play, Rocket } from "lucide-react";

import { heroAssets, heroContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const BRAND_PINK = "#D12E6D";

export function HeroSection() {
  return (
    <section className="relative min-h-[480px] overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
      {/* Gradient blobs */}
      <div
        className="pointer-events-none absolute -left-16 -top-16 size-[440px] rounded-full bg-[#F0ABFC]/25 blur-[90px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-10 top-0 size-[400px] rounded-full bg-[#FDE68A]/30 blur-[90px]"
        aria-hidden
      />

      <div
        className={cn(
          "relative flex min-h-[400px] items-center gap-8 lg:grid lg:grid-cols-[1fr_auto] lg:gap-12",
          sectionStyles.container
        )}
      >
        {/* ── Left: badge + headline + sub + CTAs + trust ── */}
        <div className="flex flex-col items-center justify-center text-center lg:items-start lg:text-left">
          {/* Badge + headline group — Figma: Vertical, Fill, Hug 124px */}
          <div className="flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 self-center rounded-full border border-purple-200 bg-purple-50 px-4 py-1.5 text-sm font-medium text-purple-700 lg:self-start">
              <Rocket className="size-4 shrink-0 text-purple-500" aria-hidden />
              {heroContent.badge}
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#1F2937] sm:text-5xl lg:text-[3rem] lg:leading-[1.1]">
              {heroContent.headline}
            </h1>
          </div>

          {/* Subheadline */}
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#6B7280] sm:text-lg">
            {heroContent.subheadline}
          </p>

          {/* CTAs */}
          <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href={heroContent.primaryCta.href}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{
                backgroundColor: BRAND_PINK,
                boxShadow: "0 8px 24px rgba(209,46,109,0.32)",
              }}
            >
              <Play className="size-4 shrink-0 fill-white text-white" aria-hidden />
              {heroContent.primaryCta.label}
            </Link>

            <Link
              href={heroContent.secondaryCta.href}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-[#F3F4F6] px-6 text-sm font-semibold text-[#1F2937] transition-colors hover:bg-gray-200"
            >
              <span className="flex size-5 items-center justify-center rounded-full border border-[#1F2937]">
                <Play className="size-2.5 fill-[#1F2937] text-[#1F2937]" aria-hidden />
              </span>
              {heroContent.secondaryCta.label}
            </Link>
          </div>

          {/* Trust items */}
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-start">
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

        {/* ── Right: phone — smaller & clean ── */}
        <div className="hidden shrink-0 lg:flex lg:items-center lg:justify-end">
          <Image
            src={heroAssets.phone}
            alt="Viniyog ONE app on mobile"
            width={220}
            height={440}
            className="h-auto w-[200px] drop-shadow-xl"
            priority
          />
        </div>
      </div>
    </section>
  );
}
