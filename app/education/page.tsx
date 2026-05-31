"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import GamificationBar from "../components/GamificationBar";
import Footer from "../components/Footer";
import { useTheme } from "../contexts/ThemeContext";
import { useAuth } from "../contexts/AuthContext";
import { streakService, StreakData } from "@/lib/streak";
import Image from "next/image";

export default function EducationPage() {
  const { theme } = useTheme();
  const { isAuthenticated, user } = useAuth();
  const [streakData, setStreakData] = useState<StreakData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStreakData = async () => {
      if (isAuthenticated) {
        try {
          const data = await streakService.getStreak();
          setStreakData(data);
        } catch (error) {
          console.error('Failed to fetch streak data:', error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    fetchStreakData();
  }, [isAuthenticated]);

  return (
    <>
      <Navbar />
      <GamificationBar />
      <div className={`min-h-screen bg-[#0a0a0f]`}>
        {/* Hero Section */}
        <section className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden pt-20 sm:pt-24">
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
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-[#0a0a0f] z-[1]" />
          </div>
          
          {/* Diagonal Light Rays */}
          <div className="absolute inset-0 opacity-30 z-[2]">
            <div className="absolute top-0 left-1/4 w-1 h-full bg-linear-to-b from-transparent via-purple-400 to-transparent rotate-12 blur-sm"></div>
            <div className="absolute top-0 left-1/3 w-1 h-full bg-linear-to-b from-transparent via-pink-400 to-transparent rotate-12 blur-sm"></div>
            <div className="absolute top-0 right-1/4 w-1 h-full bg-linear-to-b from-transparent via-purple-400 to-transparent -rotate-12 blur-sm"></div>
          </div>

          <div className="max-w-5xl mx-auto relative z-10 text-center px-4 sm:px-6">
            {/* Viniyog Academy Badge */}
            <div className="inline-block mb-6">
              <span className={`px-6 py-2 bg-purple-600/30 border border-purple-400/50 rounded-full text-sm font-medium text-purple-200`}>
                Viniyog Academy
              </span>
            </div>

            <h1 className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-tight text-white tracking-tight drop-shadow-2xl`}>
              Money is a skill. We help you practice it.
            </h1>
            <p className={`text-lg sm:text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-gray-300 font-light opacity-90`}>
              Learn at your own pace with bite-sized lessons designed for real-life clarity.
            </p>
            
            <button className="px-8 py-4 rounded-50 gradient-purple-pink text-white border border-white font-semibold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity mx-auto">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Start Learning
            </button>
          </div>
        </section>

        {/* Learning Paths Section */}
      <section className="py-20 px-6 bg-[#0a0a0f]">
  <div className="max-w-6xl mx-auto">

    {/* Heading */}
    <div className="text-center mb-16">
      <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">
        Learning Paths
      </h2>
      <p className="text-lg text-gray-400">
        Structured courses to master investing
      </p>
    </div>

    {/* Cards Wrapper */}
    <div className="flex flex-col lg:flex-row items-center justify-center gap-8">

      {/* ================= LEFT CARD ================= */}
      <div className="w-full lg:w-[320px] rounded-3xl border-2 border-green-500/60 bg-gray-800/30 p-8 min-h-[440px] flex flex-col justify-between">

        <div>
          <div className="w-14 h-14 bg-green-500/20 rounded-2xl flex items-center justify-center mb-4">
            <svg className="w-7 h-7 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>

          <div className="inline-block px-3 py-1 bg-green-500/20 rounded-full text-green-400 text-xs font-medium mb-4">
            Beginner
          </div>

          <h3 className="text-2xl font-bold mb-3 text-white">
            Money Basics
          </h3>

          <p className="mb-6 text-sm text-gray-400">
            Start from zero. Learn budgeting, saving, and basic investing concepts.
          </p>

          <div className="space-y-2 text-sm text-gray-400">
            <div className="flex items-center gap-2">✔ 12 short lessons</div>
            <div className="flex items-center gap-2">⏱ ~30 mins total</div>
            <div className="flex items-center gap-2">🏅 Beginner badge</div>
          </div>
        </div>

        <button className="mt-8 w-full py-3 rounded-full bg-green-500 hover:bg-green-600 text-white font-semibold transition">
          Start Path
        </button>
      </div>

      {/* ================= CENTER CARD (BIGGER) ================= */}
      <div className="relative z-10 w-full lg:w-[380px] scale-105 rounded-3xl border-2 border-blue-500/70 bg-gray-800/40 p-8 min-h-[480px] flex flex-col justify-between shadow-2xl">

        <div>
          <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>

          <div className="inline-block px-3 py-1 bg-blue-500/20 rounded-full text-blue-400 text-xs font-medium mb-4">
            Intermediate
          </div>

          <h3 className="text-2xl font-bold mb-3 text-white">
            Smart Investing
          </h3>

          <p className="mb-6 text-sm text-gray-400">
            Understand SIPs, mutual funds, stocks, and build a diversified portfolio.
          </p>

          <div className="space-y-2 text-sm text-gray-400">
            <div className="flex items-center gap-2">✔ 18 lessons</div>
            <div className="flex items-center gap-2">⏱ ~1 hour total</div>
            <div className="flex items-center gap-2">🏅 Investor badge</div>
          </div>
        </div>

        <button className="mt-8 w-full py-3 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-semibold transition">
          Start Path
        </button>
      </div>

      {/* ================= RIGHT CARD ================= */}
      <div className="w-full lg:w-[320px] rounded-3xl border-2 border-purple-500/60 bg-gray-800/30 p-8 min-h-[440px] flex flex-col justify-between">

        <div>
          <div className="w-14 h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-4">
            <svg className="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          <div className="inline-block px-3 py-1 bg-purple-500/20 rounded-full text-purple-400 text-xs font-medium mb-4">
            Advanced
          </div>

          <h3 className="text-2xl font-bold mb-3 text-white">
            Wealth Building
          </h3>

          <p className="mb-6 text-sm text-gray-400">
            Tax planning, retirement, real estate, and advanced wealth strategies.
          </p>

          <div className="space-y-2 text-sm text-gray-400">
            <div className="flex items-center gap-2">✔ 24 lessons</div>
            <div className="flex items-center gap-2">⏱ ~90 mins total</div>
            <div className="flex items-center gap-2">🏅 Wealth Builder badge</div>
          </div>
        </div>

        <button className="mt-8 w-full py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 text-white font-semibold transition">
          Start Path
        </button>
      </div>

    </div>
  </div>
</section>

        {/* Learning Made Simple Section */}
        <section className={`py-20 px-6 bg-[#0a0a0f]`}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className={`text-4xl lg:text-5xl font-bold mb-4 text-white`}>
                Learning Made Simple
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className={`text-xl font-bold mb-2 text-white`}>
                  Beginner-friendly lessons
                </h3>
                <p className={`text-sm text-gray-400`}>
                  No jargon. No pressure. Just clear explanations that make sense.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className={`text-xl font-bold mb-2 text-white`}>
                  Short, practical modules
                </h3>
                <p className={`text-sm text-gray-400`}>
                  5-10 minute lessons you can complete during a coffee break.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-pink-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className={`text-xl font-bold mb-2 text-white`}>
                  Live & recorded sessions
                </h3>
                <p className={`text-sm text-gray-400`}>
                  Learn live with experts or watch recordings at your pace.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Lessons Section */}
        <section className={`py-20 px-6 bg-[#0a0a0f]`}>
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className={`text-4xl font-bold mb-2 text-white`}>
                  Quick Lessons
                </h2>
                <p className={`text-sm text-gray-400`}>
                  Bite-sized content for busy learners
                </p>
              </div>
              <button className={`px-6 py-2 rounded-50 border border-white font-medium text-purple-400 hover:text-purple-300`}>
                View All →
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Lesson 1 */}
              <div className={`rounded-2xl border p-6 flex items-center gap-4 bg-gray-800/30 border-white/10`}>
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className={`font-bold mb-1 text-white`}>
                    Understanding SIPs
                  </h3>
                  <p className={`text-sm mb-2 text-gray-400`}>
                    Learn how systematic investing builds wealth over time
                  </p>
                  <div className={`flex items-center gap-4 text-xs text-gray-500`}>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      8 min
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                      </svg>
                      12,450 enrolled
                    </span>
                  </div>
                </div>
                <button className="px-6 py-2 rounded-50 border border-white bg-green-500 hover:bg-green-600 text-white text-sm font-semibold transition-colors">
                  Start
                </button>
              </div>

              {/* Lesson 2 */}
              <div className={`rounded-2xl border p-6 flex items-center gap-4 bg-gray-800/30 border-white/10`}>
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className={`font-bold mb-1 text-white`}>
                    Emergency Fund Basics
                  </h3>
                  <p className={`text-sm mb-2 text-gray-400`}>
                    Why you need it and how to build one
                  </p>
                  <div className={`flex items-center gap-4 text-xs text-gray-500`}>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      6 min
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                      </svg>
                      10,339 enrolled
                    </span>
                  </div>
                </div>
                <button className="px-6 py-2 rounded-50 border border-white bg-green-500 hover:bg-green-600 text-white text-sm font-semibold transition-colors">
                  Start
                </button>
              </div>

              {/* Lesson 3 */}
              <div className={`rounded-2xl border p-6 flex items-center gap-4 bg-gray-800/30 border-white/10`}>
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className={`font-bold mb-1 text-white`}>
                    Mutual Funds Explained
                  </h3>
                  <p className={`text-sm mb-2 text-gray-400`}>
                    Demystify mutual funds in simple terms
                  </p>
                  <div className={`flex items-center gap-4 text-xs text-gray-500`}>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      10 min
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                      </svg>
                      8,940 enrolled
                    </span>
                  </div>
                </div>
                <button className="px-6 py-2 rounded-50 border border-white bg-green-500 hover:bg-green-600 text-white text-sm font-semibold transition-colors">
                  Start
                </button>
              </div>

              {/* Lesson 4 */}
              <div className={`rounded-2xl border p-6 flex items-center gap-4 bg-gray-800/30 border-white/10`}>
                <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className={`font-bold mb-1 text-white`}>
                    Tax Saving Investments
                  </h3>
                  <p className={`text-sm mb-2 text-gray-400`}>
                    Smart ways to save tax under Section 80C
                  </p>
                  <div className={`flex items-center gap-4 text-xs text-gray-500`}>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      7 min
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                      </svg>
                      6,870 enrolled
                    </span>
                  </div>
                </div>
                <button className="px-6 py-2 rounded-50 border border-white bg-green-500 hover:bg-green-600 text-white text-sm font-semibold transition-colors">
                  Start
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Track Your Progress Section */}
        <section className={`py-20 px-6 bg-[#0a0a0f]`}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className={`text-4xl lg:text-5xl font-bold mb-4 text-white`}>
                Track Your Progress
              </h2>
              <p className={`text-lg text-gray-400`}>
                Build habits, earn rewards, unlock achievements
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Learning Badges */}
              <div className={`rounded-3xl border p-8 bg-gray-800/30 border-white/10`}>
                <h3 className={`text-2xl font-bold mb-6 text-white`}>
                  Learning Badges
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className={`rounded-xl p-4 text-center transition-all ${(streakData?.currentStreak || 0) >= 1 ? (theme === 'dark' ? 'bg-gray-700/30' : 'bg-gray-100') : 'bg-gray-900/50 opacity-40 cursor-not-allowed'}`}>
                    <div className="text-3xl mb-2">{(streakData?.currentStreak || 0) >= 1 ? '🎖️' : '🔒'}</div>
                    <p className={`text-xs text-gray-400`}>First Step</p>
                  </div>
                  <div className={`rounded-xl p-4 text-center transition-all ${(streakData?.currentStreak || 0) >= 7 ? (theme === 'dark' ? 'bg-gray-700/30' : 'bg-gray-100') : 'bg-gray-900/50 opacity-40 cursor-not-allowed'}`}>
                    <div className="text-3xl mb-2">{(streakData?.currentStreak || 0) >= 7 ? '🔥' : '🔒'}</div>
                    <p className={`text-xs text-gray-400`}>Week Warrior</p>
                  </div>
                  <div className={`rounded-xl p-4 text-center transition-all ${(streakData?.currentStreak || 0) >= 10 ? (theme === 'dark' ? 'bg-gray-700/30' : 'bg-gray-100') : 'bg-gray-900/50 opacity-40 cursor-not-allowed'}`}>
                    <div className="text-3xl mb-2">{(streakData?.currentStreak || 0) >= 10 ? '👑' : '🔒'}</div>
                    <p className={`text-xs text-gray-400`}>Knowledge King</p>
                  </div>
                  <div className={`rounded-xl p-4 text-center transition-all ${(streakData?.currentStreak || 0) >= 30 ? (theme === 'dark' ? 'bg-gray-700/30' : 'bg-gray-100') : 'bg-gray-900/50 opacity-40 cursor-not-allowed'}`}>
                    <div className="text-3xl mb-2">{(streakData?.currentStreak || 0) >= 30 ? '⚡' : '🔒'}</div>
                    <p className={`text-xs text-gray-400`}>Streak King</p>
                  </div>
                  <div className={`rounded-xl p-4 text-center transition-all ${(streakData?.currentStreak || 0) >= 60 ? (theme === 'dark' ? 'bg-gray-700/30' : 'bg-gray-100') : 'bg-gray-900/50 opacity-40 cursor-not-allowed'}`}>
                    <div className="text-3xl mb-2">{(streakData?.currentStreak || 0) >= 60 ? '💎' : '🔒'}</div>
                    <p className={`text-xs text-gray-400`}>Diamond</p>
                  </div>
                  <div className={`rounded-xl p-4 text-center transition-all ${(streakData?.currentStreak || 0) >= 100 ? (theme === 'dark' ? 'bg-gray-700/30' : 'bg-gray-100') : 'bg-gray-900/50 opacity-40 cursor-not-allowed'}`}>
                    <div className="text-3xl mb-2">{(streakData?.currentStreak || 0) >= 100 ? '🏆' : '🔒'}</div>
                    <p className={`text-xs text-gray-400`}>Champion</p>
                  </div>
                </div>
              </div>

              {/* Completion Streaks */}
              <div className={`rounded-3xl border p-8 bg-gray-800/30 border-white/10`}>
                <h3 className={`text-2xl font-bold mb-6 text-white`}>
                  Completion Streaks
                </h3>
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
                    </svg>
                    <span className={`font-semibold text-white`}>Current Streak</span>
                    <span className="ml-auto text-2xl font-bold text-orange-500">
                      {loading ? '...' : (streakData?.currentStreak || 0)} days
                    </span>
                  </div>
                  <p className={`text-sm mb-4 text-gray-400`}>
                    {streakData && streakData.currentStreak < 10 
                      ? `${10 - streakData.currentStreak} more days to unlock "10-Day Master" badge`
                      : streakData && streakData.currentStreak >= 10 
                        ? '🎉 You\'ve unlocked the "10-Day Master" badge!'
                        : '3 more days to unlock "10-Day Master" badge'
                    }
                  </p>
                  
                  {/* Week Progress */}
                  <div className="mb-4">
                    <div className="flex gap-2 justify-start mb-2">
                      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => {
                        const isActive = streakData ? index < (streakData.currentStreak % 7 || 7) : false;
                        return (
                          <div key={index} className="flex flex-col items-center gap-1">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                              isActive 
                                ? 'bg-green-500 text-white' 
                                : theme === 'dark' 
                                  ? 'bg-gray-700/50 text-gray-400' 
                                  : 'bg-gray-200 text-gray-500'
                            }`}>
                              <span className="text-xs font-bold">{day}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Longest Streak Badge */}
                  {streakData && streakData.longestStreak > 0 && (
                    <div className={`mt-4 p-3 rounded-lg bg-purple-500/20 border border-purple-500/30`}>
                      <p className={`text-sm text-purple-300`}>
                        🏆 Longest Streak: <span className="font-bold">{streakData.longestStreak} days</span>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
