import React from 'react';
import { Send, Shield, FileText, ArrowUpRight } from 'lucide-react';
import { APP_CONFIG, isGooglePlayLive } from '../config';
import { GooglePlayIcon } from './Hero';

function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer({ t, onOpenLegal, onDownloadClick }) {
  return (
    <footer className="relative bg-slate-100 dark:bg-[#07090E] border-t border-slate-200 dark:border-white/[0.08] overflow-hidden pt-16 pb-28 sm:pb-16 transition-colors duration-200">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-28 bg-[#FF6B00]/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Pre-footer High Conversion Banner */}
        <div className="rounded-3xl p-8 sm:p-12 mb-16 bg-gradient-to-br from-slate-900 to-slate-950 border border-[#FF6B00]/40 shadow-2xl relative overflow-hidden flex flex-col items-center text-center text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6B00]/15 rounded-full blur-[80px] pointer-events-none" />
          
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight mb-4 max-w-xl">
            {t.ctaBanner.title}
          </h2>
          <p className="text-sm sm:text-base text-gray-300 max-w-lg mb-8">
            {t.ctaBanner.desc}
          </p>

          <a
            href={APP_CONFIG.GOOGLE_PLAY_URL}
            onClick={onDownloadClick}
            target={isGooglePlayLive() ? "_blank" : undefined}
            rel={isGooglePlayLive() ? "noopener noreferrer" : undefined}
            className="inline-flex items-center space-x-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#FF6B00] to-[#FF5500] hover:from-[#FF771A] hover:to-[#FF6B00] text-white font-bold text-base sm:text-lg shadow-glow-orange hover:shadow-glow-orange-lg transition-all duration-300 active:scale-95 border border-[#FF8533]/40 cursor-pointer"
          >
            <GooglePlayIcon className="w-6 h-6" />
            <span>{t.ctaBanner.btnText}</span>
          </a>

          <span className="text-xs text-gray-400 mt-3 font-medium">
            {t.ctaBanner.version}
          </span>
        </div>

        {/* Main Footer Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-200 dark:border-white/[0.08]">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#181F2C] p-1.5 border border-slate-200 dark:border-white/10 flex items-center justify-center shadow-sm">
                <img 
                  src="/assets/brand/logo.png" 
                  alt="Humo Logistics" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                Humo <span className="text-[#FF6B00]">Logistics</span>
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-gray-400 max-w-md leading-relaxed font-normal">
              {t.footer.brandDesc}
            </p>
          </div>

          {/* Social Links & Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-gray-400">
              <li>
                <a
                  href={APP_CONFIG.TELEGRAM_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <Send className="w-4 h-4 text-[#2AABEE]" />
                  <span>{t.footer.tgChannel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={APP_CONFIG.TELEGRAM_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <Send className="w-4 h-4 text-[#2AABEE]" />
                  <span>{t.footer.tgSupport}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={APP_CONFIG.INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-[#E1306C]" />
                  <span>{t.footer.instagram}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Documents */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {t.footer.docsTitle}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-gray-400">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="flex items-center space-x-2 hover:text-[#FF6B00] transition-colors text-left cursor-pointer"
                >
                  <Shield className="w-4 h-4 text-slate-400 dark:text-gray-400" />
                  <span>{t.footer.privacyPolicy}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="flex items-center space-x-2 hover:text-[#FF6B00] transition-colors text-left cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-slate-400 dark:text-gray-400" />
                  <span>{t.footer.termsOfService}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-gray-500 gap-4">
          <p>© 2026 Humo Logistics. {t.footer.rightsReserved}</p>
          <p className="text-slate-500 dark:text-gray-600">
            {t.footer.poweredBy}
          </p>
        </div>
      </div>
    </footer>
  );
}
