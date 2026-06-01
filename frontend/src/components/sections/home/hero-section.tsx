import Image from "next/image";
import Link from "next/link";
import { Play, Rocket } from "lucide-react";

import { heroAssets, heroContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const BRAND_PINK = "#D12E6D";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-transparent py-10 sm:py-14 lg:py-20">
      {/* Soft pink glow around text — clipped to section, no bleed into header */}
      <div
        className="pointer-events-none absolute left-0 top-[15%] size-[380px] rounded-full bg-[#F9A8D4]/25 blur-[110px] sm:size-[480px]"
        aria-hidden
      />
      {/* Warm right glow */}
      <div
        className="pointer-events-none absolute -right-12 top-[20%] size-[280px] rounded-full bg-[#FDE68A]/15 blur-[90px] sm:size-[360px]"
        aria-hidden
      />

      <div className={cn("relative", sectionStyles.container)}>
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-stretch lg:gap-0">

          {/* ── Content: 65% left column, spreads to match phone height ── */}
          <div className="flex w-full flex-col items-center text-center lg:w-[65%] lg:items-center lg:justify-center lg:gap-4">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EDE9FE] px-4 py-1.5 text-sm font-semibold text-black">
              <Rocket className="size-4 shrink-0 text-[#7C3AED]" aria-hidden />
              {heroContent.badge}
            </div>

            {/* Headline */}
            <h1 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight text-[#2D2D2D] sm:text-4xl md:text-5xl lg:mt-0 lg:text-[3.2rem]">
              Invest Smarter,<br />Grow Faster
            </h1>

            {/* Subheadline */}
            <p className="mt-4 w-full text-sm leading-relaxed text-[#6B7280] sm:text-base lg:mt-0 lg:text-[1rem]">
              {heroContent.subheadline}
            </p>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:mt-0">
              <Link
                href={heroContent.primaryCta.href}
                className="inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:px-6"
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
                className="group inline-flex h-11 items-center gap-2 rounded-xl border-2 border-[#D12E6D] bg-transparent px-5 text-sm font-semibold text-[#D12E6D] transition-all hover:bg-[#D12E6D] hover:text-white sm:px-6"
              >
                <span className="flex size-5 items-center justify-center rounded-full border border-[#D12E6D] transition-colors group-hover:border-white">
                  <Play className="size-2.5 fill-[#D12E6D] text-[#D12E6D] transition-colors group-hover:fill-white group-hover:text-white" aria-hidden />
                </span>
                {heroContent.secondaryCta.label}
              </Link>
            </div>

            {/* Trust items */}
            <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:mt-0">
              {heroContent.trustItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-sm font-medium text-[#374151]"
                >
                  <span
                    className="flex size-4 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "#22C55E" }}
                    aria-hidden
                  >
                    <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                      <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Phone: 35% right column, fills the same height as content ── */}
          <div className="hidden w-full items-center justify-center lg:flex lg:w-[35%]">
            <Image
              src={heroAssets.phone}
              alt="Viniyog ONE app on mobile"
              width={260}
              height={520}
              className="h-full max-h-[420px] w-auto object-contain drop-shadow-2xl"
              priority
            />
          </div>

        </div>
      </div>
    </section>
  );
}
