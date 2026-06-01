"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Briefcase,
  Download,
  GraduationCap,
  Home,
  Menu,
  PieChart,
  User,
  UserCircle,
  X,
  type LucideIcon,
} from "lucide-react";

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

function NavLink({
  item,
  active,
  onClick,
}: {
  item: (typeof headerNavItems)[number];
  active: boolean;
  onClick?: () => void;
}) {
  const Icon = iconMap[item.icon];
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={cn(
        "inline-flex shrink-0 items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors",
        active
          ? "text-white"
          : "border border-purple-100 bg-white/60 hover:bg-white/90"
      )}
      style={active ? { backgroundColor: BRAND, color: "#ffffff" } : { color: BRAND }}
    >
      <Icon className="size-4 shrink-0" strokeWidth={2} aria-hidden />
      {item.label}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-transparent">
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-[72px] items-center justify-between">
          {/* Logo */}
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

          {/* Desktop nav — centred */}
          <nav
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 lg:flex"
            aria-label="Main navigation"
          >
            {headerNavItems.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                active={isActivePath(pathname, item.href)}
              />
            ))}
          </nav>

          {/* Right side */}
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

            {/* Hamburger — mobile only */}
            <button
              type="button"
              className="flex size-9 items-center justify-center rounded-md transition-colors hover:bg-white/50 lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen
                ? <X className="size-5 text-gray-700" strokeWidth={2} />
                : <Menu className="size-5 text-gray-700" strokeWidth={2} />
              }
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileOpen && (
          <nav
            className="border-t border-purple-100/60 pb-4 pt-3 lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-2">
              {headerNavItems.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  active={isActivePath(pathname, item.href)}
                  onClick={() => setMobileOpen(false)}
                />
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
