import React from 'react';
import { Percent, ShieldCheck, Globe2 } from 'lucide-react';

export default function WhyUs({ t }) {
  const icons = [
    <Percent className="w-7 h-7 text-[#FF6B00]" />,
    <ShieldCheck className="w-7 h-7 text-[#FF6B00]" />,
    <Globe2 className="w-7 h-7 text-[#FF6B00]" />
  ];

  return (
    <section id="why-us" className="py-16 sm:py-24 relative overflow-hidden bg-[#F8FAFC] dark:bg-[#0D111A] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/20 text-[#FF6B00] text-xs font-bold uppercase tracking-wider mb-4">
            {t.whyUs.badge}
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
            {t.whyUs.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-gray-400">
            {t.whyUs.subtitle}
          </p>
        </div>

        {/* 3 Main Advantages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {t.whyUs.benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-[#131822] hover:bg-slate-50 dark:hover:bg-[#181F2C] border border-slate-200 dark:border-white/[0.08] hover:border-[#FF6B00]/40 rounded-3xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between group shadow-sm dark:shadow-lg"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {icons[idx]}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-[#FF6B00] transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-gray-400 leading-relaxed font-normal">
                  {benefit.desc}
                </p>
              </div>

              {/* Verified Tag / Mini Pill */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center space-x-2 text-xs text-[#FF8533] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]" />
                <span>{t.whyUs.guarantee}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
