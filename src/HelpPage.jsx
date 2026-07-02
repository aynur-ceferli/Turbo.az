import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from './i18n/LanguageContext';

export default function HelpPage() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(null);
  const [activeSection, setActiveSection] = useState('faq');

  const toggleItem = (index) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  const faqItems = t('common.help.faqItems') || [];
  const helpItems = activeSection === 'faq'
    ? faqItems
    : faqItems.slice(0, 4);

  const sectionTitle = activeSection === 'faq' ? t('common.help.popularQuestions') : t('common.help.listingSection');

  return (
    <div className="mx-auto max-w-[1200px] px-4 pb-16 pt-10 sm:px-6">
      <section className="relative overflow-hidden rounded-[32px] bg-[#F7F8FA] px-6 py-14 sm:px-10 sm:py-20">
        <div className="pointer-events-none absolute -left-8 top-6 h-24 w-24 rounded-full bg-[#FDE8EF] opacity-80 blur-2xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-20 w-20 rounded-full bg-[#E5F3FF] opacity-80 blur-2xl" />
        <div className="pointer-events-none absolute left-1/2 top-12 h-16 w-16 -translate-x-1/2 rounded-full bg-[#FFF4E5] opacity-80 blur-2xl" />
        <div className="relative text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#6B7280]">{t('common.helpTitle')}</p>
          <h1 className="mt-5 text-4xl font-semibold text-[#212121] sm:text-5xl">{t('common.helpTitle')}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#4B5563] sm:text-base">
            {t('common.helpSubtitle')}
          </p>
        </div>
      </section>

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-6">
          <div className="rounded-[24px] bg-white p-5 shadow-sm shadow-slate-200/50">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-[#6B7280]">{t('common.helpMenu')}</p>
            <nav className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setActiveSection('faq');
                  setActiveIndex(null);
                }}
                className={`block w-full rounded-[18px] px-4 py-3 text-left text-sm font-semibold transition ${activeSection === 'faq' ? 'bg-[#FEF2F2] text-[#B91C1C]' : 'bg-white text-[#374151] hover:bg-[#F8FAFC]'}`}
              >
                {t('common.help.popularQuestions')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveSection('elan');
                  setActiveIndex(null);
                }}
                className={`block w-full rounded-[18px] px-4 py-3 text-left text-sm font-semibold transition ${activeSection === 'elan' ? 'bg-[#FEF2F2] text-[#B91C1C]' : 'bg-white text-[#374151] hover:bg-[#F8FAFC]'}`}
              >
                {t('common.help.listingSection')}
              </button>
            </nav>
          </div>
        </aside>

        <section className="space-y-6">
          <div className="rounded-[32px] bg-white p-6 shadow-sm shadow-slate-200/40 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-[#6B7280]">
              <Link to="/" className="font-semibold text-[#374151] transition hover:text-[#E31937]">{t('common.mainPage')}</Link>
              <span className="text-[#D1D5DB]">•</span>
              <span>{sectionTitle}</span>
            </div>
            <h2 className="text-3xl font-semibold text-[#111827]">{sectionTitle}</h2>
          </div>

          <div className="space-y-4">
            {helpItems.map((item, index) => {
              const isOpen = activeIndex === index;
              return (
                <button
                  key={item.question}
                  type="button"
                  onClick={() => toggleItem(index)}
                  className="group w-full rounded-[24px] border border-[#E5E7EB] bg-white p-5 text-left transition hover:bg-[#F9FAFB]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-base font-semibold text-[#111827]">{item.question}</p>
                    </div>
                    <span className={`ml-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] text-lg font-bold text-[#6B7280] transition-all ${isOpen ? 'rotate-45 bg-[#FEE2E2] text-[#B91C1C]' : 'bg-white'}`}>
                      +
                    </span>
                  </div>
                  {isOpen && (
                    <div className="mt-4 text-sm leading-7 text-[#4B5563]">
                      {item.answer}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
