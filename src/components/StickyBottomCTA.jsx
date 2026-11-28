import React, { useState, useEffect } from 'react';
import { APP_CONFIG, isGooglePlayLive } from '../config';
import { GooglePlayIcon } from './Hero';
import { ArrowRight } from 'lucide-react';

export default function StickyBottomCTA({ t, onDownloadClick }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Appear when scrolled past hero section (~350px)
      if (window.scrollY > 350) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 p-3 sm:hidden transition-all duration-300 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-white/95 dark:bg-[#131822]/95 backdrop-blur-xl border border-slate-200 dark:border-white/10 p-2.5 rounded-2xl shadow-2xl flex items-center justify-between gap-3 transition-colors duration-200">
        {/* App Logo & Text */}
        <div className="flex items-center space-x-2.5 pl-1.5 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#181F2C] p-1 border border-slate-200 dark:border-white/10 shrink-0 flex items-center justify-center">
            <img 
              src="/assets/brand/logo.png" 
              alt="Humo Logistics" 
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col truncate">
            <span className="text-xs font-bold text-slate-900 dark:text-white truncate">Humo Logistics</span>
            <span className="text-[10px] text-slate-500 dark:text-gray-400 truncate">0% {t.hero.stats.commission}</span>
          </div>
        </div>

        {/* CTA Button */}
        <a
          href={APP_CONFIG.GOOGLE_PLAY_URL}
          onClick={onDownloadClick}
          target={isGooglePlayLive() ? "_blank" : undefined}
          rel={isGooglePlayLive() ? "noopener noreferrer" : undefined}
          className="shrink-0 flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF5500] text-white text-xs font-bold shadow-lg shadow-[#FF6B00]/30 active:scale-95 transition-all cursor-pointer"
        >
          <GooglePlayIcon className="w-4 h-4 shrink-0" />
          <span>{t.footer.stickyBtn || "Yuklab olish"}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
