import Image from "next/image";
import Link from "next/link";
import { Bookmark, Send } from "lucide-react";

import { footerContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

type SocialIconKey = (typeof footerContent.socials)[number]["icon"];

function SocialIcon({ icon }: { icon: SocialIconKey }) {
  switch (icon) {
    case "linkedin":
      return <span className="text-xs font-bold text-white">in</span>;
    case "x":
      return <span className="text-sm font-bold leading-none text-white">𝕏</span>;
    case "telegram":
      return <Send className="size-4 text-white" />;
    case "facebook":
      return <span className="text-sm font-bold text-white">f</span>;
    case "instagram":
      return <span className="text-xs font-bold text-white">◎</span>;
    case "reddit":
      return <span className="text-xs font-bold text-white">r/</span>;
    case "bookmark":
      return <Bookmark className="size-4 fill-white text-white" strokeWidth={0} />;
    case "discord":
      return <span className="text-xs font-bold text-white">D</span>;
    default:
      return null;
  }
}

function FooterNav() {
  return (
    <>
      {footerContent.columns.map((column) => (
        <div key={column.title}>
          <h3 className="text-sm font-bold text-[#111827]">{column.title}</h3>
          <ul className="mt-4 space-y-3">
            {column.links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-[#6B7280] transition-colors hover:text-[#111827]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className={cn(sectionStyles.container, "py-10 sm:py-12 lg:py-14")}>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)] lg:gap-8 xl:gap-12">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-start gap-2.5">
              <Image
                src={footerContent.logo}
                alt={`${footerContent.brandLine1} ${footerContent.brandLine2}`}
                width={44}
                height={44}
                className="size-11 shrink-0 object-contain"
              />
              <div className="flex flex-col leading-none">
                <span className="text-xl font-bold tracking-tight text-[#111827]">
                  {footerContent.brandLine1}
                </span>
                <span className="mt-0.5 self-end text-sm font-bold text-[#111827]">
                  {footerContent.brandLine2}
                </span>
              </div>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-[#6B7280]">
              {footerContent.description}
            </p>

            <div className="mt-5 flex flex-nowrap items-center gap-1">
              {footerContent.socials.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-7 shrink-0 items-center justify-center rounded-md transition-opacity hover:opacity-85 sm:size-8"
                  style={{ backgroundColor: social.color }}
                >
                  <SocialIcon icon={social.icon} />
                </Link>
              ))}
            </div>
          </div>

          <FooterNav />
        </div>

        <p className="mt-10 border-t border-gray-100 pt-6 text-center text-xs tracking-wide text-[#9CA3AF] uppercase sm:mt-12">
          {footerContent.copyright}
        </p>
      </div>
    </footer>
  );
}
