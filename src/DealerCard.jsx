import { useState } from 'react';
import { useLanguage } from './i18n/LanguageContext';

export function DealerCard({ dealer }) {
  const { t } = useLanguage();
  const [showPhone, setShowPhone] = useState(false);

  return (
    <article className="group overflow-hidden rounded-3xl bg-white border border-[#EEEEEE] shadow-sm transition-all duration-300 hover:shadow-lg hover:translate-y-[-2px]">
      {/* Header with Logo and Badge */}
      <div className="p-5 border-b border-[#F3F3F3] flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#F3F3F3] flex items-center justify-center text-2xl">
            {dealer.logo}
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-[#212121] text-base leading-tight">{dealer.name}</h3>
            <p className="text-xs text-[#6B6B6B] mt-1">{dealer.listingCount} {t('common.listingsCount')}</p>
          </div>
        </div>
        {dealer.official && (
          <span className="bg-[#E31937] text-white text-xs font-semibold px-2 py-1 rounded-[4px]">
            {t('common.official')}
          </span>
        )}
      </div>

      {/* Description */}
      <div className="px-5 pt-4 pb-3">
        <p className="text-sm text-[#4A4A4A] line-clamp-2">{dealer.description}</p>
      </div>

      {/* Address */}
      <div className="px-5 py-3 text-xs text-[#6B6B6B] flex items-start gap-2">
        <span className="text-base mt-0.5">📍</span>
        <span className="flex-1">{dealer.address}</span>
      </div>
      {/* Phone Button */}
      <div className="px-5 pb-5 pt-3 border-t border-[#F3F3F3]">
        <button
          onClick={() => setShowPhone(!showPhone)}
          className="w-full rounded-2xl bg-[#E31937] text-white font-semibold py-3 text-sm transition-colors shadow-sm hover:bg-[#c41730] active:bg-[#b01428]"
        >
          {showPhone ? dealer.phone : t('common.showPhone')}
        </button>
      </div>
    </article>
  );
}
