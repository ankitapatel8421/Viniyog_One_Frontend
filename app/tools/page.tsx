'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PenSquare, MessageSquare, Calculator, TrendingUp, PieChart, BookOpen, Target, Building2, Repeat, FileText, Percent, Flag, GraduationCap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Tools() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!isAuthenticated) {
    return null;
  }

  const menuItems = [
    { id: 'newchat', icon: MessageSquare, label: 'New Chat', action: () => router.push('/viniyogai') },
    { id: 'tools', icon: Calculator, label: 'Tools', action: () => {} },
    { id: 'market', icon: TrendingUp, label: 'Market Trends', action: () => {} },
    { id: 'portfolio', icon: PieChart, label: 'Portfolio Review', action: () => {} },
    { id: 'learn', icon: BookOpen, label: 'Learn Investing', action: () => {} },
    { id: 'goals', icon: Target, label: 'Set Goals', action: () => {} },
    { id: 'trading', icon: TrendingUp, label: 'Open Trading Account', action: () => {} },
    { id: 'bank', icon: Building2, label: 'Open Bank Account', action: () => {} },
  ];

  const tools = [
    {
      name: 'SIP Calculator',
      description: 'See how regular investing grows over time',
      icon: Repeat,
      color: 'from-blue-500/20 to-blue-600/20',
      iconBg: 'bg-blue-500/20',
      available: true,
    },
    {
      name: 'FD Calculator',
      description: 'Compare fixed deposit returns easily',
      icon: FileText,
      color: 'from-green-500/20 to-green-600/20',
      iconBg: 'bg-green-500/20',
      available: true,
    },
    {
      name: 'Inflation Calculator',
      description: 'Understand how inflation affects your money',
      icon: Percent,
      color: 'from-orange-500/20 to-orange-600/20',
      iconBg: 'bg-orange-500/20',
      available: true,
    },
    {
      name: 'Goal Planner',
      description: 'Coming Soon',
      icon: Flag,
      color: 'from-gray-500/20 to-gray-600/20',
      iconBg: 'bg-gray-500/20',
      available: false,
    },
    {
      name: 'Education planning',
      description: 'Coming Soon',
      icon: GraduationCap,
      color: 'from-gray-500/20 to-gray-600/20',
      iconBg: 'bg-gray-500/20',
      available: false,
    },
  ];

  return (
    <div className="flex h-screen bg-[#0a0e1a] text-white overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-[#0f1419] border-r border-gray-800 flex flex-col">
        {/* Logo */}
        <Link href="/" className="p-4 flex items-center cursor-pointer hover:bg-gray-800/30 transition-colors">
          <Image
            src="/ViniyogLogoName.png"
            alt="ViniyogOne Logo"
            width={160}
            height={40}
            className="object-contain"
          />
        </Link>

        {/* Menu Items */}
        <div className="flex-1 py-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={item.action}
              className={`w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-800/50 transition-all duration-200 group relative ${
                item.id === 'tools' ? 'bg-gray-800/30' : ''
              }`}
            >
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                <item.icon className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
              </div>
              
              {/* Tooltip on hover */}
              <span className="text-sm text-gray-400 group-hover:text-white transition-colors opacity-0 group-hover:opacity-100 absolute left-16 whitespace-nowrap">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-16 bg-[#0f1419] border-b border-gray-800 flex items-center justify-end px-6 gap-4">
          {/* User Name */}
          <div className="hidden lg:flex items-center gap-2">
            <span className="text-sm font-medium text-white">
              Hi, {user?.firstName || 'User'}
            </span>
          </div>
          
          {/* Coins Display */}
          <div className="flex items-center gap-2">
            <Image
              src="/Golden coin.png"
              alt="Coins"
              width={32}
              height={32}
            />
            <span className="text-sm font-bold text-white">{user?.credits || 0}</span>
          </div>
          
          {/* Profile Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
              className="w-10 h-10 rounded-full gradient-purple-pink flex items-center justify-center font-bold text-white hover:opacity-90 transition-opacity"
            >
              {user?.firstName?.charAt(0) || 'U'}
            </button>
            
            {isProfileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl shadow-lg border bg-gray-900 border-white/10 overflow-hidden">
                <div className="px-4 py-3 border-b border-white/10">
                  <p className="text-sm font-bold text-white">{user?.firstName} {user?.lastName}</p>
                  <p className="text-xs text-gray-400">{user?.email}</p>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setIsProfileDropdownOpen(false);
                    router.push('/');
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
        </div>

        {/* Tools Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <button
                onClick={() => router.push('/viniyogai')}
                className="flex items-center gap-2 text-pink-500 hover:text-pink-400 transition-colors mb-4"
              >
                <PenSquare className="w-5 h-5" />
                <span className="text-sm">New Chat</span>
              </button>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                Investment Tools
              </h1>
              <p className="text-gray-400 mt-2">Calculators and planners for smart investing</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tools.map((tool, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-br ${tool.color} backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-gray-600 transition-all ${
                    tool.available ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed opacity-70'
                  }`}
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className={`w-16 h-16 ${tool.iconBg} rounded-full flex items-center justify-center`}>
                      <tool.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">{tool.name}</h3>
                      <p className="text-sm text-gray-300">{tool.description}</p>
                    </div>
                    <button
                      disabled={!tool.available}
                      className={`w-full py-3 rounded-lg font-medium transition-all ${
                        tool.available
                          ? 'bg-green-600 hover:bg-green-700 text-white'
                          : 'bg-red-900/50 text-red-300 cursor-not-allowed'
                      }`}
                    >
                      {tool.available ? 'Calculate' : 'Coming Soon'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
