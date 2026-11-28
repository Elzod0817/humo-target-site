import React, { useEffect } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { APP_CONFIG } from '../config';
import { GooglePlayIcon } from './Hero';

export default function DownloadToast({ isOpen, onClose, t }) {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const notice = t.hero.downloadNotice;

  return (
    <div className="fixed bottom-20 sm:bottom-8 right-4 left-4 sm:left-auto sm:right-8 z-50 max-w-md animate-slide-up">
      <div className="bg-white/95 dark:bg-[#131822]/95 backdrop-blur-xl border border-slate-200 dark:border-[#FF6B00]/40 rounded-3xl p-5 shadow-2xl text-slate-900 dark:text-white relative overflow-hidden ring-1 ring-black/5 dark:ring-white/10 transition-colors duration-200">
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF6B00]/15 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-start space-x-3.5 relative z-10">
          {/* Icon */}
          <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-[#1A202C] border border-slate-200 dark:border-[#FF6B00]/30 flex items-center justify-center shrink-0 shadow-md">
            <GooglePlayIcon className="w-6 h-6" />
          </div>

          {/* Texts */}
          <div className="flex-1 pr-6">
            <div className="flex items-center space-x-1.5 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">
                {notice.title}
              </span>
              <Sparkles className="w-3 h-3 text-[#FF8533]" />
            </div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
              {notice.message}
            </h4>
            <p className="text-xs text-slate-600 dark:text-gray-300 mt-1 leading-relaxed">
              {notice.sub}
            </p>

            {/* Telegram channel link */}
            <div className="mt-3.5">
              <a
                href={APP_CONFIG.TELEGRAM_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF5500] hover:from-[#FF771A] hover:to-[#FF6B00] text-white text-xs font-bold transition-all shadow-md shadow-[#FF6B00]/20 active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{notice.action}</span>
              </a>
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-1 right-1 p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:text-gray-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            aria-label={t.legal.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
