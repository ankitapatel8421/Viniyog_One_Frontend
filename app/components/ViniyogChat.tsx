"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

const conversations = [
  { role: "ai", text: "Hello! I'm Viniyog AI. I help with SIP planning, tax saving, and portfolio allocation." },
  { role: "user", text: "I have ₹500. Where to invest?" },
  {
    role: "ai",
    text: `Start with a Nifty 50 Index Fund! 📈
• Low cost & minimal risk
• Tracks the top 50 Indian companies
• Great for absolute beginners

You can start a SIP for exactly ₹500/month.`
  },
  { role: "user", text: "How many mutual funds should I hold?" },
  {
    role: "ai",
    text: `📊 Ideal Portfolio
• 5–8 diversified funds

🚩 Avoid
• Holding more than 20 funds
• Sector/thematic funds above 10%

🔄 Best Practices
• Review annually
• Rebalance quarterly`
  },
  { role: "user", text: "Is ELSS better than PPF?" },
  {
    role: "ai",
    text: `ELSS
• 3 year lock-in
• Equity growth

PPF
• 15 year lock-in
• Guaranteed return

💡 Many investors combine both.`
  },
  { role: "user", text: "How much SIP should I invest?" },
  {
    role: "ai",
    text: `Rule of thumb:
Invest 20–30% income

Example:
• 50% Index
• 30% Flexi cap
• 20% Mid cap`
  }
];

export default function ViniyogChatAnimation() {
  const [visibleMessages, setVisibleMessages] = useState<{ role: string, text: string }[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTypingAI, setIsTypingAI] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState(0);

  useEffect(() => {
    // Loop back
    if (step >= conversations.length) {
      const timer = setTimeout(() => {
        setStep(0);
        setVisibleMessages([]);
        setInputValue("");
      }, 4000);
      return () => clearTimeout(timer);
    }

    const currentMsg = conversations[step];

    if (currentMsg.role === "ai") {
      setVisibleMessages(prev => [...prev, { role: "ai", text: "" }]);
      setIsTypingAI(true);

      let i = 0;
      const interval = setInterval(() => {
        setVisibleMessages(prev => {
          const newMsg = [...prev];
          newMsg[newMsg.length - 1].text = currentMsg.text.slice(0, i + 1);
          return newMsg;
        });
        i++;

        if (i >= currentMsg.text.length) {
          clearInterval(interval);
          setIsTypingAI(false);
          // Small pause before user starts typing
          setTimeout(() => setStep(s => s + 1), 1000);
        }
      }, 30); // Slow typing for AI

      return () => clearInterval(interval);
    }
    else if (currentMsg.role === "user") {
      let i = 0;

      const interval = setInterval(() => {
        setInputValue(currentMsg.text.slice(0, i + 1));
        i++;

        if (i >= currentMsg.text.length) {
          clearInterval(interval);
          // Wait a second while looking at the fully typed input
          setTimeout(() => {
            setInputValue("");
            setVisibleMessages(prev => [...prev, currentMsg]);

            // Wait slightly before AI replies
            setTimeout(() => setStep(s => s + 1), 500);
          }, 800);
        }
      }, 50); // Slower typing for simulated human

      return () => clearInterval(interval);
    }

  }, [step]);

  // AUTO SCROLL
  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [visibleMessages, inputValue]);

  return (
    <div className="flex justify-center w-full h-full text-left">
      {/* BIGGER CONTAINER with Image 1 styling */}
      <div className="w-[500px] h-[540px] bg-[#111827] rounded-[40px] border-[12px] border-[#0a0f18] shadow-2xl flex flex-col overflow-hidden relative font-sans">

        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-5 bg-[#111827] z-10 relative">
          <div className="flex items-center gap-3">

            {/* Logo Container with Hover Group */}
            <div className="group relative">
              {/* Hover tooltip */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#1f2937] text-gray-200 text-sm py-2 px-4 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg border border-gray-700 pointer-events-none z-50">
                Click to try Viniyog AI <span className="ml-1">→</span>
              </div>

              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md px-2 py-2 border border-white/10 relative">
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image src="/CompayLogo3.png" alt="logo" width={32} height={32} className="object-contain shadow-sm rounded-full" />
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-white text-base font-bold tracking-tight">Viniyog AI</h3>
              <p className="text-[#34d399] text-sm font-medium">Personal Finance Guide</p>
            </div>
          </div>

          <div className="flex gap-2">
            <div className="w-3.5 h-3.5 bg-[#ef4444] rounded-full" />
            <div className="w-3.5 h-3.5 bg-[#facc15] rounded-full" />
            <div className="w-3.5 h-3.5 bg-[#22c55e] rounded-full" />
          </div>
        </div>

        {/* CHAT AREA */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-6 py-2 space-y-5 scrollbar-thin scrollbar-thumb-gray-700 bg-[#111827]"
        >
          {visibleMessages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} w-full`}>
              {msg.role === "ai" ? (
                <div className="max-w-[85%] text-[15px] leading-relaxed p-4 rounded-2xl rounded-tl-sm bg-[#1f2937] text-gray-100 whitespace-pre-wrap shadow-sm">
                  {msg.text}
                  {i === visibleMessages.length - 1 && isTypingAI && (
                    <span className="inline-block w-1.5 h-4 ml-1 bg-gray-400 animate-pulse align-middle" />
                  )}
                </div>
              ) : (
                <div className="max-w-[85%] text-[15px] leading-relaxed p-4 rounded-2xl rounded-tr-sm bg-blue-600 text-white whitespace-pre-wrap shadow-sm">
                  {msg.text}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* INPUT BAR (like Image 1) */}
        <div className="p-5 bg-[#111827]">
          <div className="flex items-center bg-[#1f2937] rounded-full px-5 h-14 border border-gray-700/50">
            <div className="flex-1 text-[15px] text-gray-200 overflow-hidden font-medium">
              {inputValue ? (
                <>
                  {inputValue}
                  <span className="inline-block w-[2px] h-[18px] bg-blue-400 ml-0.5 animate-pulse align-middle" />
                </>
              ) : (
                <span className="text-gray-500">Ask about investments, savings, taxes...</span>
              )}
            </div>

            <div className="w-10 h-10 flex items-center justify-center bg-transparent rounded-full ml-2">
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 text-blue-500 hover:text-blue-400 transition-colors cursor-pointer"
                fill="currentColor"
              >
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}