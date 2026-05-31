'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, PenSquare, RotateCcw, MessageSquare, Calculator, TrendingUp, PieChart, BookOpen, Target, Building2, Menu, X, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '../contexts/AuthContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function ViniyogAI() {
  const { isAuthenticated, user, logout } = useAuth();
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeMenu, setActiveMenu] = useState('');
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    // Initialize speech recognition
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputValue(transcript);
          setIsRecording(false);
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsRecording(false);
        };

        recognitionRef.current.onend = () => {
          setIsRecording(false);
        };
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const menuItems = [
    { id: 'newchat', icon: MessageSquare, label: 'New Chat', action: () => handleNewChat() },
    { id: 'tools', icon: Calculator, label: 'Tools', action: () => router.push('/tools') },
    { id: 'market', icon: TrendingUp, label: 'Market Trends', action: () => handleComingSoon('Market Trends') },
    { id: 'portfolio', icon: PieChart, label: 'Portfolio Review', action: () => router.push('/portfolio') },
    { id: 'learn', icon: BookOpen, label: 'Learn Investing', action: () => router.push('/education') },
    { id: 'goals', icon: Target, label: 'Set Goals', action: () => handleComingSoon('Set Goals') },
    { id: 'trading', icon: TrendingUp, label: 'Open Trading Account', action: () => handleComingSoon('Open Trading Account') },
    { id: 'bank', icon: Building2, label: 'Open Bank Account', action: () => handleComingSoon('Open Bank Account') },
  ];

  const suggestedQuestions = [
    'Best SIP for ₹5000 per/month',
    'SIP vs FD Comparison',
    'How inflation affect savings'
  ];

  const handleNewChat = () => {
    setMessages([]);
    setActiveMenu('');
  };

  const handleComingSoon = (feature: string) => {
    toast(`${feature} - Coming Soon! 🚀`, {
      style: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#fff',
      },
    });
  };

  const handleMenuAction = async (label: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text: label,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    await sendMessage(label);
  };

  const handleSuggestedQuestion = async (question: string) => {
    // Check if user is authenticated
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    
    const userMessage: Message = {
      id: Date.now().toString(),
      text: question,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    await sendMessage(question);
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;    
    // Check if user is authenticated
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    await sendMessage(inputValue);
  };

  const sendMessage = async (text: string) => {
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: text }),
      });

      const data = await response.json();

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.message || 'Sorry, I encountered an error. Please try again.',
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, I encountered an error. Please try again.',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in your browser. Please use Chrome or Edge.');
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (error) {
        console.error('Error starting speech recognition:', error);
        setIsRecording(false);
      }
    }
  };

  return (
    <div className="flex h-screen bg-[#0a0e1a] text-white overflow-hidden">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed lg:relative z-50 w-64 bg-[#0f1419] border-r border-gray-800 flex flex-col transition-transform duration-300 h-full ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        {/* Logo */}
        <div className="p-4 flex items-center justify-between">
          <Link href="/viniyogai" className="flex items-center cursor-pointer hover:opacity-80 transition-opacity">
            <Image
              src="/ViniyogAILogo.png"
              alt="ViniyogOne AI Logo"
              width={160}
              height={40}
              className="object-contain"
            />
          </Link>
          {/* Close button for mobile */}
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 py-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                item.action();
                setIsSidebarOpen(false);
              }}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-800/50 transition-all duration-200 group"
            >
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                <item.icon className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors" />
              </div>
              <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-16 bg-[#0f1419] border-b border-gray-800 flex items-center justify-between px-4 lg:px-6 gap-4">
          {/* Hamburger Menu Button */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6 text-gray-300" />
          </button>

          <div className="flex items-center gap-3 lg:gap-4 ml-auto">
            {isAuthenticated ? (
              <>
                {/* User Name */}
                <div className="hidden md:flex items-center gap-2">
                  <span className="text-sm font-medium text-white">
                    Hi, {user?.firstName || 'User'}
                  </span>
                </div>
                
                {/* Coins Display */}
                <div className="flex items-center gap-2">
                  <Image
                    src="/Golden coin.png"
                    alt="Coins"
                    width={28}
                    height={28}
                    className="lg:w-8 lg:h-8"
                  />
                  <span className="text-sm font-bold text-white">{user?.credits || 0}</span>
                </div>
                
                {/* Profile Dropdown */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    className="w-9 h-9 lg:w-10 lg:h-10 rounded-full gradient-purple-pink flex items-center justify-center font-bold text-white hover:opacity-90 transition-opacity text-sm lg:text-base"
                  >
                    {user?.firstName?.charAt(0) || 'U'}
                  </button>
                  
                  {isProfileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-xl shadow-lg border bg-gray-900 border-white/10 overflow-hidden z-50">
                      <div className="px-4 py-3 border-b border-white/10">
                        <p className="text-sm font-bold text-white">{user?.firstName} {user?.lastName}</p>
                        <p className="text-xs text-gray-400">{user?.email}</p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setIsProfileDropdownOpen(false);
                          logout();
                        }}
                        className="w-full px-4 py-3 text-left text-sm flex items-center gap-3 transition-colors text-red-400 hover:bg-white/5"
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
                {/* Coins Display without number for non-auth users */}
                <div className="flex items-center gap-2">
                  <Image
                    src="/Golden coin.png"
                    alt="Coins"
                    width={28}
                    height={28}
                    className="lg:w-8 lg:h-8"
                  />
                </div>
                
                {/* Login and Signup Buttons */}
                <Link
                  href="/login?returnUrl=/viniyogai"
                  className="px-4 lg:px-6 py-2 rounded-full gradient-purple-pink text-white font-medium hover:opacity-90 transition-opacity text-sm lg:text-base"
                >
                  Log in
                </Link>
                <Link
                  href="/signup?returnUrl=/viniyogai"
                  className="hidden sm:block px-4 lg:px-6 py-2 rounded-full text-white font-medium hover:bg-gray-800 transition-colors text-sm lg:text-base"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto relative">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center px-4 sm:px-6 py-8">
              <div className="text-center space-y-6 max-w-3xl mx-auto">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
                  <span className="text-pink-500">Hi,</span>
                </h1>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-white">
                  How can I help you Invest today?
                </h2>
                <p className="text-gray-400 text-base sm:text-lg lg:text-xl mt-4">
                  Get personalized investment insights powered by AI. Ask me anything!
                </p>
              </div>
            </div>
          ) : (
            <div className="px-4 sm:px-6 py-6 sm:py-8">
              <div className="max-w-4xl mx-auto space-y-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 sm:px-6 py-3 ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                          : 'bg-gray-800 text-gray-100'
                      }`}
                    >
                      <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">{message.text}</p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-800 rounded-2xl px-4 sm:px-6 py-3">
                      <div className="flex gap-2">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>
          )}
        </div>

        {/* Input Area - Fixed at Bottom like ChatGPT */}
        <div className="sticky bottom-0 p-4 sm:p-6 bg-[#0f1419] border-t border-gray-800">
          <div className="max-w-4xl mx-auto space-y-3 sm:space-y-4">
            {/* Suggested Questions - Only show when no messages */}
            {messages.length === 0 && (
              <div className="flex gap-2 sm:gap-3 justify-center flex-wrap pb-2">
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestedQuestion(question)}
                    className="px-3 sm:px-4 py-2 bg-gray-800/50 hover:bg-gray-700 rounded-full text-xs sm:text-sm text-gray-300 border border-gray-700 transition-all"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {/* Input Box - Increased Height */}
            <div className="relative flex items-center gap-2 sm:gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask anything about investments..."
                  className="w-full bg-gray-800/50 text-white rounded-2xl sm:rounded-3xl px-4 sm:px-6 py-4 sm:py-5 pr-24 sm:pr-32 focus:outline-none focus:ring-2 focus:ring-pink-500 border border-gray-700 text-sm sm:text-base"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 sm:gap-2">
                  <button 
                    onClick={handleVoiceInput}
                    className={`p-2 hover:bg-gray-700 rounded-full transition-colors ${isRecording ? 'bg-red-500 animate-pulse' : ''}`}
                    title={isRecording ? 'Stop recording' : 'Start voice input'}
                  >
                    {isRecording ? (
                      <MicOff className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    ) : (
                      <Mic className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                    )}
                  </button>
                  <button
                    onClick={handleSend}
                    disabled={!inputValue.trim()}
                    className="p-2.5 sm:p-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full hover:from-pink-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
