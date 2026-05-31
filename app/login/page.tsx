"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "../contexts/AuthContext";
import { authService } from "@/lib/auth";
import toast from 'react-hot-toast';
import TutorialModal from "../components/TutorialModal";

export default function LoginPage() {
  const router = useRouter();
  const { login, isAuthenticated } = useAuth();
  const [returnUrl, setReturnUrl] = useState("/");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);

  useEffect(() => {
    document.documentElement.style.backgroundColor = '#0a0a0f';
    document.body.style.backgroundColor = '#0a0a0f';
    return () => {
      document.documentElement.style.backgroundColor = '';
      document.body.style.backgroundColor = '';
    };
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const url = params.get('returnUrl');
    if (url) setReturnUrl(url);
  }, []);

  useEffect(() => {
    if (isAuthenticated) router.push("/");
  }, [isAuthenticated, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error("Please enter both email and password");
      return;
    }
    try {
      setLoading(true);
      const response = await login(formData.email, formData.password);
      if (response?.streakMessage) {
        toast.success(response.streakMessage, { duration: 4000 });
      } else {
        toast.success("Welcome back! 🎉");
      }
      const hasSeenTutorial = localStorage.getItem('hasSeenTutorial');
      if (!hasSeenTutorial) {
        setShowTutorial(true);
        localStorage.setItem('hasSeenTutorial', 'true');
      } else {
        router.push(returnUrl);
      }
    } catch (err: any) {
      console.error('Login error:', err);
      const errorMessage = err.response?.data?.message || err.message || "Login failed. Please check your credentials.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    // Redirect to backend Google OAuth endpoint
    window.location.href = `${API_URL}/api/auth/google`;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col font-sans selection:bg-pink-500/30">
      
      {/* Exact Header Design from Image 4/5 */}
      <nav className="w-full p-4 flex justify-between items-center border-b border-white/5 bg-[#0a0a0f]">
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <img src="./ViniyogLogoName.png" alt="Viniyog One" className="h-10 w-auto" />
        </Link>
        <button className="text-pink-500 hover:opacity-80 transition-opacity p-2">
           <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
             <path d="M12 16l4-4h-3V4h-2v8H8l4 4zm9 4v-2H3v2h18z" />
           </svg>
        </button>
      </nav>

      <div className="flex-1 flex flex-col items-center justify-start pt-12 px-4 pb-12">
        <div className="w-full max-w-[440px]">
          
          {/* Welcome Text matching Image 4 */}
          <div className="mb-10 ml-1">
            <h1 className="text-4xl font-bold text-white mb-1 tracking-tight">Welcome Back!</h1>
            <p className="text-gray-400 text-base">Sign in to your account</p>
          </div>

          {/* Login Card matching Image 4/5 */}
          <div className="bg-[#11111a] border border-white/10 rounded-lg p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="mb-8">
              <h2 className="text-3xl font-semibold text-white mb-2">Sign-In</h2>
              <p className="text-sm text-gray-500">Enter your credentials to access your dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-widest">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-transparent transition-all placeholder:text-gray-600 hover:border-white/20"
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest">Password</label>
                  <Link href="/forgot-password" className="text-xs text-pink-500 hover:text-pink-400 transition-colors font-medium">
                    Forgot?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/50 focus:border-transparent transition-all placeholder:text-gray-600 hover:border-white/20"
                    required
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-help">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                       <path strokeWidth="2" d="M12 16v-4m0-4h.01"/>
                    </svg>
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 bg-gradient-to-r from-[#9d33f5] to-[#f533a3] text-white font-bold rounded-lg hover:opacity-90 transition-all active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed mt-2 shadow-lg shadow-pink-500/20"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing...
                  </span>
                ) : 'Sign In'}
              </button>
            </form>

            {/* "Or Continue With" Divider */}
            <div className="relative my-10">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/5"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-tighter">
                <span className="bg-[#11111a] px-4 text-gray-500 font-medium">Or Continue With</span>
              </div>
            </div>

            {/* Social Auth Section */}
            <div className="space-y-6">
              <button 
                type="button"
                onClick={handleGoogleLogin}
                className="w-full py-3.5 px-4 bg-white text-gray-900 font-semibold rounded-lg flex items-center justify-center gap-3 hover:bg-gray-50 transition-all shadow-md hover:shadow-lg border border-gray-200"
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
                Continue with Google
              </button>

              {/* LinkedIn, FB, X buttons matching Image 4 */}
              <div className="flex justify-center gap-6 mt-2">
                <SocialIcon color="#0077b5" icon="linkedin" comingSoon />
                <SocialIcon color="#1877f2" icon="facebook" comingSoon />
                <SocialIcon color="#000000" icon="x" border comingSoon />
              </div>
            </div>
          </div>

          <p className="mt-12 text-center text-sm text-gray-500">
            Create a new account, <Link href="/signup" className="text-pink-500 hover:text-pink-400 font-bold transition-colors">Sign-up Here</Link>
          </p>
        </div>
      </div>

      <TutorialModal 
        isOpen={showTutorial} 
        onClose={() => { 
          setShowTutorial(false); 
          router.push(returnUrl); 
        }} 
      />
    </div>
  );
}

function SocialIcon({ color, icon, border, comingSoon }: { color: string, icon: string, border?: boolean, comingSoon?: boolean }) {
  const icons: any = {
    linkedin: <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>,
    facebook: <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>,
    x: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  };

  return (
    <div className="relative group">
      <button 
        title={comingSoon ? "Coming Soon" : ""}
        className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${comingSoon ? 'cursor-not-allowed grayscale-[0.5]' : 'hover:scale-110'} ${border ? 'border border-white/20' : ''}`} 
        style={{ backgroundColor: color }}
      >
        <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
          {icons[icon]}
        </svg>
      </button>
    </div>
  );
}