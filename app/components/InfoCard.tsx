'use client';

import React from 'react';

interface InfoCardProps {
  icon: React.ReactNode;
  iconBgColor: string;
  iconColor: string;
  title: string;
  description: string;
  theme: 'dark' | 'light';
}

export default function InfoCard({ icon, iconBgColor, iconColor, title, description, theme }: InfoCardProps) {
  return (
    <div className={`rounded-2xl border p-8 transition-all hover:border-purple-500/50 bg-gray-800/30 border-white/10`}>
      <div className="flex items-start mb-6">
        <div className={`w-16 h-16 ${iconBgColor} rounded-2xl flex items-center justify-center ${iconColor}`}>
          {icon}
        </div>
      </div>
      <h3 className={`text-2xl font-bold mb-4 text-white`}>
        {title}
      </h3>
      <p className={`text-base text-gray-400`}>
        {description}
      </p>
    </div>
  );
}
