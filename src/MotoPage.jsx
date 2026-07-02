import React, { useMemo, useState } from 'react';
import { filterOptions } from './cars';
import { motoCategories, motoBrands, motoModelMap, motos } from './motoData';
import { useLanguage } from './i18n/LanguageContext';

const inputStyles = 'w-full h-[40px] rounded-[6px] border border-[#E5E7EB] bg-white px-3 text-sm text-[#212121] placeholder:text-[#9CA3AF] outline-none transition focus:border-[#E31937] focus:ring-2 focus:ring-[#E31937]/20';
const selectStyles = `${inputStyles} moto-select`;
const pill = 'rounded-[10px] px-2.5 py-1.5 text-sm font-semibold transition inline-flex items-center justify-center min-h-[34px]';

function formatMoney(value) {
  return value.toLocaleString('az-AZ') + ' ₼';
}

function MotoPage({ favorites, toggleFavorite }) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('Hamısı');
  const defaultFilters = {
    marka: '',
    model: '',
    condition: 'Hamısı',
    şəhər: '',
    priceMin: '',
    priceMax: '',
    currency: 'AZN',
    kredit: false,
    barter: false,
    ilMin: '',
    ilMax: '',
    sellerType: 'Hamısı',
    listingState: 'Hamısı',
    rəng: '',
    yanacaq: '',
    ötürücü: '',
    sürətQutusu: '',
    həcmMin: '',
    həcmMax: '',
    gücMin: '',
    gücMax: '',
    yürüşMin: '',
    yürüşMax: '',
    market: '',
    ownersCount: '',
    status: '',
    noDamage: false,
    rənglənib: false,
  };

  const [filters, setFilters] = useState(defaultFilters);
  const [showMore, setShowMore] = useState(false);
  const [applyKey, setApplyKey] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);

  const listModels = useMemo(() => {
    if (!filters.marka) return Object.values(motoModelMap).flat();
    return motoModelMap[filters.marka] || [];
  }, [filters.marka]);

  const categoryCounts = useMemo(() => {
    const counts = motos.reduce((acc, moto) => {
      acc[moto.category] = (acc[moto.category] || 0) + 1;
      return acc;
    }, {});

    return {
      Hamısı: motos.length,
      Trisikl: counts.Trisikl || 0,
      Kvadrosikl: counts.Kvadrosikl || 0,
      Moped: counts.Moped || 0,
      Motosiklet: counts.Motosiklet || 0,
      Skuter: counts.Skuter || 0,
    };
  }, []);

  const filteredMotos = useMemo(() => {
    // Don't show any motos if user hasn't searched yet
    if (!hasSearched) return [];

    return motos.filter((item) => {
      if (activeCategory !== 'Hamısı' && item.category !== activeCategory) return false;
      if (filters.marka && item.marka !== filters.marka) return false;
      if (filters.model && item.model !== filters.model) return false;
      if (filters.condition !== 'Hamısı' && item.condition !== filters.condition) return false;
      if (filters.şəhər && item.şəhər !== filters.şəhər) return false;
      if (filters.priceMin && item.qiymət < Number(filters.priceMin)) return false;
      if (filters.priceMax && item.qiymət > Number(filters.priceMax)) return false;
      if (filters.ilMin && item.il < Number(filters.ilMin)) return false;
      if (filters.ilMax && item.il > Number(filters.ilMax)) return false;
      if (filters.kredit && !item.kredit) return false;
      if (filters.barter && !item.barter) return false;
      if (filters.sellerType !== 'Hamısı' && item.sellerType !== filters.sellerType) return false;
      if (filters.listingState !== 'Hamısı' && item.listingState !== filters.listingState) return false;
      if (filters.rəng && item.rəng !== filters.rəng) return false;
      if (filters.yanacaq && item.yanacaq !== filters.yanacaq) return false;
      if (filters.ötürücü && item.ötürücü !== filters.ötürücü) return false;
      if (filters.sürətQutusu && item.sürətQutusu !== filters.sürətQutusu) return false;
      if (filters.həcmMin && Number(item.həcm) < Number(filters.həcmMin)) return false;
      if (filters.həcmMax && Number(item.həcm) > Number(filters.həcmMax)) return false;
      if (filters.gücMin && item.güc < Number(filters.gücMin)) return false;
      if (filters.gücMax && item.güc > Number(filters.gücMax)) return false;
      if (filters.yürüşMin && item.yürüş < Number(filters.yürüşMin)) return false;
      if (filters.yürüşMax && item.yürüş > Number(filters.yürüşMax)) return false;
      if (filters.market && item.market !== filters.market) return false;
      if (filters.status && item.status !== filters.status) return false;
      if (filters.ownersCount && item.ownersCount !== filters.ownersCount) return false;
      if (filters.noDamage && item.vuruq) return false;
      if (filters.rənglənib && !item.rənglənib) return false;
      return true;
    });
  }, [activeCategory, filters, applyKey]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setFilters(defaultFilters);
  };

  return (
    <div className="mt-6">
      <section className="overflow-hidden rounded-[12px] bg-white px-4 py-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
        <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-1">
          {motoCategories.map((category) => {
            const active = category.name === activeCategory;
            const count = categoryCounts[category.name] ?? 0;
            return (
              <button
                key={category.name}
                type="button"
                onClick={() => setActiveCategory(category.name)}
                className={`${pill} min-w-[100px] ${active ? 'border border-[#E31937] text-[#E31937]' : 'border border-[#E5E7EB] text-[#4B5563]'} bg-white`}
              >
                {category.label} <span className="text-[#6B7280]">({count})</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-6 overflow-hidden rounded-[12px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
        <div className="grid gap-3 px-4 pt-4 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <label className="block text-sm font-semibold text-[#212121]">{t('common.brand')}</label>
            <select value={filters.marka} onChange={(e) => updateFilter('marka', e.target.value)} className={selectStyles}>
              <option value="">{t('common.all')}</option>
              {motoBrands.map((marka) => (<option value={marka} key={marka}>{marka}</option>))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#212121]">{t('common.model')}</label>
            <select value={filters.model} onChange={(e) => updateFilter('model', e.target.value)} className={selectStyles}>
              <option value="">{t('common.all')}</option>
              {listModels.map((model) => (<option value={model} key={model}>{model}</option>))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#212121]">{t('common.conditionLabel')}</label>
            <div className="flex flex-wrap gap-2">
              {['Hamısı', 'Yeni', 'Sürülmüş'].map((option) => (
                <button key={option} type="button" onClick={() => updateFilter('condition', option)} className={`${pill} ${filters.condition === option ? 'border border-[#E31937] text-[#E31937]' : 'border border-[#E5E7EB] text-[#4B5563]'} bg-white`}>{option === 'Hamısı' ? t('common.all') : option === 'Yeni' ? t('common.new') : t('common.used')}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#212121]">{t('common.city')}</label>
            <select value={filters.şəhər} onChange={(e) => updateFilter('şəhər', e.target.value)} className={selectStyles}>
              <option value="">{t('common.all')}</option>
              {filterOptions.cities.map((city) => (<option value={city} key={city}>{city}</option>))}
            </select>
          </div>
        </div>

        <div className="grid gap-3 px-4 pt-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <div>
            <label className="block text-sm font-semibold text-[#212121]">{t('common.priceMin')}</label>
            <input value={filters.priceMin} onChange={(e) => updateFilter('priceMin', e.target.value)} type="number" className={inputStyles} placeholder="15 000" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#212121]">{t('common.priceMax')}</label>
            <input value={filters.priceMax} onChange={(e) => updateFilter('priceMax', e.target.value)} type="number" className={inputStyles} placeholder="250 000" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#212121]">AZN</label>
            <select value={filters.currency} onChange={(e) => updateFilter('currency', e.target.value)} className={selectStyles}>
              <option value="AZN">AZN</option>
            </select>
          </div>
          <button type="button" onClick={() => updateFilter('kredit', !filters.kredit)} className={`h-[40px] w-full rounded-[6px] border text-sm font-medium transition ${filters.kredit ? 'border-[#E31937] bg-[#FFEAEA] text-[#E31937]' : 'border-[#E5E7EB] bg-white text-[#4A4A4A]'}`}>{t('common.credit')}</button>
          <button type="button" onClick={() => updateFilter('barter', !filters.barter)} className={`h-[40px] w-full rounded-[6px] border text-sm font-medium transition ${filters.barter ? 'border-[#E31937] bg-[#FFEAEA] text-[#E31937]' : 'border-[#E5E7EB] bg-white text-[#4A4A4A]'}`}>{t('common.barter')}</button>
          <div>
            <label className="block text-sm font-semibold text-[#212121]">{t('common.yearMin')}</label>
            <input value={filters.ilMin} onChange={(e) => updateFilter('ilMin', e.target.value)} type="number" className={inputStyles} placeholder="2015" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#212121]">{t('common.yearMax')}</label>
            <input value={filters.ilMax} onChange={(e) => updateFilter('ilMax', e.target.value)} type="number" className={inputStyles} placeholder="2024" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#212121]">{t('common.sellerLabel')}</label>
            <div className="flex flex-wrap gap-2">
              {['Hamısı', 'Dilerlər', 'Şəxsi'].map((option) => (
                <button key={option} type="button" onClick={() => updateFilter('sellerType', option)} className={`${pill} ${filters.sellerType === option ? 'border border-[#E31937] text-[#E31937]' : 'border border-[#E5E7EB] text-[#4B5563]'} bg-white`}>{option === 'Hamısı' ? t('common.all') : option === 'Dilerlər' ? t('common.seller') : t('common.private')}</button>
              ))}
            </div>
          </div>
        </div>

        {!showMore && (
          <div className="border-t border-[#EEEEEE] px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {['Hamısı', 'Satışdadır', 'Sifarişlə'].map((option) => (
                  <button key={option} type="button" onClick={() => updateFilter('listingState', option)} className={`${pill} ${filters.listingState === option ? 'border border-[#E31937] text-[#E31937]' : 'border border-[#E5E7EB] text-[#4B5563]'} bg-white`}>{option === 'Hamısı' ? t('common.all') : option === 'Satışdadır' ? t('common.forSale') : t('common.byOrder')}</button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={handleReset} className="h-[40px] rounded-[6px] border border-[#DDDDDD] bg-white px-3 text-sm font-semibold text-[#4A4A4A] transition hover:border-[#E31937] hover:text-[#E31937]">{t('common.reset')}</button>
                <button type="button" onClick={() => setShowMore(true)} className="h-[40px] rounded-[6px] border border-[#E31937] bg-white px-3 text-sm font-semibold text-[#E31937] transition hover:bg-[#FFEAEA]">{t('common.showMore')}</button>
                <button type="button" onClick={() => { setHasSearched(true); setApplyKey((prev) => prev + 1); }} className="h-[40px] rounded-[6px] bg-[#E31937] px-4 text-sm font-semibold text-white transition hover:bg-[#c7172d]">{t('common.listingTitle')}</button>
              </div>
            </div>
          </div>
        )}

        {showMore && (
          <div className="border-t border-[#EEEEEE] px-5 pb-5 pt-5">
            <div className="grid gap-3 lg:grid-cols-4">
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.color')}</label>
                <select value={filters.rəng} onChange={(e) => updateFilter('rəng', e.target.value)} className={selectStyles}>
                  <option value="">{t('common.all')}</option>
                  {filterOptions.colours.map((item) => (<option value={item} key={item}>{item}</option>))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.fuel')}</label>
                <select value={filters.yanacaq} onChange={(e) => updateFilter('yanacaq', e.target.value)} className={selectStyles}>
                  <option value="">{t('common.all')}</option>
                  {filterOptions.fuels.map((item) => (<option value={item} key={item}>{item}</option>))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.drive')}</label>
                <select value={filters.ötürücü} onChange={(e) => updateFilter('ötürücü', e.target.value)} className={selectStyles}>
                  <option value="">{t('common.all')}</option>
                  {filterOptions.drives.map((item) => (<option value={item} key={item}>{item}</option>))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.transmission')}</label>
                <select value={filters.sürətQutusu} onChange={(e) => updateFilter('sürətQutusu', e.target.value)} className={selectStyles}>
                  <option value="">{t('common.all')}</option>
                  {filterOptions.transmissions.map((item) => (<option value={item} key={item}>{item}</option>))}
                </select>
              </div>
            </div>

            <div className="mt-4 grid gap-3 lg:grid-cols-4">
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.engineMin')}</label>
                <input value={filters.həcmMin} onChange={(e) => updateFilter('həcmMin', e.target.value)} type="number" className={inputStyles} placeholder="100" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.engineMax')}</label>
                <input value={filters.həcmMax} onChange={(e) => updateFilter('həcmMax', e.target.value)} type="number" className={inputStyles} placeholder="1200" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.powerMin')}</label>
                <input value={filters.gücMin} onChange={(e) => updateFilter('gücMin', e.target.value)} type="number" className={inputStyles} placeholder="10" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.powerMax')}</label>
                <input value={filters.gücMax} onChange={(e) => updateFilter('gücMax', e.target.value)} type="number" className={inputStyles} placeholder="200" />
              </div>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-4">
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.mileageMin')}</label>
                <input value={filters.yürüşMin} onChange={(e) => updateFilter('yürüşMin', e.target.value)} type="number" className={inputStyles} placeholder="0" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.mileageMax')}</label>
                <input value={filters.yürüşMax} onChange={(e) => updateFilter('yürüşMax', e.target.value)} type="number" className={inputStyles} placeholder="30 000" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.owners')}</label>
                <select value={filters.ownersCount} onChange={(e) => updateFilter('ownersCount', e.target.value)} className={selectStyles}>
                  <option value="">{t('common.all')}</option>
                  {filterOptions.owners.map((item) => (<option value={item} key={item}>{item}</option>))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.market')}</label>
                <select value={filters.market} onChange={(e) => updateFilter('market', e.target.value)} className={selectStyles}>
                  <option value="">{t('common.all')}</option>
                  {filterOptions.markets.map((item) => (<option value={item} key={item}>{item}</option>))}
                </select>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <div className="text-sm text-[#4B5563]">
                  <p className="font-semibold text-[#212121]">{t('common.motoToday')}</p>
                  <p>1512 {t('common.motoCount')}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {['Hamısı', 'Satışdadır', 'Sifarişlə'].map((option) => (
                    <button key={option} type="button" onClick={() => updateFilter('listingState', option)} className={`${pill} ${filters.listingState === option ? 'border border-[#E31937] bg-[#FEE2E2] text-[#E31937]' : 'border border-[#E5E7EB] text-[#4B5563] bg-white'} transition`} style={{ minWidth: '90px' }}>{option === 'Hamısı' ? t('common.all') : option === 'Satışdadır' ? t('common.forSale') : t('common.byOrder')}</button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={handleReset} className="h-[40px] rounded-[6px] border border-[#DDDDDD] bg-white px-3 text-sm font-semibold text-[#4A4A4A] transition hover:border-[#E31937] hover:text-[#E31937]">{t('common.reset')}</button>
                <button type="button" onClick={() => setShowMore(false)} className="h-[40px] rounded-[6px] border border-[#DDDDDD] bg-white px-3 text-sm font-semibold text-[#4A4A4A] transition hover:border-[#E31937] hover:text-[#E31937]">{t('common.hide')}</button>
                <button type="button" className="h-[40px] w-[40px] rounded-[6px] border border-[#DDDDDD] bg-white text-sm font-semibold text-[#4A4A4A] transition hover:border-[#E31937] hover:text-[#E31937]">↑</button>
                <button type="button" onClick={() => { setHasSearched(true); setApplyKey((prev) => prev + 1); }} className="h-[40px] rounded-[6px] bg-[#E31937] px-4 text-sm font-semibold text-white transition hover:bg-[#c7172d]">{t('common.listingTitle')}</button>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-[#212121]">{t('common.motoListings')}</h2>
          <p className="text-sm text-[#6B7280]">{filteredMotos.length} {t('common.motoCountLabel')}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredMotos.map((item) => (
            <article key={item.id} className="group overflow-hidden rounded-[10px] bg-white shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md">
              <div className="relative overflow-hidden bg-[#f0f0f0] h-[220px]">
                <img loading="lazy" src={item.image} alt={`${item.marka} ${item.model}`} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" onError={(e) => { e.currentTarget.src = 'https://placehold.co/900x220/333/white?text=No+Image'; }} />
                {item.vin && <span className="absolute left-3 top-3 rounded-full bg-[#111827] px-2 py-1 text-[11px] font-semibold text-white">VIN</span>}
                <button onClick={() => toggleFavorite(item.id)} className="absolute top-3 right-3 rounded-full bg-white/90 p-2 text-base shadow-md transition hover:scale-110">{favorites.includes(item.id) ? '❤️' : '♡'}</button>
                {item.official && <span className="absolute left-3 bottom-3 rounded-[6px] bg-[#E31937] px-2 py-1 text-[11px] font-semibold text-white">Rəsmi</span>}
              </div>
              <div className="p-4">
                <p className="text-lg font-bold text-[#1F2937]">{formatMoney(item.qiymət)}</p>
                <p className="mt-1 text-sm font-semibold text-[#374151]">{item.marka} {item.model}</p>
                <p className="mt-2 text-xs text-[#6B7280]">{item.il}, {item.həcm} sm³, {item.yürüş.toLocaleString('az-AZ')} km</p>
                <p className="mt-1 text-xs text-[#9CA3AF]">{item.şəhər}, {item.tarix}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default MotoPage;
