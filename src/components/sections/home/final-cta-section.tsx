import Link from "next/link";
import { Play, Shield } from "lucide-react";

import { finalCtaContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const BRAND_PINK = "#D12E6D";

export function FinalCtaSection() {
  return (
    <section
      id="final-cta"
      className={cn("bg-[#F3F4F6]", sectionStyles.padding)}
    >
      <div className={cn(sectionStyles.container, "text-center")}>
        <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
          {finalCtaContent.heading}
        </h2>

        <p
          className={cn(
            sectionStyles.headerSubtitle,
            "mx-auto max-w-2xl text-base text-[#6B7280] sm:text-lg"
          )}
        >
          {finalCtaContent.subheading}
        </p>

        <div className={cn(sectionStyles.contentTop, "flex flex-col items-center")}>
          <Link
            href={finalCtaContent.cta.href}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl px-8 text-sm font-bold text-white transition-opacity hover:opacity-90 sm:text-base"
            style={{
              backgroundColor: BRAND_PINK,
              boxShadow: "0 8px 28px rgba(209, 46, 109, 0.35)",
            }}
          >
            <Play className="size-4 shrink-0 fill-white" aria-hidden />
            {finalCtaContent.cta.label}
          </Link>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-sm text-[#9CA3AF]">
            <Shield className="size-4 shrink-0" strokeWidth={2} aria-hidden />
            {finalCtaContent.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
