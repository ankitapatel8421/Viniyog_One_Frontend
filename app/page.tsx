"use client";

import Link from "next/link";
import StatsCard from "./components/StatsCard";
import ToolCard from "./components/ToolCard";
import TestimonialCard from "./components/TestimonialCard";
import QuestionItem from "./components/QuestionItem";
import Navbar from "./components/Navbar";
import GamificationBar from "./components/GamificationBar";
import Footer from "./components/Footer";
import Image from "next/image";
import dynamic from 'next/dynamic';

const ViniyogChat = dynamic(() => import('./components/ViniyogChat'), { ssr: false });

export default function Home() {
  return (
    <>
      <Navbar />
      <GamificationBar />
      <div className="min-h-screen bg-black">
        {/* Hero Section */}
        <section className="relative h-[95vh] min-h-[700px] flex items-center justify-center overflow-hidden pt-12 sm:pt-16">
          {/* Background GIF */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/triangle-neon-loop-video.gif"
              alt="Background"
              fill
              className="object-cover opacity-60"
              unoptimized
              priority
            />
            {/* Dark gradient overlay that gets heavier at the bottom to transition into the next section */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black z-[1]" />
          </div>

          {/* Diagonal Light Rays */}
          <div className="absolute inset-0 opacity-30 z-[2]">
            <div className="absolute top-0 left-1/4 w-1 h-full bg-linear-to-b from-transparent via-purple-400 to-transparent rotate-12 blur-sm"></div>
            <div className="absolute top-0 left-1/3 w-1 h-full bg-linear-to-b from-transparent via-pink-400 to-transparent rotate-12 blur-sm"></div>
            <div className="absolute top-0 right-1/4 w-1 h-full bg-linear-to-b from-transparent via-purple-400 to-transparent -rotate-12 blur-sm"></div>
          </div>

          <div className="max-w-7xl mx-auto relative z-10 px-4 sm:px-6">
            <div className="flex flex-col items-center text-center lg:flex-row lg:items-center gap-8 md:gap-12">
              {/* Left Content - Center Aligned on mobile, Left Aligned on desktop */}
              <div className="flex-1 text-center lg:text-left">
                {/* Trust Badge */}
                <div className="flex justify-center lg:justify-center mb-6 sm:mb-8 w-full max-w-2xl mx-auto lg:mx-0">
                  <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full bg-purple-600/30 backdrop-blur-sm border border-purple-500/30">
                    <Image src="/trusted_by.png" alt="Trusted" width={20} height={20} className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="font-medium text-xs sm:text-sm md:text-base text-white">Trusted by 5,000+ Young Investors</span>
                  </div>
                </div>

                {/* Main Heading */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 sm:mb-6 leading-tight text-white tracking-tight drop-shadow-2xl">
                  Invest Smarter,<br />
                  Grow Faster
                </h1>

                {/* Subheading */}
                <p className="text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto lg:mx-0 text-gray-300 font-light opacity-90">
                  Helping young earners avoid costly financial mistakes using judgment-first AI, not just information.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-4 justify-center lg:justify-start mb-6 sm:mb-8 px-4 lg:px-0">
                  <Link href="/viniyogai" className="w-full sm:w-auto">
                    <button className="w-full sm:w-auto sm:min-w-[360px] px-8 sm:px-10 py-2 sm:py-2.5 rounded-xl bg-linear-to-r from-purple-600 to-pink-600 text-white font-bold text-lg sm:text-lg flex items-center justify-center gap-3 hover:shadow-2xl hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/50 relative overflow-hidden group cursor-pointer border border-white/20">
                      <Image src="/start_learning.png" alt="Start Chat" width={24} height={24} className="w-6 h-6 relative z-10 invert brightness-0" />
                      <span className="relative z-10">Start Chat with Viniyog AI</span>
                    </button>
                  </Link>
                  <button className="w-full sm:w-auto sm:min-w-[300px] px-8 sm:px-10 py-2 sm:py-2.5 rounded-xl backdrop-blur-sm border border-gray-600 font-semibold text-lg flex items-center justify-center gap-3 transition-all duration-300 hover:scale-105 cursor-pointer bg-[#1e293b]/80 text-white hover:bg-[#334155]/80 hover:border-gray-500 shadow-lg">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" clipRule="evenodd" />
                      <path fillRule="evenodd" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0zM19 12a7 7 0 11-14 0 7 7 0 0114 0z" clipRule="evenodd" />
                    </svg>
                    Watch How It Works
                  </button>
                </div>

                {/* Feature Badges */}
                <div className="flex flex-wrap gap-4 sm:gap-6 justify-center lg:justify-start text-sm sm:text-base">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium text-gray-300">Free to start</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium text-gray-300">No spam</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium text-gray-300">Secure by design</span>
                  </div>
                </div>
              </div>

              {/* Right Content - Mobile GIF */}
              <div className="flex-1 flex justify-center lg:justify-end lg:-mt-6">
                <Link href="/viniyogai" className="block">
                  <div className="relative scale-[0.75] lg:scale-[0.85] cursor-pointer hover:scale-[0.78] lg:hover:scale-[0.88] transition-transform duration-300 transform-gpu">

                    {/* Your New AI Animation Component */}
                    <div className="relative w-[500px] h-[540px]">
                      <ViniyogChat />
                    </div>

                    {/* Glow Effect - Keep this! It makes the component pop */}
                    <div className="absolute inset-0 bg-blue-600/20 blur-[100px] -z-10 rounded-full"></div>

                    {/* Additional Blur Effect After Animation */}
                    <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-t from-blue-600/30 to-transparent blur-[150px] -z-20 rounded-full"></div>

                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>


        {/* Features Section */}
        <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-black">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 px-4 text-white">
                Money feels confusing. You&apos;re not alone.
              </h2>
              <p className="text-lg sm:text-xl px-4 text-gray-300">
                Viniyog ONE helps you <span className="gradient-text font-semibold">understand before you invest.</span>
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto mb-8 sm:mb-12">
              {/* Card 1 - Understand your money */}
              <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all card-hover border bg-[#0F0F1E] hover:bg-[#1e1e32] border-white/5">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-500 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-white">Understand your money</h3>
                <p className="mb-3 sm:mb-4 text-sm sm:text-base text-gray-400">Track spending, savings, and investments in one place.</p>
                <div className="w-20 sm:w-24 h-1 bg-blue-500 rounded-full"></div>
              </div>

              {/* Card 2 - Get AI insights */}
              <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all card-hover border bg-[#1a1a2e] hover:bg-[#1e1e32] border-white/5">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-500 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-white">Get AI insights</h3>
                <p className="mb-3 sm:mb-4 text-sm sm:text-base text-gray-400">Ask questions. Get instant, personalised financial guidance.</p>
                <div className="w-20 sm:w-24 h-1 bg-red-500 rounded-full"></div>
              </div>

              {/* Card 3 - Behavioral Nudges */}
              <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all card-hover border bg-[#1a1a2e] hover:bg-[#1e1e32] border-white/5">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-500 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-white">Behavioral Nudges</h3>
                <p className="mb-3 sm:mb-4 text-sm sm:text-base text-gray-400">Know where your money is working - and where it isn&apos;t.</p>
                <div className="w-20 sm:w-24 h-1 bg-green-500 rounded-full"></div>
              </div>

              {/* Card 4 - Learn as you go */}
              <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all card-hover border bg-[#1a1a2e] hover:bg-[#1e1e32] border-white/5">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-500 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                  </svg>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-white">Learn as you go</h3>
                <p className="mb-3 sm:mb-4 text-sm sm:text-base text-gray-400">Short lessons and real examples, not boring finance theory.</p>
                <div className="w-20 sm:w-24 h-1 bg-orange-500 rounded-full"></div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              <div className="px-4 sm:px-6 py-2 sm:py-3 rounded-full border flex items-center gap-2 text-sm bg-gray-900/50 border-gray-700">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="font-medium text-white">AI-Powered</span>
              </div>
              <div className="px-6 py-3 rounded-full border flex items-center gap-2 bg-gray-900/50 border-gray-700">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="font-medium text-white">100% Secure</span>
              </div>
              <div className="px-6 py-3 rounded-full border flex items-center gap-2 bg-gray-900/50 border-gray-700">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="font-medium text-white">Made for India</span>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative overflow-hidden bg-black">
          <div className="max-w-7xl mx-auto relative z-10">
            {/* Heading */}
            <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-center text-white">
              How Viniyog Works?
            </h2>

            {/* Double Border Wrapper - Dark Blue Gradient */}
            <div className="p-2 rounded-3xl max-w-6xl mx-auto" style={{ background: 'linear-gradient(135deg, #101828 0%, #1E2939 100%)' }}>
              {/* Inner Container */}
              <div
                className="rounded-2xl p-8 sm:p-12 bg-[#0F0F1E] border border-white/10"
              >
                <div className="flex justify-center">
                  <div className="relative w-full max-w-5xl h-auto">
                    <Image
                      src='/white_how_viniyog_works.png'
                      alt="How Viniyog Works"
                      width={1200}
                      height={800}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Learning Stats Section */}
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-black">
          <div className="max-w-6xl mx-auto p-6 sm:p-8 lg:p-12">

            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">
                Learning pays off — clarity is a habit
              </h2>
              <p className="text-lg lg:text-xl text-gray-400">
                No rankings based on money or returns.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <StatsCard
                icon={
                  <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
                  </svg>
                }
                value="7 days"
                label="Learning streak"
                color="orange"
              />
              <StatsCard
                icon={
                  <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                  </svg>
                }
                value="24"
                label="Questions asked"
                color="blue"
              />
              <StatsCard
                icon={
                  <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                }
                value="5"
                label="Modules completed"
                color="green"
              />
            </div>

            {/* CTA Button */}
            <div className="flex justify-center">
              <button className="px-8 py-4 rounded-50 gradient-purple-pink text-white font-semibold text-lg flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer border border-white">
                <Image src="/Target.png" alt="Start Learning" width={20} height={20} className="w-5 h-5" />
                Start Learning
              </button>
            </div>
          </div>
        </section>

        {/* Helpful Tools Section */}
        <section className="py-20 px-6 bg-black">
          {/* Double Border Wrapper - Dark Blue Gradient */}
          <div className="max-w-6xl mx-auto p-2 rounded-3xl" style={{ background: 'linear-gradient(135deg, #101828 0%, #1E2939 100%)' }}>
            {/* Inner Container */}
            <div
              className="rounded-2xl p-8 lg:p-12 bg-[#0F0F1E] border border-white/10"
            >
              {/* Section Header */}
              <div className="text-center mb-16">
                <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">
                  Helpful tools — when you need them
                </h2>
                <p className="text-lg lg:text-xl text-gray-400">
                  Use tools to validate decisions — not replace understanding.
                </p>
              </div>

              {/* Tools Grid */}
              <div className="grid md:grid-cols-3 gap-6">
                <ToolCard
                  icon={
                    <svg className="w-7 h-7 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                    </svg>
                  }
                  title="SIP Calculator"
                  description="See how regular investing grows over time"
                  bgColor="bg-blue-100"
                />
                <ToolCard
                  icon={
                    <svg className="w-7 h-7 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                      <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                    </svg>
                  }
                  title="FD Calculator"
                  description="Compare fixed deposit returns easily over a time"
                  bgColor="bg-green-100"
                />
                <ToolCard
                  icon={
                    <svg className="w-7 h-7 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                    </svg>
                  }
                  title="Inflation Calculator"
                  description="Understand how inflation affects your money"
                  bgColor="bg-orange-100"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 px-6 bg-black">
          <div className="max-w-6xl mx-auto p-8 lg:p-12">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">
                What early users say?
              </h2>
            </div>

            {/* Testimonials Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              <TestimonialCard
                quote="Super beginner-friendly!"
                name="Aman"
                age={24}
                city="Durgapur , WB"
                avatar="/aman.jpg"
                rating={5}
              />
              <TestimonialCard
                quote="I use Viniyog ONE before every big money move.."
                name="Karan"
                age={21}
                city="Chirala , AP"
                avatar="/karan.jpg"
                rating={5}
              />
              <TestimonialCard
                quote="Finally a site that talks like I do."
                name="Sneha"
                age={22}
                city="Jalgon , MH"
                avatar="/sneha.jpg"
                rating={5}
              />
            </div>
          </div>
        </section>

        {/* AI Mentor Section */}
        <section className="py-20 px-6 bg-black">
          {/* Double Border Wrapper - Dark Blue Gradient */}
          <div className="max-w-6xl mx-auto p-2 rounded-3xl" style={{ background: 'linear-gradient(135deg, #101828 0%, #1E2939 100%)' }}>
            {/* Inner Container */}
            <div
              className="rounded-2xl p-8 lg:p-12 bg-[#0F0F1E] border border-white/10"
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div>
                  <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
                    Meet Viniyog — your 24×7 AI financial mentor
                  </h2>
                  <p className="text-lg lg:text-xl mb-8 text-gray-400">
                    Ask questions freely. Get simple, personalized guidance — like a calm mentor, not a salesman.
                  </p>

                  {/* Example Questions */}
                  <div className="mb-8">
                    <QuestionItem
                      icon={
                        <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                        </svg>
                      }
                      text="Am I saving enough?"
                    />
                    <QuestionItem
                      icon={
                        <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                        </svg>
                      }
                      text="Where should I start investing?"
                    />
                    <QuestionItem
                      icon={
                        <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                        </svg>
                      }
                      text="Explain SIP like I'm new."
                    />
                  </div>

                  {/* CTA Button */}
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <Link href="/viniyogai">
                      <button className="px-8 py-4 rounded-50 gradient-purple-pink text-white font-semibold text-lg flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer">
                        <Image src="/start_learning.png" alt="Chat" width={20} height={20} className="w-5 h-5" />
                        Chat with Viniyog AI
                      </button>
                    </Link>

                    <div className="flex items-center gap-2 font-medium text-white">
                      <span className="text-2xl">|</span>
                      <span className="text-lg">It&apos;s Free</span>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Right Content - Same as landing page animation */}
                <div className="hidden lg:flex justify-center lg:justify-end lg:-mt-6">
                  <Link href="/viniyogai" className="block">
                    <div className="relative scale-[0.75] lg:scale-[0.85] cursor-pointer hover:scale-[0.78] lg:hover:scale-[0.88] transition-transform duration-300 transform-gpu">
                      <div className="relative w-[500px] h-[540px]">
                        <ViniyogChat />
                      </div>

                      <div className="absolute inset-0 bg-blue-600/20 blur-[100px] -z-10 rounded-full"></div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="py-20 px-6 bg-black">
          <div className="max-w-6xl mx-auto p-8 lg:p-12">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">
                We believe transparency builds confidence.
              </h2>
            </div>

            {/* Partners Grid - Staggered Layout */}
            <div className="flex flex-col items-center gap-8">
              {/* Top Row - 4 logos */}
              <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">

                {/* Logo Item */}
                <div className="relative w-40 h-40 flex items-center justify-center rounded-full 
                    bg-white/5 
                    shadow-[0_0_40px_rgba(255,255,255,0.15)] 
                    hover:shadow-[0_0_60px_rgba(255,255,255,0.25)]
                    transition-all duration-300">

                  {/* Soft radial glow */}
                  <div className="absolute inset-0 rounded-full 
                      bg-white/10 blur-2xl opacity-40"></div>

                  <Image
                    src="/IIFL.png"
                    alt="IIFL Finance"
                    width={160}
                    height={160}
                    className="relative w-36 h-36 object-contain rounded-full"
                  />
                </div>

                {/* Repeat Same Structure For Others */}

                <div className="relative w-40 h-40 flex items-center justify-center rounded-full 
                    bg-white/5 
                    shadow-[0_0_40px_rgba(255,255,255,0.15)] 
                    hover:shadow-[0_0_60px_rgba(255,255,255,0.25)]
                    transition-all duration-300">
                  <div className="absolute inset-0 rounded-full bg-white/10 blur-2xl opacity-40"></div>
                  <Image src="/SBI.png" alt="SBI Mutual Fund" width={160} height={160} className="relative w-36 h-36 object-contain rounded-full" />
                </div>

                <div className="relative w-40 h-40 flex items-center justify-center rounded-full 
                    bg-white/5 
                    shadow-[0_0_40px_rgba(255,255,255,0.15)] 
                    hover:shadow-[0_0_60px_rgba(255,255,255,0.25)]
                    transition-all duration-300">
                  <div className="absolute inset-0 rounded-full bg-white/10 blur-2xl opacity-40"></div>
                  <Image src="/SBINSURANCE.png" alt="SBI General Insurance" width={160} height={160} className="relative w-36 h-36 object-contain rounded-full" />
                </div>

                <div className="relative w-40 h-40 flex items-center justify-center rounded-full 
                    bg-white/5 
                    shadow-[0_0_40px_rgba(255,255,255,0.15)] 
                    hover:shadow-[0_0_60px_rgba(255,255,255,0.25)]
                    transition-all duration-300">
                  <div className="absolute inset-0 rounded-full bg-white/10 blur-2xl opacity-40"></div>
                  <Image src="/Bharathi.png" alt="Bharti AXA" width={160} height={160} className="relative w-36 h-36 object-contain rounded-full" />
                </div>

              </div>

              {/* Bottom Row - 2 logos */}
              <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">

                <div className="relative w-40 h-40 flex items-center justify-center rounded-full 
                    bg-white/5 
                    shadow-[0_0_40px_rgba(255,255,255,0.15)] 
                    hover:shadow-[0_0_60px_rgba(255,255,255,0.25)]
                    transition-all duration-300">
                  <div className="absolute inset-0 rounded-full bg-white/10 blur-2xl opacity-40"></div>
                  <Image src="/smallCase.png" alt="Smallcase" width={160} height={160} className="relative w-36 h-36 object-contain rounded-full" />
                </div>

                <div className="relative w-40 h-40 flex items-center justify-center rounded-full 
                    bg-white/5 
                    shadow-[0_0_40px_rgba(255,255,255,0.15)] 
                    hover:shadow-[0_0_60px_rgba(255,255,255,0.25)]
                    transition-all duration-300">
                  <div className="absolute inset-0 rounded-full bg-white/10 blur-2xl opacity-40"></div>
                  <Image src="/TradingView.png" alt="TradingView" width={160} height={160} className="relative w-36 h-36 object-contain rounded-full" />
                </div>

                <div className="relative w-40 h-40 flex items-center justify-center rounded-full 
                    bg-white/5 
                    shadow-[0_0_40px_rgba(255,255,255,0.15)] 
                    hover:shadow-[0_0_60px_rgba(255,255,255,0.25)]
                    transition-all duration-300">
                  <div className="absolute inset-0 rounded-full bg-white/10 blur-2xl opacity-40"></div>
                  <Image src="/nitcell.jpg" alt="SBI General Insurance" width={160} height={160} className="relative w-36 h-36 object-contain rounded-full" />
                </div>

              </div>
            </div>
          </div>
        </section>
        {/* Founder Section */}
        <section className="py-20 px-6 bg-black">
          {/* Double Border Wrapper - Dark Blue Gradient */}
          <div className="max-w-6xl mx-auto p-2 rounded-3xl" style={{ background: 'linear-gradient(135deg, #101828 0%, #1E2939 100%)' }}>
            {/* Inner Container */}
            <div
              className="rounded-2xl p-8 lg:p-12 bg-[#0F0F1E] border border-white/10"
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content - Founder */}
                <div className="flex flex-col items-center lg:items-start">
                  {/* YouTube Video */}
                  <div className="w-full max-w-md rounded-3xl overflow-hidden mb-6">
                    <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                      <iframe
                        className="absolute top-0 left-0 w-full h-full"
                        src="https://www.youtube.com/embed/Mp0G3MXABEc?rel=0&modestbranding=1&showinfo=0&controls=1&fs=1&playsinline=1&enablejsapi=1"
                        title="Founder Message"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        frameBorder="0"
                      ></iframe>
                    </div>
                    <p className="text-center font-medium mt-6 text-lg text-gray-300">Founder Message</p>
                  </div>

                  {/* Founder Info */}
                  <div className="text-center lg:text-left mb-4">
                    <h3 className="text-2xl font-bold mb-1 text-white">Soum Chakraborty</h3>
                    <p className="text-lg mb-4 text-gray-400">Founder</p>
                    <div className="flex items-center justify-center lg:justify-start gap-3">
                      {/* LinkedIn */}
                      <a href="https://www.linkedin.com/in/soum-c/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                      </a>
                      {/* Twitter/X */}
                      <a href="https://x.com/soum_72thb" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-10 h-10 bg-black rounded-lg hover:bg-gray-900 transition-colors">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      </a>
                      {/* Substack */}
                      <a href="https://viniyogone.substack.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-10 h-10 bg-orange-600 rounded-lg hover:bg-orange-700 transition-colors">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
                        </svg>
                      </a>
                      <a
                        href="mailto:phoenix.fintech1@gmail.com"
                        className="inline-flex items-center justify-center w-10 h-10 bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                      >
                        <svg
                          className="w-5 h-5 text-white"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 13.065L.01 6.75V18a2 2 0 002 2h19.98a2 2 0 002-2V6.75L12 13.065zM23.99 4.5A2 2 0 0021.99 3H2.01a2 2 0 00-2 1.5l12 6.75 12-6.75z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Content - Mission */}
                <div>
                  <h2 className="text-4xl lg:text-5xl font-bold mb-2 leading-tight text-white">
                    We built Viniyog ONE
                  </h2>
                  <p className="text-lg lg:text-3xl mb-6 text-gray-400">
                    because young Indians deserve financial clarity before financial products. Our mission is simple: help you think clearly about money — one conversation at a time.
                  </p>
                  <div className="space-y-3">
                    <p className="text-xl lg:text-2xl font-bold text-white">A Hustler&apos;s Journey.</p>
                    <p className="text-xl lg:text-2xl font-bold text-white">A Mission-Driven Startup.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Viniyog Exists Section */}
        <section className="py-20 px-6 bg-black">
          <div className="max-w-6xl mx-auto p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
                  Why Viniyog exists.
                </h2>
                <p className="text-lg lg:text-xl mb-8 text-gray-400">
                  Finance shouldn&apos;t feel intimidating or exclusive. Viniyog was built to make money decisions
                </p>

                {/* Check Items */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg lg:text-xl font-medium text-white">Simple</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg lg:text-xl font-medium text-white">Transparent</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg lg:text-xl font-medium text-white">Accessible</span>
                  </div>
                </div>

                <p className="text-lg lg:text-xl text-gray-400">
                  for India&apos;s next generation.
                </p>
              </div>

              {/* Right Content - Founder Image */}
              <div className="flex justify-center items-center">
                <div className="relative w-full max-w-md">
                  <Image
                    src="/Manonmoney.png"
                    alt="Viniyog Vision"
                    width={600}
                    height={600}
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 px-6 bg-linear-to-br from-purple-600 via-purple-700 to-pink-600">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              Ready to feel confident about money?
            </h2>
            <p className="text-lg lg:text-xl text-white/90 mb-10">
              Join thousands of young Indians building better money habits with AI guidance.
            </p>
            <Link href="/viniyogai">
              <button className="px-10 py-5 rounded-50 bg-white text-gray-900 font-bold text-lg lg:text-xl flex items-center gap-3 hover:scale-105 transition-all duration-300 hover:text-purple-500 mx-auto shadow-2xl cursor-pointer">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                Start Chat with Viniyog AI
              </button>
            </Link>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
