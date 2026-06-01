import Image from "next/image";
import { CircleCheck } from "lucide-react";

import { whyViniyogExistsContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

export function WhyViniyogExistsSection() {
  return (
    <section
      id="why-viniyog-exists"
      className={cn("bg-transparent", sectionStyles.padding)}
    >
      <div className={sectionStyles.container}>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left — text */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
              {whyViniyogExistsContent.heading}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#111827] sm:text-lg">
              {whyViniyogExistsContent.intro}
            </p>

            <ul className="mt-5 space-y-3">
              {whyViniyogExistsContent.checklist.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CircleCheck
                    className="size-5 shrink-0 text-[#22C55E]"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                  <span className="text-base font-medium text-[#111827] sm:text-lg">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-base leading-relaxed text-[#111827] sm:text-lg">
              {whyViniyogExistsContent.closing}
            </p>
          </div>

          {/* Right — illustration */}
          <div className="relative flex justify-center lg:justify-end">
            <Image
              src={whyViniyogExistsContent.illustration}
              alt="Viniyog mission illustration"
              width={480}
              height={400}
              className="h-auto w-full max-w-[420px] object-contain lg:max-w-[480px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
