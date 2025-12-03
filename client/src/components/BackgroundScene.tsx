import React from 'react';
import { useTheme } from '@/components/theme-provider';

export default function BackgroundScene() {
  const { theme } = useTheme();

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden transition-colors duration-500">
      {/* Dark Mode Background */}
      <div 
        className={`absolute inset-0 transition-opacity duration-500 ${
          theme === 'dark' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <img 
          src="/assets/dark-bg.png" 
          alt="Dark Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Light Mode Background */}
      <div 
        className={`absolute inset-0 transition-opacity duration-500 ${
          theme === 'light' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <img 
          src="/assets/light-bg.png" 
          alt="Light Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/10" />
      </div>
    </div>
  );
}
