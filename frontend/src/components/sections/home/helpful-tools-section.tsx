import Link from "next/link";
import { ArrowRight, LineChart, TrendingUp } from "lucide-react";

import { helpfulToolsContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const CTA_PINK = "#D12E6D";

type ToolItem = (typeof helpfulToolsContent.tools)[number];

function ToolIcon({ tool }: { tool: ToolItem }) {
  const base = "flex size-12 items-center justify-center rounded-xl";

  if (tool.icon === "sip") {
    return (
      <div className={base} style={{ backgroundColor: tool.iconBg }}>
        <span className="text-sm font-extrabold" style={{ color: tool.iconColor }}>
          SIP
        </span>
      </div>
    );
  }

  if (tool.icon === "fd") {
    return (
      <div className={base} style={{ backgroundColor: tool.iconBg }}>
        <LineChart className="size-6" style={{ color: tool.iconColor }} strokeWidth={2} />
      </div>
    );
  }

  return (
    <div className={base} style={{ backgroundColor: tool.iconBg }}>
      <TrendingUp className="size-6" style={{ color: tool.iconColor }} strokeWidth={2} />
    </div>
  );
}

export function HelpfulToolsSection() {
  return (
    <section id="tools" className={cn("bg-transparent", sectionStyles.padding)}>
      <div className={sectionStyles.container}>
        <div className="rounded-3xl border border-gray-200/60 bg-[#F3F4F6] px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          {/* Header */}
          <header className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#111827] sm:text-4xl">
              {helpfulToolsContent.headingLine1}
              <br />
              {helpfulToolsContent.headingLine2}
            </h2>
            <p
              className={cn(
                sectionStyles.headerSubtitle,
                "text-base text-[#4B5563] sm:text-lg"
              )}
            >
              {helpfulToolsContent.subheading}
            </p>
          </header>

          {/* Tool cards */}
          <div
            className={cn(
              sectionStyles.contentTop,
              "grid gap-10 sm:grid-cols-3 sm:gap-8"
            )}
          >
            {helpfulToolsContent.tools.map((tool) => (
              <article key={tool.title} className="flex flex-col items-start">
                <ToolIcon tool={tool} />

                <h3 className="mt-4 text-lg font-bold text-[#111827]">
                  {tool.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                  {tool.description}
                </p>

                <Link
                  href={tool.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold transition-opacity hover:opacity-75 sm:text-base"
                  style={{ color: CTA_PINK }}
                >
                  {helpfulToolsContent.ctaLabel}
                  <ArrowRight className="size-4" strokeWidth={2.5} aria-hidden />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
