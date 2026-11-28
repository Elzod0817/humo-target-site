import React from 'react';
import { Send, Globe } from 'lucide-react';
import { APP_CONFIG } from '../config';

export default function Header({ lang, setLang, t }) {
  const toggleLang = (target) => {
    setLang(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B0E14]/85 backdrop-blur-xl border-b border-white/[0.08] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a 
          href="/" 
          onClick={(e) => { 
            e.preventDefault(); 
            window.scrollTo({ top: 0, behavior: 'smooth' }); 
          }} 
          className="flex items-center space-x-3 group"
        >
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#181F2C] to-[#131822] p-1.5 border border-white/10 group-hover:border-[#FF6B00]/50 transition-colors shadow-sm flex items-center justify-center overflow-hidden">
            <img 
              src="/assets/brand/logo.png" 
              alt="Humo Logistics Logo" 
              className="w-full h-full object-contain"
              onError={(e) => {
                // Fallback to .png.png if needed
                if (!e.target.dataset.triedFallback) {
                  e.target.dataset.triedFallback = "true";
                  e.target.src = "/assets/brand/logo.png.png";
                }
              }}
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center space-x-1.5">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-[#FF6B00] transition-colors">
                Humo
              </span>
              <span className="font-bold text-lg sm:text-xl tracking-tight text-[#FF6B00]">
                Logistics
              </span>
            </div>
            <span className="text-[10px] text-gray-400 font-medium tracking-wide hidden sm:inline-block">
              {t.header.badge}
            </span>
          </div>
        </a>

        {/* Right side controls: Lang switcher + Telegram Support */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* UZ / RU Language Switcher */}
          <div className="flex items-center bg-[#131822] p-1 rounded-full border border-white/10 text-xs font-semibold">
            <button
              onClick={() => toggleLang('uz')}
              className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
                lang === 'uz'
                  ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/30 font-bold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              UZ
            </button>
            <button
              onClick={() => toggleLang('ru')}
              className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
                lang === 'ru'
                  ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/30 font-bold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              RU
            </button>
          </div>

          {/* Telegram Contact CTA */}
          <a
            href={APP_CONFIG.TELEGRAM_SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs sm:text-sm font-medium text-white transition-all active:scale-95"
          >
            <Send className="w-3.5 h-3.5 text-[#2AABEE]" />
            <span>{t.header.contactBtn}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
