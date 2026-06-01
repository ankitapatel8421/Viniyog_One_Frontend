import Image from "next/image";
import Link from "next/link";
import { Bookmark, Play } from "lucide-react";

import { founderMessageContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

function SocialIcon({
  icon,
}: {
  icon: (typeof founderMessageContent.socials)[number]["icon"];
}) {
  if (icon === "linkedin") {
    return (
      <span className="flex size-8 items-center justify-center rounded bg-[#0A66C2] text-xs font-bold text-white">
        in
      </span>
    );
  }
  if (icon === "x") {
    return (
      <span className="flex size-8 items-center justify-center text-lg font-bold text-[#111827]">
        𝕏
      </span>
    );
  }
  return (
    <span className="flex size-8 items-center justify-center rounded bg-[#F97316] text-white">
      <Bookmark className="size-4 fill-white" strokeWidth={0} />
    </span>
  );
}

export function FoundersMessageSection() {
  const { videoThumbnail, videoHref, videoLabel } = founderMessageContent;

  return (
    <section id="founder-message" className={cn("bg-transparent", sectionStyles.padding)}>
      <div className={sectionStyles.container}>
        <div className="rounded-3xl border border-gray-200/80 bg-[#F3F4F6] p-6 sm:p-8 lg:p-10">
          <div className="grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
            {/* Left — video + founder info */}
            <div className="flex flex-col">
              <Link
                href={videoHref}
                className="group flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl bg-[#EDE9FE] transition-opacity hover:opacity-95 sm:max-w-md lg:max-w-none"
              >
                {videoThumbnail ? (
                  <div className="relative size-full overflow-hidden rounded-2xl">
                    <Image
                      src={videoThumbnail}
                      alt={videoLabel}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20">
                      <span className="flex size-14 items-center justify-center rounded-full bg-[#D12E6D] shadow-lg">
                        <Play
                          className="ml-1 size-6 fill-white text-white"
                          aria-hidden
                        />
                      </span>
                      <span className="mt-3 text-sm font-medium text-[#1E3A8A]">
                        {videoLabel}
                      </span>
                    </div>
                  </div>
                ) : (
                  <>
                    <span className="flex size-14 items-center justify-center rounded-full bg-[#D12E6D] shadow-lg transition-transform group-hover:scale-105">
                      <Play
                        className="ml-1 size-6 fill-white text-white"
                        aria-hidden
                      />
                    </span>
                    <span className="mt-3 text-sm font-medium text-[#1E3A8A]">
                      {videoLabel}
                    </span>
                  </>
                )}
              </Link>

              <div className="mt-6">
                <p className="text-lg font-bold text-[#111827]">
                  {founderMessageContent.name}
                </p>
                <p className="text-base text-[#111827]">
                  {founderMessageContent.title}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-3">
                {founderMessageContent.socials.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="transition-opacity hover:opacity-80"
                  >
                    <SocialIcon icon={social.icon} />
                  </Link>
                ))}
              </div>
            </div>

            {/* Right — message */}
            <div className="flex flex-col justify-between lg:min-h-[280px]">
              <div>
                <h2 className="text-2xl font-bold leading-snug tracking-tight text-[#111827] sm:text-3xl lg:text-[2rem] lg:leading-[1.25]">
                  {founderMessageContent.headline}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#4B5563] sm:text-lg">
                  {founderMessageContent.mission}
                </p>
              </div>

              <div className="mt-8 space-y-1 lg:mt-10">
                {founderMessageContent.taglines.map((line) => (
                  <p
                    key={line}
                    className="text-base font-bold text-[#111827] sm:text-lg"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
