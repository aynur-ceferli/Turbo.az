import { useState, useMemo } from 'react';
import { dealersData, dealerBrands } from './dealers';
import { DealerCard } from './DealerCard';
import { useLanguage } from './i18n/LanguageContext';

export function DealersPage() {
  const { t } = useLanguage();
  const [searchDealer, setSearchDealer] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('Hamısı');
  const [officialOnly, setOfficialOnly] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  const filteredDealers = useMemo(() => {
    let results = dealersData;

    // Filter by search
    if (searchDealer.trim()) {
      results = results.filter((dealer) =>
        dealer.name.toLowerCase().includes(searchDealer.toLowerCase())
      );
    }

    // Filter by brand
    if (selectedBrand !== 'Hamısı') {
      results = results.filter(
        (dealer) => dealer.brand === selectedBrand || dealer.brand === ''
      );
    }

    // Filter by official
    if (officialOnly) {
      results = results.filter((dealer) => dealer.official);
    }

    // Sorting
    if (sortBy === 'nameAsc') {
      results = [...results].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'nameDesc') {
      results = [...results].sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === 'listingsDesc') {
      results = [...results].sort((a, b) => b.listingCount - a.listingCount);
    } else if (sortBy === 'listingsAsc') {
      results = [...results].sort((a, b) => a.listingCount - b.listingCount);
    } else if (sortBy === 'official') {
      results = [...results].sort((a, b) => (b.official ? 1 : 0) - (a.official ? 1 : 0));
    }

    return results;
  }, [searchDealer, selectedBrand, officialOnly, sortBy]);

  return (
    <div className="min-h-screen bg-[#F3F3F3] text-[#212121]">
      <div className="w-full px-4 sm:px-6">
        {/* Page Title */}
        <div className="mt-6 mb-8">
          <h1 className="text-4xl font-bold text-[#212121] tracking-tight">{t('header.dealers').toUpperCase()}</h1>
          <p className="text-[#6B6B6B] mt-2">
            {filteredDealers.length} {t('common.dealersCount')}
          </p>
        </div>

        {/* Filters Section */}
        <div className="mb-8 rounded-[12px] bg-white p-4 shadow-sm border border-[#EEEEEE]">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
            {/* Brand Filter */}
            <div>
              <label className="block text-sm font-semibold text-[#212121] mb-2">
                {t('common.brand')}
              </label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full rounded-[8px] border border-[#DDDDDD] bg-white px-3 py-2.5 text-sm text-[#212121] outline-none transition focus:border-[#E31937] focus:ring-2 focus:ring-[#E31937]/20"
              >
                {dealerBrands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Input */}
            <div>
              <label className="block text-sm font-semibold text-[#212121] mb-2">
                {t('common.dealerSearch')}
              </label>
              <input
                type="text"
                value={searchDealer}
                onChange={(e) => setSearchDealer(e.target.value)}
                placeholder={t('common.dealerPlaceholder')}
                className="w-full rounded-[8px] border border-[#DDDDDD] bg-white px-3 py-2.5 text-sm text-[#212121] outline-none transition focus:border-[#E31937] focus:ring-2 focus:ring-[#E31937]/20"
              />
            </div>

            {/* Official Filter */}
            <div className="flex items-end gap-2">
              <label className="flex cursor-pointer items-center gap-2 rounded-[8px] border border-[#DDDDDD] px-3 py-2.5 text-sm transition hover:bg-[#F3F3F3]">
                <input
                  type="checkbox"
                  checked={officialOnly}
                  onChange={(e) => setOfficialOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]"
                />
                <span className="font-semibold text-[#212121]">{t('common.officialOnly')}</span>
              </label>
            </div>

            {/* Sorting */}
            <div>
              <label className="block text-sm font-semibold text-[#212121] mb-2">
                {t('common.sort')}
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-[8px] border border-[#DDDDDD] bg-white px-3 py-2.5 text-sm text-[#212121] outline-none transition focus:border-[#E31937] focus:ring-2 focus:ring-[#E31937]/20"
              >
                <option value="default">{t('common.sort')}</option>
                <option value="official">{t('common.official')} {t('common.dealersCount')}</option>
                <option value="listingsDesc">{t('common.listingsCount')} (çox)</option>
                <option value="listingsAsc">{t('common.listingsCount')} (az)</option>
                <option value="nameAsc">Ad (A-Z)</option>
                <option value="nameDesc">Ad (Z-A)</option>
              </select>
            </div>
          </div>
          
          {/* Search and Reset Buttons */}
          <div className="mt-4 flex gap-2 flex-wrap">
            <button
              onClick={() => {
                setSearchDealer('');
                setSelectedBrand('Hamısı');
                setOfficialOnly(false);
                setSortBy('default');
              }}
              className="rounded-[8px] border border-[#DDDDDD] bg-white px-4 py-2.5 text-sm font-semibold text-[#4A4A4A] transition hover:border-[#E31937] hover:text-[#E31937]"
            >
              {t('common.reset')}
            </button>
            <button
              onClick={() => {}}
              className="rounded-[8px] bg-[#E31937] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c7172d]"
            >
              {t('common.search')}
            </button>
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 text-sm text-[#6B6B6B]">
          {t('common.dealerResults')}: <span className="font-semibold text-[#E31937]">{filteredDealers.length}</span> {t('common.dealerResultsSuffix')}
        </div>

        {/* Dealers Grid */}
        {filteredDealers.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 pb-8">
            {filteredDealers.map((dealer) => (
              <DealerCard key={dealer.id} dealer={dealer} />
            ))}
          </div>
        ) : (
          <div className="rounded-[12px] bg-white p-12 text-center shadow-sm border border-[#EEEEEE]">
            <p className="text-lg font-semibold text-[#212121]">{t('common.dealersNotFound')}</p>
            <p className="text-sm text-[#6B6B6B] mt-2">
              {t('common.tryAdjusting')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
