'use client';

import React from 'react';
import Image from 'next/image';
import { useTheme } from '../contexts/ThemeContext';
import Link from 'next/link';

// Helper component for social icons to ensure consistency
const SocialLink = ({ href, children, bgColor }: { href: string, children: React.ReactNode, bgColor: string }) => (
  <a
    href={href}
    className={`w-7 h-7 ${bgColor} rounded-md flex items-center justify-center hover:opacity-80 transition-opacity flex-shrink-0`}
    target="_blank"
    rel="noopener noreferrer"
  >
    {children}
  </a>
);

export default function Footer() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <footer className={`py-12 px-6 ${isDark ? 'bg-[#0a0a14] border-white/5' : 'bg-white border-gray-200'} border-t`}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">

          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="mb-6 inline-block">
              <Image
                src="/CompanyLogo1.png"
                alt="ViniyogOne"
                width={160}
                height={40}
                className="object-contain"
              />
            </Link>
            <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              India&apos;s AI Investing Companion.<br />
              Built for the young, the curious,<br />
              and the financially fearless.
            </p>

            {/* Social Icons Container - CLEANED AND FIXED */}
            <div className="flex flex-row items-center gap-2">
              {/* LinkedIn */}
              <SocialLink href="https://www.linkedin.com/company/viniyog-one/" bgColor="bg-[#0077b5]">
                <Image src="/skill-icons_linkedin.png" alt="LinkedIn" width={20} height={20} className="object-contain" />
              </SocialLink>

              {/* X (Twitter) */}
              <SocialLink href="https://x.com/viniyog_one?t=GLJOc-veC8YLKi71qaOGIw&s=09" bgColor="bg-black">
                <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </SocialLink>

              <SocialLink href="https://discord.com/invite/vz2Kat9n" bgColor="bg-[#5865F2]">
                <Image src="/skill-icons_discord.png" alt="Discord" width={20} height={20} className="object-contain" />
              </SocialLink>

              {/* Reddit */}
              <SocialLink href="https://www.reddit.com/r/TrustInFinance/" bgColor="bg-[#FF4500]">
                <Image src="/logos_reddit-icon.png" alt="Reddit" width={20} height={20} className="object-contain" />
              </SocialLink>

              {/* Telegram */}
              <SocialLink href="https://t.me/viniyog_one" bgColor="bg-[#229ED9]">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z" /></svg>
              </SocialLink>

              {/* Substack */}
              <SocialLink href="https://viniyogone.substack.com/" bgColor="bg-[#FF6719]">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M22.539 8.242H1.46V5.406h21.078v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.078V0z" /></svg>
              </SocialLink>
              {/* Facebook */}
              <SocialLink href="https://www.facebook.com/viniyog.one?mibextid=LQQJ4d" bgColor="bg-[#1877F2]">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              </SocialLink>

              {/* Instagram */}
              <SocialLink href="https://www.instagram.com/viniyog.one" bgColor="bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
              </SocialLink>
            </div>
          </div>

          {/* Product Column */}
          <div className="lg:col-span-2">
            <h3 className={`font-semibold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Product</h3>
            <ul className={`space-y-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              <li><Link href="/viniyogai" className="hover:text-blue-500 transition-colors">Viniyog AI v1.2 alpha</Link></li>
              <li><Link href="/viniyogai" className="hover:text-blue-500 transition-colors">SIP Calculator</Link></li>
              <li><Link href="/viniyogai" className="hover:text-blue-500 transition-colors">FD Calculator</Link></li>
              <li><Link href="/viniyogai" className="hover:text-blue-500 transition-colors">Inflation Tool</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h3 className={`font-semibold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Company</h3>
            <ul className={`space-y-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              <li><Link href="/about" className="hover:text-blue-500 transition-colors">About Us</Link></li>
              <li><Link href="/career" className="hover:text-blue-500 transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Blog</Link></li>
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Press</Link></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="lg:col-span-2">
            <h3 className={`font-semibold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Resources</h3>
            <ul className={`space-y-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Webinar</Link></li>
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Courses</Link></li>
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Portfolio Check</Link></li>
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Community</Link></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="lg:col-span-2">
            <h3 className={`font-semibold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Legal</h3>
            <ul className={`space-y-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Cookie Policy</Link></li>
              <li><Link href="#" className="hover:text-blue-500 transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        {/* Copyright Section */}
        <div className={`pt-8 border-t ${isDark ? 'border-white/5' : 'border-gray-200'} text-center`}>
          <p className="text-xs uppercase tracking-widest text-gray-500 font-medium">
            © 2026 Viniyog ONE Futuristics LLP
          </p>
        </div>
      </div>
    </footer>
  );
}