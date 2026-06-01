import Image from "next/image";

import { partnersMarquee } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

function PartnerLogo({
  name,
  image,
  bg,
  placeholder,
}: (typeof partnersMarquee)[number]) {
  return (
    <div
      className="flex size-[112px] shrink-0 items-center justify-center overflow-hidden rounded-full sm:size-[128px]"
      style={{ background: bg }}
      title={name}
    >
      {image ? (
        <Image
          src={image}
          alt={name}
          width={96}
          height={96}
          className="size-[88px] object-contain sm:size-[104px]"
        />
      ) : (
        <span className="px-2 text-center text-xs font-semibold leading-tight text-white sm:text-sm">
          {placeholder}
        </span>
      )}
    </div>
  );
}

export function PartnersMarqueeSection() {
  const track = [...partnersMarquee, ...partnersMarquee];

  return (
    <section
      className={cn("bg-transparent", sectionStyles.padding)}
      aria-label="Partner brands"
    >
      <div className="relative overflow-hidden">
        <div className="flex w-max animate-partners-marquee gap-10 px-4 motion-reduce:animate-none sm:gap-12 sm:px-6">
          {track.map((partner, index) => (
            <PartnerLogo key={`${partner.name}-${index}`} {...partner} />
          ))}
        </div>
      </div>
    </section>
  );
}
