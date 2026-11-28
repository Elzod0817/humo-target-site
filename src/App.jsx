import React, { useState, useEffect } from 'react';
import { translations } from './translations';
import { isGooglePlayLive } from './config';
import Header from './components/Header';
import Hero from './components/Hero';
import ForWhom from './components/ForWhom';
import AppScreenshots from './components/AppScreenshots';
import HowItWorks from './components/HowItWorks';
import WhyUs from './components/WhyUs';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import StickyBottomCTA from './components/StickyBottomCTA';
import LegalModal from './components/LegalModal';
import DownloadToast from './components/DownloadToast';

export default function App() {
  const [lang, setLang] = useState('uz');
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') return saved;
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light'; // Standard default: Light Mode
  });

  const [legalModal, setLegalModal] = useState({ isOpen: false, type: 'privacy' });
  const [isToastOpen, setIsToastOpen] = useState(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const t = translations[lang] || translations.uz;

  const handleOpenLegal = (type) => {
    setLegalModal({ isOpen: true, type });
  };

  const handleCloseLegal = () => {
    setLegalModal((prev) => ({ ...prev, isOpen: false }));
  };

  const handleDownloadClick = (e) => {
    if (!isGooglePlayLive()) {
      e.preventDefault();
      setIsToastOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0E14] text-slate-900 dark:text-white flex flex-col font-sans selection:bg-[#FF6B00] selection:text-white transition-colors duration-200">
      {/* Sticky Header */}
      <Header 
        lang={lang} 
        setLang={setLang} 
        t={t} 
        theme={theme} 
        toggleTheme={toggleTheme} 
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero t={t} onDownloadClick={handleDownloadClick} />

        {/* 2. For Whom (Glassmorphism Cards) */}
        <ForWhom t={t} />

        {/* 3. App Screenshots Carousel inside Phone Mockup */}
        <AppScreenshots t={t} />

        {/* 4. How It Works (3 Steps) */}
        <HowItWorks t={t} />

        {/* 5. Why Humo Logistics (3 Benefits) */}
        <WhyUs t={t} />

        {/* 6. FAQ Accordion */}
        <FAQ t={t} />
      </main>

      {/* Footer & Pre-footer CTA */}
      <Footer 
        t={t} 
        onOpenLegal={handleOpenLegal} 
        onDownloadClick={handleDownloadClick} 
      />

      {/* Floating Bottom Sticky CTA for Mobile Screens */}
      <StickyBottomCTA 
        t={t} 
        onDownloadClick={handleDownloadClick} 
      />

      {/* Download Notification Toast (Shown when Google Play link is coming soon) */}
      <DownloadToast
        isOpen={isToastOpen}
        onClose={() => setIsToastOpen(false)}
        t={t}
      />

      {/* Privacy Policy & Terms Modal */}
      <LegalModal
        isOpen={legalModal.isOpen}
        type={legalModal.type}
        onClose={handleCloseLegal}
        lang={lang}
      />
    </div>
  );
}
