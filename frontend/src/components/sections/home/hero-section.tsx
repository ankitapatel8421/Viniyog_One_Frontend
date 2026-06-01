import Image from "next/image";
import Link from "next/link";
import { Play, Rocket } from "lucide-react";

import { heroAssets, heroContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const BRAND_PINK = "#D12E6D";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-transparent py-14 sm:py-16 lg:py-20">
      {/* Pink-rose wash — left side */}
      <div
        className="pointer-events-none absolute -left-24 -top-24 size-[520px] rounded-full bg-[#F9A8D4]/35 blur-[110px]"
        aria-hidden
      />
      {/* Warm glow — behind phone */}
      <div
        className="pointer-events-none absolute -right-12 top-4 size-[380px] rounded-full bg-[#FDE68A]/20 blur-[90px]"
        aria-hidden
      />

      <div className={cn("relative flex min-h-[420px] items-center gap-0", sectionStyles.container)}>

        {/* ── 65% — all content centered ── */}
        <div className="flex w-[65%] shrink-0 flex-col items-center justify-center gap-4 pr-8 text-center">

          {/* Badge — light purple bg, black text */}
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EDE9FE] px-4 py-1.5 text-sm font-semibold text-black">
            <Rocket className="size-4 shrink-0 text-[#7C3AED]" aria-hidden />
            {heroContent.badge}
          </div>

          {/* Headline — each word on its own line */}
          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#1A1A1A] sm:text-5xl lg:text-[3.2rem]">
            Invest Smarter,<br />Grow Faster
          </h1>

          {/* Subheadline — single line, smaller size */}
          <p className="text-sm leading-relaxed text-[#6B7280] sm:text-base">
            {heroContent.subheadline}
          </p>

          {/* CTAs — both on one line, centered */}
          <div className="flex items-center justify-center gap-3">
            <Link
              href={heroContent.primaryCta.href}
              className="inline-flex h-11 items-center gap-2 rounded-xl px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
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
              className="group inline-flex h-11 items-center gap-2 rounded-xl border-2 border-[#D12E6D] px-6 text-sm font-semibold text-[#D12E6D] transition-all hover:text-white"
              style={{ "--hover-bg": BRAND_PINK } as React.CSSProperties}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = BRAND_PINK)}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <span className="flex size-5 items-center justify-center rounded-full border border-[#D12E6D] transition-colors group-hover:border-white">
                <Play className="size-2.5 fill-[#D12E6D] text-[#D12E6D] transition-colors group-hover:fill-white group-hover:text-white" aria-hidden />
              </span>
              {heroContent.secondaryCta.label}
            </Link>
          </div>

          {/* Trust items — green filled circle with white tick */}
          <ul className="flex items-center justify-center gap-5">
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

        {/* ── 35% — phone ── */}
        <div className="flex w-[35%] shrink-0 items-center justify-center">
          <Image
            src={heroAssets.phone}
            alt="Viniyog ONE app on mobile"
            width={260}
            height={520}
            className="h-auto w-full max-w-[240px] drop-shadow-2xl"
            priority
          />
        </div>

      </div>
    </section>
  );
}
