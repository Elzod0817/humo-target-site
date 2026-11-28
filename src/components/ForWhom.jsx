import React from 'react';
import { Check } from 'lucide-react';

export default function ForWhom({ t }) {
  return (
    <section id="for-whom" className="py-16 sm:py-24 relative overflow-hidden bg-[#F8FAFC] dark:bg-[#0B0E14] transition-colors duration-200">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#FF6B00]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-[#FF6B00]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-xs font-bold uppercase tracking-wider mb-4">
            {t.forWhom.badge}
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
            {t.forWhom.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-gray-400">
            {t.forWhom.subtitle}
          </p>
        </div>

        {/* 3 Glassmorphism Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {t.forWhom.cards.map((card, idx) => (
            <div
              key={card.id || idx}
              className="bg-white dark:bg-[#131822]/80 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none glass-panel-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative group overflow-hidden transition-all duration-200"
            >
              {/* Subtle accent hover line on top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#FF6B00]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* 3D Icon Container */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-slate-100 dark:bg-[#181F2C] border border-slate-200 dark:border-white/10 p-1.5 shadow-md group-hover:scale-105 group-hover:border-[#FF6B00]/30 transition-all duration-300 mb-6">
                  <img
                    src={card.icon}
                    alt={card.title}
                    className="w-full h-full object-cover rounded-xl"
                    loading="lazy"
                  />
                </div>

                {/* Card Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-[#FF6B00] transition-colors">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-slate-600 dark:text-gray-300 leading-relaxed mb-6 font-normal">
                  {card.desc}
                </p>
              </div>

              {/* Feature Points */}
              <div className="pt-4 border-t border-slate-100 dark:border-white/[0.06] space-y-2.5">
                {card.points.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-700 dark:text-gray-300">
                    <div className="w-4 h-4 rounded-full bg-[#FF6B00]/15 text-[#FF6B00] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
