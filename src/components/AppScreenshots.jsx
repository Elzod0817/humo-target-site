import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Smartphone } from 'lucide-react';

export default function AppScreenshots({ t }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const total = t.screens.list.length;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  // Touch Swipe handlers
  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }

    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activeScreen = t.screens.list[currentIndex];

  return (
    <section id="screens" className="py-16 sm:py-24 relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-slate-100 to-[#F8FAFC] dark:from-[#0B0E14] dark:via-[#131822] dark:to-[#0B0E14] transition-colors duration-200">
      {/* Decorative backdrop glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF6B00]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-xs font-bold uppercase tracking-wider mb-4">
            {t.screens.badge}
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
            {t.screens.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-gray-400">
            {t.screens.subtitle}
          </p>
        </div>

        {/* Carousel Container */}
        <div className="flex flex-col items-center">
          {/* Tabs / Pills for direct selection */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8 max-w-xl">
            {t.screens.list.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  currentIndex === idx
                    ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/30 scale-105'
                    : 'bg-white dark:bg-[#181F2C] text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          {/* Phone Mockup Frame */}
          <div 
            className="relative flex items-center justify-center w-full max-w-sm sm:max-w-md select-none touch-pan-y"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Left Button */}
            <button
              onClick={handlePrev}
              className="absolute -left-3 sm:-left-8 z-30 p-2.5 sm:p-3 rounded-full bg-white/95 text-slate-700 hover:bg-[#FF6B00] hover:text-white dark:bg-[#181F2C]/90 dark:text-white border border-slate-200 dark:border-white/10 shadow-xl transition-all duration-200 active:scale-95"
              aria-label={t.screens.prevAria}
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Smartphone Shell */}
            <div className="relative w-[280px] sm:w-[320px] bg-[#161B26] rounded-[40px] p-2.5 sm:p-3 shadow-2xl border-[4px] sm:border-[5px] border-[#2A3447] ring-1 ring-white/10 shadow-black/90">
              {/* Screen Display Container with exact screenshot aspect ratio */}
              <div className="relative w-full aspect-[591/1280] rounded-[30px] sm:rounded-[32px] overflow-hidden bg-[#0B0E14] shadow-inner">
                {t.screens.list.map((item, idx) => (
                  <div
                    key={idx}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-500 ease-in-out ${
                      currentIndex === idx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain object-center"
                      onError={(e) => {
                        // Fallback to .jpg if .png failed
                        if (item.image.endsWith('.png') && !e.target.dataset.triedJpg) {
                          e.target.dataset.triedJpg = "true";
                          e.target.src = item.image.replace('.png', '.jpg');
                        }
                      }}
                      loading="eager"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Button */}
            <button
              onClick={handleNext}
              className="absolute -right-3 sm:-right-8 z-30 p-2.5 sm:p-3 rounded-full bg-white/95 text-slate-700 hover:bg-[#FF6B00] hover:text-white dark:bg-[#181F2C]/90 dark:text-white border border-slate-200 dark:border-white/10 shadow-xl transition-all duration-200 active:scale-95"
              aria-label={t.screens.nextAria}
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Active Screen Caption Info */}
          <div className="mt-8 text-center max-w-sm px-4">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-1">
              {activeScreen.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-400">
              {activeScreen.subtitle}
            </p>

            {/* Indicator Dots */}
            <div className="flex items-center justify-center space-x-2 mt-4">
              {t.screens.list.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === idx
                      ? 'w-6 bg-[#FF6B00]'
                      : 'w-2 bg-slate-300 dark:bg-white/20 hover:bg-slate-400 dark:hover:bg-white/40'
                  }`}
                  aria-label={`Skrinshot ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
