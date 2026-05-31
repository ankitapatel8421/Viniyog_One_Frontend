"use client";

import Navbar from "../components/Navbar";
import GamificationBar from "../components/GamificationBar";
import Footer from "../components/Footer";

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <GamificationBar />

      <div className="min-h-screen bg-[#0a0a0f] text-white">
        
        {/* ================= HERO SECTION ================= */}
        {/* Increased height to 90vh to make it more prominent */}
        <section className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden pt-20 sm:pt-24">
          
          {/* Background GIF - Filling the increased height */}
          <div className="absolute inset-0 z-0">
            <img
              src="/triangle-neon-loop-video.gif"
              alt="Background"
              className="w-full h-full object-cover opacity-60"
            />
            {/* Dark gradient overlay that gets heavier at the bottom to transition into the next section */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-[#0a0a0f] z-[1]" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-6xl mx-auto text-center px-6 -mt-20">
            <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-6 tracking-tight drop-shadow-2xl">
              Portfolio Health Check
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-light opacity-90">
              Analyze your investments and get AI-powered insights
            </p>
          </div>
        </section>

        {/* ================= FLOATING STAT CARDS ================= */}
        {/* -mt-40 pulls these boxes up so they are half in the hero and half in the section below */}
        <section className="relative z-30 -mt-40 px-6">
  <div className="max-w-6xl mx-auto">
    <div className="grid md:grid-cols-3 gap-8">
      
      {/* Stat Card 1: Total Invested (Bullseye/Target Icon) */}
      <div className="rounded-3xl border border-white/30 bg-white/10 backdrop-blur-2xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition hover:-translate-y-2 duration-300">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-gray-300 mb-2 uppercase tracking-widest">Total Invested</p>
            <h3 className="text-4xl font-bold text-white">₹0K</h3>
            <p className="text-xs text-gray-400 mt-2">Principal amount</p>
          </div>
          <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl shadow-lg shadow-blue-500/20">
            {/* Target/Bullseye Icon */}
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" opacity="0.3" />
              <circle cx="12" cy="12" r="6" opacity="0.6" />
              <circle cx="12" cy="12" r="2" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>

      {/* Stat Card 2: Current Value (Upward Trend Icon) */}
      <div className="rounded-3xl border border-white/30 bg-white/10 backdrop-blur-2xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition hover:-translate-y-2 duration-300">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-gray-300 mb-2 uppercase tracking-widest">Current Value</p>
            <h3 className="text-4xl font-bold text-white">₹0K</h3>
            <div className="flex items-center text-green-400 text-sm font-bold mt-2">
              <span className="mr-1">↗</span> +0%
            </div>
          </div>
          <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl shadow-lg shadow-green-500/20">
            {/* Growth Trend Icon */}
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 6l-9.5 9.5-5-5L1 18" />
              <path d="M17 6h6v6" />
            </svg>
          </div>
        </div>
      </div>

      {/* Stat Card 3: Total Returns (Activity/Pulse Icon) */}
      <div className="rounded-3xl border border-white/30 bg-white/10 backdrop-blur-2xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition hover:-translate-y-2 duration-300">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-gray-300 mb-2 uppercase tracking-widest">Total Returns</p>
            <h3 className="text-4xl font-bold text-white">₹0K</h3>
            <p className="text-xs text-gray-400 mt-2">Unrealized gains</p>
          </div>
          <div className="p-3 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl shadow-lg shadow-pink-500/20">
            {/* Activity Wave/Pulse Icon */}
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

        {/* ================= PORTFOLIO HEALTH & INSIGHTS ================= */}
        <section className="pt-24 pb-24 px-6">
          <div className="max-w-6xl mx-auto space-y-12">
            
            {/* Health Score Box */}
            <div className="rounded-[40px] border border-white/10 bg-[#16161e]/40 p-10 md:p-14 shadow-2xl">
              <div className="flex flex-col md:flex-row items-center gap-16">
                <div className="relative w-52 h-52 flex-shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="104" cy="104" r="94" stroke="#2d2d39" strokeWidth="14" fill="none" />
                    <circle cx="104" cy="104" r="94" stroke="url(#health-grad)" strokeWidth="14" fill="none" strokeDasharray="590" strokeDashoffset="130" strokeLinecap="round" />
                    <defs>
                      <linearGradient id="health-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#a855f7" />
                        <stop offset="100%" stopColor="#ec4899" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-6xl font-black text-white">78</span>
                    <span className="text-gray-500 text-sm font-bold tracking-widest">SCORE</span>
                  </div>
                </div>

                <div className="flex-1">
                  <h2 className="text-4xl font-bold text-white mb-4">
                    Portfolio Health: <span className="text-green-400">Good</span>
                  </h2>
                  <p className="text-gray-400 text-lg leading-relaxed mb-10">
                    Your portfolio is well-balanced with good diversification. However, there are some areas for improvement to maximize returns and minimize risk.
                  </p>
                  
                  <div className="space-y-6 max-w-lg">
                    {[
                      { label: 'Diversification', val: '85%', color: 'bg-cyan-400' },
                      { label: 'Risk Management', val: '72%', color: 'bg-orange-400' },
                      { label: 'Growth Potential', val: '78%', color: 'bg-pink-400' }
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-6">
                        <span className="text-gray-400 font-medium w-36 text-sm uppercase tracking-wide">{item.label}</span>
                        <div className="flex-1 h-2 bg-gray-800 rounded-full">
                          <div className={`h-full ${item.color} rounded-full`} style={{ width: item.val }}></div>
                        </div>
                        <span className="text-white font-bold w-12 text-right">{item.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* AI-Powered Insights */}
            <div className="pt-8">
              <h2 className="text-3xl font-bold mb-8 text-white">AI-Powered Insights</h2>
              <div className="space-y-6">
                <div className="rounded-3xl border border-yellow-500/20 bg-yellow-500/5 p-8 flex gap-6 items-start">
                  <span className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center text-yellow-500 flex-shrink-0">⚠️</span>
                  <div>
                    <h4 className="font-bold text-yellow-500 text-xl">High IT Sector Exposure</h4>
                    <p className="text-gray-400 mt-2 text-lg">Your portfolio has 42% allocation in IT sector. Consider diversifying into other sectors.</p>
                  </div>
                </div>

                <div className="rounded-3xl border border-green-500/20 bg-green-500/5 p-8 flex gap-6 items-start">
                  <span className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 flex-shrink-0">✓</span>
                  <div>
                    <h4 className="font-bold text-green-500 text-xl">Good Stock Selection</h4>
                    <p className="text-gray-400 mt-2 text-lg">All your holdings are fundamentally strong companies with good growth potential.</p>
                  </div>
                </div>

                <div className="rounded-3xl border border-purple-500/20 bg-purple-500/5 p-8 flex gap-6 items-start">
                  <span className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400 flex-shrink-0">✨</span>
                  <div>
                    <h4 className="font-bold text-purple-400 text-xl">AI Recommendation</h4>
                    <p className="text-gray-400 mt-2 text-lg">Consider adding pharma and FMCG stocks to balance your portfolio risk.</p>
                  </div>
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