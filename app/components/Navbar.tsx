'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from '../contexts/ThemeContext';
import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { PieChart } from 'lucide-react';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, user, logout } = useAuth();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) => pathname === path;
  const activeNavLinkClass = 'bg-[#8F0177] text-white';
  const inactiveNavLinkClass = theme === 'dark'
    ? 'text-gray-300 hover:text-[#f4B042]'
    : 'text-gray-700 hover:text-[#f4B042]';

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-white/10 transition-all duration-300 ${isScrolled ? 'bg-[#0a0a0f]/20' : 'bg-[#1a1a2e]/95'}`} style={{ backdropFilter: 'blur(40px) saturate(180%)' }}>
      {/* Main Navigation */}
      <nav className="px-4 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/CompanyLogo1.png"
            alt="ViniyogOne"
            width={160}
            height={40}
            className="object-contain"
          />
        </Link>

        {/* Navigation Links - Desktop */}
        <div className="hidden md:flex items-center gap-1 xl:gap-2 flex-1 justify-center">
          <Link
            href="/"
            className={`px-3 xl:px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors text-sm xl:text-base ${isActive('/')
              ? activeNavLinkClass
              : inactiveNavLinkClass
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Home
          </Link>
          <Link
            href="/about"
            className={`px-3 xl:px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors text-sm xl:text-base ${isActive('/about')
              ? activeNavLinkClass
              : inactiveNavLinkClass
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            About
          </Link>
          <Link
            href="/education"
            className={`px-3 xl:px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors text-sm xl:text-base ${isActive('/education')
              ? activeNavLinkClass
              : inactiveNavLinkClass
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
            </svg>
            Education
          </Link>
          <Link
            href="/career"
            className={`px-3 xl:px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors text-sm xl:text-base ${isActive('/career')
              ? activeNavLinkClass
              : inactiveNavLinkClass
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Career
          </Link>
          <Link
            href="/download"
            className={`px-3 xl:px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors text-sm xl:text-base ${isActive('/download')
              ? activeNavLinkClass
              : inactiveNavLinkClass
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download
          </Link>
        </div>

        {/* Auth Buttons & Theme Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Auth Section */}
          {isAuthenticated ? (
            <>
              {/* User Name Display - Desktop */}
              <div className="hidden lg:flex items-center gap-2">
                <span className={`text-sm font-medium text-white`}>
                  Hi, {user?.firstName || 'User'}
                </span>
              </div>

              {/* Coins Display with Golden Coin Image - Click to show gamification bar */}
              <button
                onClick={() => window.dispatchEvent(new Event('toggleGamificationBar'))}
                className="hidden md:flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer bg-transparent border-none p-0"
                title="Click to view your progress"
              >
                <img src="/Golden coin.png" alt="Coins" className="w-8 h-8 object-contain" />
                <span className={`text-sm font-bold text-white`}>{user?.credits || 0}</span>
              </button>

              {/* Profile Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className={`w-10 h-10 rounded-full gradient-purple-pink flex items-center justify-center font-bold text-white hover:opacity-90 transition-opacity`}
                >
                  {user?.firstName?.charAt(0) || 'U'}
                </button>

                {isProfileDropdownOpen && (
                  <div className={`absolute right-0 mt-2 w-56 rounded-xl shadow-lg border overflow-hidden bg-gray-900 border-white/10`}>
                    <div className={`px-4 py-3 border-b border-white/10`}>
                      <p className={`text-sm font-bold text-white`}>{user?.firstName} {user?.lastName}</p>
                      <p className={`text-xs text-gray-400`}>{user?.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setIsProfileDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-3 text-left text-sm flex items-center gap-3 transition-colors text-red-400 hover:bg-white/5`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Desktop Auth Buttons */}
              <Link href="/login" className="hidden md:block px-4 lg:px-6 py-2 lg:py-2.5 rounded-2xl gradient-purple-pink text-white font-medium hover:opacity-90 transition-opacity text-sm lg:text-base">
                Log in
              </Link>
              <Link href="/signup" className={`hidden md:block px-4 lg:px-6 py-2 lg:py-2.5 rounded-2xl border font-medium transition-colors text-sm lg:text-base border-white/20 text-white hover:bg-white/10`}>
                Sign up
              </Link>
            </>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors bg-white/5 hover:bg-white/10`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className={`w-5 h-5 text-white`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className={`w-5 h-5 text-white`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={`md:hidden border-t bg-[#0a0a0f]/98 border-white/10`}>
          <div className="px-4 py-4 space-y-2">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/') ? activeNavLinkClass : inactiveNavLinkClass}`}
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/about') ? activeNavLinkClass : inactiveNavLinkClass}`}
            >
              About
            </Link>
            <Link
              href="/education"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/education') ? activeNavLinkClass : inactiveNavLinkClass}`}
            >
              Education
            </Link>
            <Link
              href="/career"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/career') ? activeNavLinkClass : inactiveNavLinkClass}`}
            >
              Career
            </Link>
            <Link
              href="/download"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg font-medium transition-colors ${isActive('/download') ? activeNavLinkClass : inactiveNavLinkClass}`}
            >
              Download
            </Link>

            {/* Mobile Auth Buttons / Profile */}
            {isAuthenticated ? (
              <div className="pt-4 border-t border-white/10">
                <div className={`px-4 py-3 rounded-lg bg-gray-800`}>
                  <p className={`text-sm font-bold mb-1 text-white`}>{user?.firstName} {user?.lastName}</p>
                  <p className={`text-xs mb-3 text-gray-400`}>{user?.email}</p>
                  <div className="flex gap-2 mb-3 items-center justify-center">
                    <img src="/Golden coin.png" alt="Coins" className="w-6 h-6 object-contain" />
                    <span className={`text-sm font-bold text-white`}>{user?.credits || 0} Coins</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full mt-2 px-4 py-3 rounded-lg text-center flex items-center justify-center gap-2 transition-colors text-red-400 hover:bg-red-500/10`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Logout
                </button>
              </div>
            ) : (
              <div className="pt-4 space-y-2 border-t border-white/10">
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-2xl gradient-purple-pink text-white font-medium text-center border border-white"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-2xl border font-medium text-center border-white/20 text-white`}
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
