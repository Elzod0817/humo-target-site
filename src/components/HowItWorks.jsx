import React from 'react';
import { Download, UserCheck, Play } from 'lucide-react';

export default function HowItWorks({ t }) {
  const icons = [
    <Download className="w-6 h-6 text-[#FF6B00]" />,
    <UserCheck className="w-6 h-6 text-[#FF6B00]" />,
    <Play className="w-6 h-6 text-[#FF6B00]" />
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24 relative overflow-hidden bg-white dark:bg-[#0B0E14] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-xs font-bold uppercase tracking-wider mb-4">
            {t.howItWorks.badge}
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
            {t.howItWorks.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-gray-400">
            {t.howItWorks.subtitle}
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 relative">
          {t.howItWorks.steps.map((item, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-[#131822]/80 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none glass-panel-hover rounded-3xl p-6 sm:p-8 flex flex-col relative group transition-all duration-200"
            >
              {/* Step Number Badge */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#FF6B00]/10 border border-[#FF6B00]/25 flex items-center justify-center">
                  {icons[idx] || <Download className="w-6 h-6 text-[#FF6B00]" />}
                </div>
                <span className="text-3xl sm:text-4xl font-black text-slate-200 dark:text-white/10 group-hover:text-[#FF6B00]/30 transition-colors">
                  {item.step}
                </span>
              </div>

              {/* Title & Desc */}
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#FF6B00] transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
