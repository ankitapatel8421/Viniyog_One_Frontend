'use client';

import React from 'react';
import { Target, Activity, Heart, Shield } from 'lucide-react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import GamificationBar from '../components/GamificationBar';
import { useTheme } from '../contexts/ThemeContext';
import TeamSection from '../components/TeamCard';

export default function AboutPage() {
  const { theme } = useTheme();

  return (
    <>
      <Navbar />
      <GamificationBar />
      <div className={`min-h-screen bg-[#0a0a0f]`}>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden pt-20 sm:pt-24">
        {/* Background GIF */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/triangle-neon-loop-video.gif" 
            alt="Background" 
            className="w-full h-full object-cover opacity-60"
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

        <div className="relative text-center max-w-6xl mx-auto z-10 px-4 sm:px-6">
          <div className="inline-block mb-6 sm:mb-8">
            <span className={`px-4 sm:px-6 py-2 sm:py-3 bg-purple-600/30 border border-purple-400/50 rounded-full text-xs sm:text-sm font-medium text-purple-200`}>
              About Viniyog ONE
            </span>
          </div>
          <h1 className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-4 sm:mb-6 leading-tight text-white tracking-tight drop-shadow-2xl`}>
            Built for clarity. Designed for trust.
          </h1>
          <p className={`text-lg sm:text-xl md:text-2xl mb-8 sm:mb-10 max-w-3xl mx-auto text-gray-300 font-light opacity-90`}>
            Viniyog ONE is an AI-first fintech platform helping young Indians make smarter money decisions without confusion or pressure.
          </p>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl mb-8">
            <Target className="w-10 h-10 text-white" />
          </div>
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 text-white`}>Our Mission</h2>
          <p className={`text-xl max-w-3xl mx-auto text-gray-300`}>
            To empower every young Indian with the knowledge and tools to build a financially secure future through transparent, AI-driven guidance.
          </p>
        </div>
      </section>

      {/* Core Values Section */}
      <section className={`py-20 px-6 bg-black/20`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 text-white`}>Our Core Values</h2>
            <p className={`text-lg text-gray-400`}>What drives us every day</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className={`backdrop-blur-sm border rounded-3xl p-8 transition-all group hover:border-blue-500 bg-gray-800/40 border-gray-700/50`}>
              <div className="flex justify-start mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl">
                  <Activity className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className={`text-2xl font-bold mb-4 text-white`}>Clarity over complexity</h3>
              <p className="text-gray-400">
                We simplify finance so everyone can understand and make confident decisions.
              </p>
            </div>

            {/* Value 2 */}
            <div className={`backdrop-blur-sm border rounded-3xl p-8 transition-all group hover:border-green-500 bg-gray-800/40 border-gray-700/50`}>
              <div className="flex justify-start mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl">
                  <Heart className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className={`text-2xl font-bold mb-4 text-white`}>Guidance over selling</h3>
              <p className="text-gray-400">
                We mentor, we don&apos;t push products. Your understanding comes first.
              </p>
            </div>

            {/* Value 3 */}
            <div className={`backdrop-blur-sm border rounded-3xl p-8 transition-all group hover:border-purple-500 bg-gray-800/40 border-gray-700/50`}>
              <div className="flex justify-start mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl">
                  <Shield className="w-8 h-8 text-white" />
                </div>
              </div>
              <h3 className={`text-2xl font-bold mb-4 text-white`}>Trust over hype</h3>
              <p className="text-gray-400">
                We build lasting relationships through transparency, not flashy promises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 text-white`}>Our Story</h2>
            <p className={`text-lg text-gray-400`}>Milestones that define us</p>
          </div>
          
          <div className={`backdrop-blur-sm border rounded-3xl p-12 space-y-6 text-lg leading-relaxed bg-gray-800/40 border-gray-700/50 text-gray-300`}>
            <p>
              Viniyog ONE was born from a simple observation: young Indians are hungry to learn about money, but the finance industry overwhelms them with jargon, pressure, and conflicting advice.
            </p>
            <p>
              We saw friends paralyzed by choice, family members giving contradictory advice, and countless people delaying important financial decisions because they felt confused and anxious.
            </p>
            <p>
              So we asked ourselves: What if there was a financial mentor available 24/7? One that understood your unique situation, spoke your language, and guided you without any hidden agenda?
            </p>
            <p>
              That&apos;s how Viniyog ONE came to life — <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent font-semibold">an AI-powered platform that combines cutting-edge technology with human empathy to make financial literacy accessible to everyone.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={`py-20 px-6 bg-black/20`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 text-white`}>Meet Our Team</h2>
            <p className={`text-lg text-gray-400`}>The brilliant minds behind Vinyog</p>
          </div>

          <TeamSection theme={theme} />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-12">
            <div className="grid md:grid-cols-4 gap-12">
              <div className="text-center">
                <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  50K+
                </div>
                <p className="text-gray-400">Happy Investors</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
                  ₹500+
                </div>
                <p className="text-gray-400">Assets Under Management</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                  4.9★
                </div>
                <p className="text-gray-400">App Store Rating</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-2">
                  24/7
                </div>
                <p className="text-gray-400">Customer Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-black/20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Join Our Mission</h2>
            <p className="text-gray-300 text-lg mb-8">
              We&apos;re always looking for talented individuals who share our vision
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-50 transition-all transform hover:scale-105 border border-white">
              View Open Positions
            </button>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
    </>
  );
}
