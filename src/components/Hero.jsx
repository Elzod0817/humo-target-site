import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { APP_CONFIG, isGooglePlayLive } from '../config';

// Clean, high quality Google Play SVG icon
export function GooglePlayIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M3.609 1.814C3.266 2.176 3.067 2.732 3.067 3.447V20.553C3.067 21.268 3.266 21.824 3.609 22.186L3.681 22.254L13.149 12.786V12.571L3.681 1.103L3.609 1.814Z"
        fill="#00E676"
      />
      <path
        d="M16.305 15.943L13.149 12.786V12.571L16.305 9.414L16.376 9.456L20.124 11.587C21.196 12.196 21.196 13.161 20.124 13.771L16.376 15.901L16.305 15.943Z"
        fill="#FFD54F"
      />
      <path
        d="M16.376 15.902L13.149 12.678L3.609 22.218C3.967 22.599 4.582 22.646 5.284 22.247L16.376 15.902Z"
        fill="#FF3D00"
      />
      <path
        d="M16.376 9.455L5.284 3.11C4.582 2.711 3.967 2.758 3.609 3.139L13.149 12.679L16.376 9.455Z"
        fill="#00B0FF"
      />
    </svg>
  );
}

export default function Hero({ t, onDownloadClick }) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-12 pb-20 sm:py-24">
      {/* Background Video with Poster Fallback */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          src="/assets/video/hero_bg.mp4"
          poster="/assets/images/hero_poster.jpg"
          className="w-full h-full object-cover object-[75%_center] md:object-center brightness-110 contrast-105 scale-105"
        >
          <source src="/assets/video/hero_bg.mp4" type="video/mp4" />
          <source src="/assets/vedio/hero_bg.mp4" type="video/mp4" />
          <source src="/assets/vedio/hero_bg.mp4.mp4" type="video/mp4" />
        </video>

        {/* Lightweight Gradient Overlay - 20-25% at center for maximum truck clarity */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/25 to-black/75" />
        
        {/* Subtle radial glow in brand orange */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-[#FF6B00]/15 rounded-full blur-[120px] pointer-events-none" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Top Trust Badge */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 mb-6 animate-fadeIn drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
          <span className="flex h-2 w-2 rounded-full bg-[#FF6B00] animate-ping" />
          <span className="text-xs sm:text-sm font-semibold text-white">
            {t.hero.badge}
          </span>
        </div>

        {/* Main Headline with High-contrast drop shadow */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15] sm:leading-[1.18] mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          {t.hero.titleStart}
          <span className="text-gradient-orange inline-block">
            {t.hero.titleHighlight}
          </span>
          {t.hero.titleEnd}
        </h1>

        {/* Subtitle / Description with High-contrast drop shadow */}
        <p className="max-w-2xl text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed font-normal mb-8 sm:mb-10 text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          {t.hero.description}
        </p>

        {/* CTA Area */}
        <div className="w-full max-w-md flex flex-col items-center space-y-4 px-4 sm:px-0">
          {/* Main Google Play CTA Button */}
          <a
            href={APP_CONFIG.GOOGLE_PLAY_URL}
            onClick={onDownloadClick}
            target={isGooglePlayLive() ? "_blank" : undefined}
            rel={isGooglePlayLive() ? "noopener noreferrer" : undefined}
            className="group relative w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-5 sm:px-8 py-3.5 sm:py-4.5 rounded-2xl bg-gradient-to-r from-[#FF6B00] to-[#FF5500] hover:from-[#FF771A] hover:to-[#FF6B00] text-white font-bold text-sm sm:text-lg shadow-glow-orange hover:shadow-glow-orange-lg transition-all duration-300 active:scale-[0.98] border border-[#FF8533]/40 cursor-pointer"
          >
            <GooglePlayIcon className="w-5 h-5 sm:w-7 sm:h-7 shrink-0 drop-shadow" />
            <span className="tracking-tight text-center leading-tight">
              {t.hero.ctaPrimary}
            </span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-1 shrink-0 transition-transform group-hover:translate-x-1" />
          </a>

          {/* iOS Note with Telegram link */}
          <div className="flex items-center justify-center flex-wrap gap-1.5 text-xs sm:text-sm text-gray-200 font-normal px-4 text-center leading-relaxed max-w-sm sm:max-w-md drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            <span>{t.hero.iosNoteStart} •</span>
            <a
              href={APP_CONFIG.TELEGRAM_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF8533] hover:text-[#FF6B00] underline font-medium underline-offset-4 decoration-white/20 hover:decoration-[#FF6B00] transition-colors"
            >
              {t.hero.iosNoteAction}
            </a>
          </div>
        </div>

        {/* Stats / Social Proof Cards */}
        <div className="mt-12 sm:mt-16 grid grid-cols-3 gap-2 sm:gap-4 w-full max-w-2xl">
          <div className="p-3 sm:p-4 rounded-2xl bg-white/95 dark:bg-[#131822]/80 border border-slate-200/90 dark:border-white/5 backdrop-blur-md shadow-sm flex flex-col items-center text-center transition-all">
            <span className="text-base sm:text-2xl font-black text-slate-900 dark:text-white">5,000+</span>
            <span className="text-[11px] sm:text-xs text-slate-600 dark:text-gray-400 mt-0.5">
              {t.hero.stats.drivers}
            </span>
          </div>
          <div className="p-3 sm:p-4 rounded-2xl bg-white/95 dark:bg-[#131822]/80 border border-slate-200/90 dark:border-white/5 backdrop-blur-md shadow-sm flex flex-col items-center text-center transition-all">
            <span className="text-base sm:text-2xl font-black text-slate-900 dark:text-white">100%</span>
            <span className="text-[11px] sm:text-xs text-slate-600 dark:text-gray-400 mt-0.5">
              {t.hero.stats.routes}
            </span>
          </div>
          <div className="p-3 sm:p-4 rounded-2xl bg-white/95 dark:bg-[#131822]/80 border border-slate-200/90 dark:border-white/5 backdrop-blur-md shadow-sm flex flex-col items-center text-center transition-all">
            <span className="text-base sm:text-2xl font-black text-[#FF6B00]">0%</span>
            <span className="text-[11px] sm:text-xs text-slate-600 dark:text-gray-400 mt-0.5">
              {t.hero.stats.commission}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
