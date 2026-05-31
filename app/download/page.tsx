"use client";

import Navbar from "../components/Navbar";
import GamificationBar from "../components/GamificationBar";
import Footer from "../components/Footer";
import { useTheme } from "../contexts/ThemeContext";
import Image from "next/image";

export default function DownloadPage() {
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

          <div className="max-w-7xl mx-auto relative z-10 px-4 sm:px-6">
            <div className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-30">
              {/* Left Content - Left Aligned */}
              <div className="flex-1 text-center lg:text-left max-w-xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-600/30 backdrop-blur-sm border border-purple-500/30 mb-4">
                  <svg className="w-4 h-4 text-purple-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className={`text-sm font-medium text-gray-200`}>
                    Will be available on iOS & Android
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight tracking-tight drop-shadow-2xl">
                  <span className={`text-white`}>Viniyog AI</span>
                  <br />
                  <span className="text-cyan-400">Coming Soon</span>
                </h1>

                <p className={`text-base sm:text-lg md:text-xl mb-8 text-gray-300 font-light opacity-90`}>
                  India&apos;s first gamified AI investing platform.
                </p>

                <button className="mx-auto lg:mx-0 px-8 py-4 rounded-50 bg-black text-white font-semibold text-lg flex items-center gap-2 hover:shadow-2xl hover:scale-105 transition-all border-2 border-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-white bg-clip-padding" style={{backgroundImage: 'linear-gradient(black, black), linear-gradient(to right, #a855f7, #ec4899, white)', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box'}}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                  Register Now
                </button>
              </div>

              {/* Right Content - Coming Soon Image */}
              <div className="flex justify-center lg:justify-end items-center w-full lg:w-auto">
                <img 
                  src="/ComingSoon.png" 
                  alt="Coming Soon" 
                  className="w-full max-w-[240px] lg:max-w-[320px] h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Vinyog App Section */}
        <section className={`py-20 px-6 bg-[#0a0a0f]`}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className={`text-5xl lg:text-6xl font-bold mb-4 text-white`}>
                Why Choose Vinyog App?
              </h2>
              <p className={`text-xl lg:text-2xl text-gray-400`}>
                Everything you need in one powerful app
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Feature 1 */}
              <div className={`rounded-2xl border p-8 text-center bg-gray-800/30 border-white/10`}>
                <div className="w-16 h-16 gradient-purple-pink rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold mb-3 text-white`}>
                  AI-Powered Insights
                </h3>
                <p className={`text-base lg:text-lg text-gray-400`}>
                  Get personalized stock recommendations
                </p>
              </div>

              {/* Feature 2 */}
              <div className={`rounded-2xl border p-8 text-center bg-gray-800/30 border-white/10`}>
                <div className="w-16 h-16 gradient-purple-pink rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold mb-3 text-white`}>
                  Gamification
                </h3>
                <p className={`text-base lg:text-lg text-gray-400`}>
                  Earn badges and level up your skills
                </p>
              </div>

              {/* Feature 3 */}
              <div className={`rounded-2xl border p-8 text-center bg-gray-800/30 border-white/10`}>
                <div className="w-16 h-16 gradient-purple-pink rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold mb-3 text-white`}>
                  Secure Trading
                </h3>
                <p className={`text-base lg:text-lg text-gray-400`}>
                  Bank-grade security for your investments
                </p>
              </div>

              {/* Feature 4 */}
              <div className={`rounded-2xl border p-8 text-center bg-gray-800/30 border-white/10`}>
                <div className="w-16 h-16 gradient-purple-pink rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className={`text-2xl font-bold mb-3 text-white`}>
                  Zero Commission
                </h3>
                <p className={`text-base lg:text-lg text-gray-400`}>
                  Invest without any hidden charges
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Scan for Early Registration Section */}
        <section className={`py-20 px-6 border-t-2 bg-[#0f1420] border-[#1E2939]`}>
          <div className="max-w-6xl mx-auto">
            <div className={`border-2 rounded-3xl p-8 lg:p-12 bg-[#0f1420] border-[#1E2939]`}>
              <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div>
                  <h2 className={`text-4xl lg:text-5xl font-bold mb-6 text-white`}>
                    Scan for Early Registration
                  </h2>
                  <p className={`text-xl lg:text-2xl mb-6 text-gray-400`}>
                    Use your phone&apos;s camera to scan the QR code and download Viniyog instantly.
                  </p>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className={`text-lg lg:text-xl text-gray-300`}>Quick & Easy Setup</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className={`text-lg lg:text-xl text-gray-300`}>₹500 Welcome Bonus</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className={`text-lg lg:text-xl text-gray-300`}>No Hidden Charges</span>
                    </div>
                  </div>
                </div>

                {/* Right Content - QR Code */}
                <div className="flex justify-center">
                  <div className={`p-6 rounded-2xl bg-white`}>
                    <div className="w-48 h-48 bg-white rounded-xl flex items-center justify-center p-4">
                      <img 
                        src="/QR.png" 
                        alt="Scan QR Code" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <p className={`text-center mt-4 text-sm text-gray-900`}>
                      Scan with your phone camera
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What Users Are Saying Section */}
        <section className={`py-20 px-6 border-t-2 bg-[#0a0a0f] border-[#101828]`}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className={`text-5xl lg:text-6xl font-bold mb-4 text-white`}>
                What Users Are Saying
              </h2>
              <p className={`text-xl lg:text-2xl text-gray-400`}>
                Join thousands of happy investors
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Testimonial 1 */}
              <div className={`rounded-2xl border p-6 bg-gray-800/30 border-white/10`}>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className={`text-base mb-4 text-gray-300`}>
                  &quot;Super beginner-friendly!&quot;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border-2 border-purple-500/30">
                    <Image src="https://randomuser.me/api/portraits/men/32.jpg" alt="Aman" width={40} height={40} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className={`font-semibold text-white`}>Aman</p>
                    <p className={`text-sm text-gray-400`}>Age 24</p>
                  </div>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className={`rounded-2xl border p-6 bg-gray-800/30 border-white/10`}>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className={`text-base mb-4 text-gray-300`}>
                  &quot;Finally a site that talks like I do.&quot;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border-2 border-purple-500/30">
                    <Image src="https://randomuser.me/api/portraits/women/68.jpg" alt="Sneha" width={40} height={40} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className={`font-semibold text-white`}>Sneha</p>
                    <p className={`text-sm text-gray-400`}>Age 22</p>
                  </div>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className={`rounded-2xl border p-6 bg-gray-800/30 border-white/10`}>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className={`text-base mb-4 text-gray-300`}>
                  &quot;I use Viniyog ONE before every investment.&quot;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border-2 border-purple-500/30">
                    <Image src="https://randomuser.me/api/portraits/men/45.jpg" alt="Karan" width={40} height={40} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className={`font-semibold text-white`}>Karan</p>
                    <p className={`text-sm text-gray-400`}>Age 28</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section - Ready to start */}
        <section className={`py-20 px-6 border-t-2 bg-[#0f1420] border-[#1E2939]`}>
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 to-pink-600 p-12 text-center">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
              </div>

              <div className="relative z-10">
                {/* Mobile Icon */}
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>

                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                  Ready to start your financial journey?
                </h2>
                
                <p className="text-lg text-white/90 mb-8">
                  Viniyog ONE mobile app is coming soon to iOS & Android
                </p>

                {/* App Store Buttons - Disabled */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                  <button disabled className="flex items-center gap-3 bg-white/20 text-white px-6 py-3 rounded-xl font-semibold cursor-not-allowed opacity-60">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                    <div className="text-left">
                      <div className="text-xs">Coming Soon</div>
                      <div className="text-sm font-bold">App Store</div>
                    </div>
                  </button>

                  <button disabled className="flex items-center gap-3 bg-white/20 text-white px-6 py-3 rounded-xl font-semibold cursor-not-allowed opacity-60">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                    </svg>
                    <div className="text-left">
                      <div className="text-xs">Coming Soon</div>
                      <div className="text-sm font-bold">Google Play</div>
                    </div>
                  </button>
                </div>

                <p className="text-sm text-white/80">
                  Register now to get notified when the app launches • No credit card required
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
