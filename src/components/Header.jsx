import React from 'react';
import { Send, Sun, Moon } from 'lucide-react';
import { APP_CONFIG } from '../config';

export default function Header({ lang, setLang, t, theme, toggleTheme }) {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-[#0B0E14]/85 backdrop-blur-xl border-b border-slate-200 dark:border-white/[0.08] transition-all duration-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo & Name */}
        <a 
          href="/" 
          onClick={(e) => { 
            e.preventDefault(); 
            window.scrollTo({ top: 0, behavior: 'smooth' }); 
          }} 
          className="flex items-center space-x-2 sm:space-x-3 group shrink-0 min-w-0"
        >
          <div className="relative w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-slate-100 dark:bg-[#181F2C] p-1 sm:p-1.5 border border-slate-200 dark:border-white/10 group-hover:border-[#FF6B00]/50 transition-colors shadow-sm flex items-center justify-center overflow-hidden shrink-0">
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
          <div className="flex flex-col truncate">
            <div className="flex items-center space-x-1 sm:space-x-1.5">
              <span className="font-extrabold text-sm sm:text-xl tracking-tight text-slate-900 dark:text-white group-hover:text-[#FF6B00] transition-colors">
                Humo
              </span>
              <span className="font-bold text-sm sm:text-xl tracking-tight text-[#FF6B00]">
                Logistics
              </span>
            </div>
            <span className="text-[10px] text-slate-500 dark:text-gray-400 font-medium tracking-wide hidden sm:inline-block">
              {t.header.badge}
            </span>
          </div>
        </a>

        {/* Right side controls: Lang switcher + Theme Toggle + Telegram Support */}
        <div className="flex items-center space-x-1.5 sm:space-x-2.5 shrink-0">
          {/* UZ / RU Language Switcher */}
          <div className="flex items-center bg-slate-100 dark:bg-[#131822] p-0.5 sm:p-1 rounded-full border border-slate-200 dark:border-white/10 text-[11px] sm:text-xs font-semibold shadow-sm dark:shadow-none">
            <button
              type="button"
              onClick={() => setLang('uz')}
              className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full transition-all duration-200 cursor-pointer ${
                lang === 'uz'
                  ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/30 font-bold'
                  : 'text-slate-500 hover:text-slate-900 dark:text-gray-400 dark:hover:text-white'
              }`}
            >
              UZ
            </button>
            <button
              type="button"
              onClick={() => setLang('ru')}
              className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full transition-all duration-200 cursor-pointer ${
                lang === 'ru'
                  ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/30 font-bold'
                  : 'text-slate-500 hover:text-slate-900 dark:text-gray-400 dark:hover:text-white'
              }`}
            >
              RU
            </button>
          </div>

          {/* Theme Toggle Button (Sun / Moon) */}
          <button
            type="button"
            onClick={toggleTheme}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 dark:bg-[#131822] dark:hover:bg-[#181F2C] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-amber-400 transition-all duration-200 active:scale-90 shadow-sm"
            aria-label={theme === 'dark' ? "Kunduzgi rejim" : "Tungi rejim"}
            title={theme === 'dark' ? "Kunduzgi rejim" : "Tungi rejim"}
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700" />
            )}
          </button>

          {/* Telegram Contact CTA */}
          <a
            href={APP_CONFIG.TELEGRAM_SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 sm:space-x-1.5 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 dark:bg-white/5 dark:hover:bg-white/10 dark:border-white/10 text-[11px] sm:text-xs font-semibold dark:text-white transition-all active:scale-95 shrink-0 shadow-sm dark:shadow-none"
          >
            <Send className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#2AABEE]" />
            <span>{t.header.contactBtn}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
