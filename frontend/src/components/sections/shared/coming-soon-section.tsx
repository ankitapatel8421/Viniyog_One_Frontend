import Link from "next/link";

import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const BRAND_PINK = "#D12E6D";

type ComingSoonSectionProps = {
  title: string;
  description?: string;
};

export function ComingSoonSection({
  title,
  description = "We're working on this page. Check back soon!",
}: ComingSoonSectionProps) {
  return (
    <section
      className={cn(
        "flex flex-1 flex-col items-center justify-center bg-white",
        sectionStyles.padding
      )}
    >
      <div className={cn(sectionStyles.container, "max-w-lg text-center")}>
        <p
          className="text-sm font-semibold uppercase tracking-wide"
          style={{ color: BRAND_PINK }}
        >
          Coming soon
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#6B7280] sm:text-lg">
          {description}
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center justify-center rounded-lg px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: BRAND_PINK }}
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
