import Link from "next/link";
import { Play, Shield } from "lucide-react";

import { finalCtaContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

export function FinalCtaSection() {
  return (
    <section
      id="final-cta"
      className={cn(sectionStyles.padding)}
      style={{ background: "linear-gradient(135deg, #7C3AED 0%, #CF2B70 100%)" }}
    >
      <div className={cn(sectionStyles.container, "text-center")}>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
          {finalCtaContent.heading}
        </h2>

        <p
          className={cn(
            sectionStyles.headerSubtitle,
            "mx-auto max-w-2xl text-base text-white/80 sm:text-lg"
          )}
        >
          {finalCtaContent.subheading}
        </p>

        <div className={cn(sectionStyles.contentTop, "flex flex-col items-center")}>
          <Link
            href={finalCtaContent.cta.href}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-8 text-sm font-bold text-[#CF2B70] transition-opacity hover:opacity-90 sm:text-base"
            style={{ boxShadow: "0 8px 28px rgba(0,0,0,0.20)" }}
          >
            <Play className="size-4 shrink-0 fill-white" aria-hidden />
            {finalCtaContent.cta.label}
          </Link>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-sm text-white/60">
            <Shield className="size-4 shrink-0" strokeWidth={2} aria-hidden />
            {finalCtaContent.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
