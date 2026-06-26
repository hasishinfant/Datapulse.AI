import React from 'react';
import searchIcon from '../assets/icons/search.svg';

export default React.memo(function Header() {
  return (
    <header className="border-b border-main bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-accent rounded-sm shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
          <span className="font-mono font-bold tracking-tight text-lg">DataPulse.AI</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted">
          <a href="#platform" className="hover:text-main transition-colors flex items-center gap-1">
             Platform
          </a>
          <a href="#network" className="hover:text-main transition-colors flex items-center gap-1">
             Network
          </a>
          <a href="#pricing" className="hover:text-main transition-colors flex items-center gap-1">
             Pricing
          </a>
        </nav>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <img src={searchIcon} className="w-5 h-5 invert opacity-80" alt="Search" />
          </button>
          <button className="bg-white text-black px-4 py-2 rounded-md text-sm font-semibold hover:bg-gray-200 transition-colors">
            Start Assessment
          </button>
        </div>
      </div>
    </header>
  );
});
