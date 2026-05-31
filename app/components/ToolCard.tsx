'use client';

import { useTheme } from '../contexts/ThemeContext';
import { useState } from 'react';

interface ToolCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  bgColor: string;
}

export default function ToolCard({ icon, title, description, bgColor }: ToolCardProps) {
  const { theme } = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  
  // Extract color from bgColor class and get border color
  const getColorFromBgClass = (bgClass: string) => {
    const colorMatch = bgClass.match(/bg-(\w+)-/);
    return colorMatch ? colorMatch[1] : 'purple';
  };
  
  const color = getColorFromBgClass(bgColor);
  
  // Get actual border color based on color name
  const getBorderColor = () => {
    if (color === 'blue') return 'border-blue-500';
    if (color === 'green') return 'border-green-500';
    if (color === 'orange') return 'border-orange-500';
    return 'border-purple-500';
  };
  
  return (
    <div 
      className={`rounded-lg p-6 lg:p-8 border-2 transition-all group ${
        theme === 'dark' 
          ? `bg-[#1a1a2e] ${isHovered ? getBorderColor() : 'border-white/5'}` 
          : `bg-white ${isHovered ? getBorderColor() : 'border-gray-200'}`
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`w-14 h-14 ${bgColor} rounded-lg flex items-center justify-center mb-6 mx-auto`}>
        {icon}
      </div>
      <h3 className={`text-xl lg:text-2xl font-bold mb-3 text-center text-white`}>{title}</h3>
      <p className={`mb-6 text-sm lg:text-base text-center text-gray-400`}>{description}</p>
      <div className="flex items-center justify-center">
        <button className="text-purple-400 font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
          Calculate
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
