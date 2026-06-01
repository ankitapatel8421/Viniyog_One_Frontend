"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Download,
  GraduationCap,
  Home,
  PieChart,
  User,
  UserCircle,
  type LucideIcon,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { headerAssets, headerNavItems } from "@/config/site";
import { cn } from "@/lib/utils";

const BRAND = "#C2185B";

const iconMap: Record<(typeof headerNavItems)[number]["icon"], LucideIcon> = {
  home: Home,
  about: UserCircle,
  portfolio: PieChart,
  education: GraduationCap,
  career: Briefcase,
  download: Download,
};

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav
      className="flex items-center gap-2 overflow-x-auto scrollbar-none"
      aria-label="Main navigation"
    >
      {headerNavItems.map((item) => {
        const active = isActivePath(pathname, item.href);
        const Icon = iconMap[item.icon];

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors",
              active
                ? "text-white"
                : "border border-gray-200 bg-white hover:bg-gray-50"
            )}
            style={
              active
                ? { backgroundColor: BRAND, color: "#ffffff" }
                : { color: BRAND }
            }
          >
            <Icon className="size-4 shrink-0" strokeWidth={2} aria-hidden />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-[72px] items-center justify-between">
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src={headerAssets.logo}
              alt="ViniyogOne logo"
              width={48}
              height={48}
              className="h-10 w-10 object-contain sm:h-12 sm:w-12"
              priority
            />
          </Link>

          <div className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
            <HeaderNav />
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <button
              type="button"
              className="flex size-9 items-center justify-center transition-opacity hover:opacity-80 sm:size-10"
              aria-label="Rewards"
            >
              <Image
                src={headerAssets.coin}
                alt=""
                width={32}
                height={32}
                className="size-7 object-contain sm:size-8"
              />
            </button>

            <button
              type="button"
              className="flex size-9 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200 sm:size-10"
              aria-label="Profile"
            >
              <User className="size-5 text-gray-600 sm:size-6" strokeWidth={1.8} />
            </button>

            <Avatar size="lg" className="size-9 after:border-0 sm:size-10">
              <AvatarImage
                src={headerAssets.profile}
                alt="Profile"
                className="object-cover"
              />
              <AvatarFallback className="bg-gray-200 text-gray-500">
                U
              </AvatarFallback>
            </Avatar>
          </div>
        </div>

        <div className="border-t border-gray-100 pb-3 lg:hidden">
          <HeaderNav />
        </div>
      </div>
    </header>
  );
}
