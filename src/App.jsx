import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { cars, filterOptions } from './cars';
import { DealersPage } from './DealersPage';
import HelpPage from './HelpPage';
import CreateListingPage from './CreateListingPage';
import Avtokataloq from './Avtokataloq';
import MotoPage from './MotoPage';
import Footer from './components/Footer';
import { useLanguage } from './i18n/LanguageContext';


const inputStyles = 'w-full rounded-[8px] border border-[#DDDDDD] bg-white px-3 py-2 text-sm text-[#212121] outline-none transition focus:border-[#E31937] focus:ring-2 focus:ring-[#E31937]/20';
const pill = 'rounded-[20px] px-3 py-1.5 text-sm font-semibold transition';

function formatMoney(value) {
  return value.toLocaleString('az-AZ') + ' ₼';
}

function ListingCard({ car, isFavorite, onToggleFavorite }) {
  return (
    <article className="group overflow-hidden rounded-[12px] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="relative overflow-hidden bg-[#f0f0f0]">
        <img loading="lazy" src={car.image} alt={`${car.marka} ${car.model}`} className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105" onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/333/white?text=No+Image'; }} />
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {car.vin && <span className="rounded-full bg-white px-1.5 py-0.5 text-[9px] font-bold">VIN</span>}
          {car.salon && <span className="rounded-full bg-[#3B82F6] px-1.5 py-0.5 text-[9px] font-bold text-white">Salon</span>}
        </div>
        <button onClick={() => onToggleFavorite(car.id)} className="absolute top-2 right-2 rounded-full bg-white/85 p-1.5 text-base shadow-md hover:scale-110 transition">
          {isFavorite ? '❤️' : '♡'}
        </button>
        {car.premium && <span className="absolute left-2 bottom-2 rounded-[6px] bg-[#F59E0B] px-1.5 py-0.5 text-[10px] font-bold text-white">👑 Premium</span>}
      </div>
      <div className="p-3">
        <p className="text-lg font-bold text-[#1F2937]">{formatMoney(car.qiymət)}</p>
        <p className="text-sm font-semibold text-[#374151]">{car.marka} {car.model}</p>
        <p className="text-xs text-[#6B7280]">{car.il}, {car.həcm} L, {car.yürüş.toLocaleString('az-AZ')} km</p>
        <p className="text-xs text-[#9CA3AF]">{car.şəhər}, {car.tarix}</p>
      </div>
    </article>
  );
}

function App() {
  const listingsRef = useRef(null);
  const languageMenuRef = useRef(null);
  const { t, locale, setLocale } = useLanguage();
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);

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
    banNövü: '',
    ilMin: '',
    ilMax: '',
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
    sellerType: 'Hamısı',
    ownersCount: '',
    yerSayı: '',
    market: '',
    noDamage: false,
    rənglənib: false,
    accidentOnly: false,
    status: '',
    alloyWheels: false,
    abs: false,
    sunroof: false,
    rainSensor: false,
    centralLocking: false,
    parkingRadar: false,
    conditioner: false,
    heatedSeats: false,
    leatherInterior: false,
    xenonLamps: false,
    camera360: false,
    rearCamera: false,
    sideCurtains: false,
    ventilatedSeats: false,
  };

  const [filters, setFilters] = useState(defaultFilters);
  const [appliedFilters, setAppliedFilters] = useState(defaultFilters);
  const [showMore, setShowMore] = useState(false);
  const [applyKey, setApplyKey] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);
  const [page, setPage] = useState('home');
  const [favorites, setFavorites] = useState(() => {
    if (typeof window === 'undefined') return [];
    const saved = window.localStorage.getItem('turboFavorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [showFavorites, setShowFavorites] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginStep, setLoginStep] = useState('choose');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [smsCode, setSmsCode] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.localStorage.setItem('turboFavorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (location.pathname === '/') setPage('home');
    else if (location.pathname === '/dealers') setPage('dealers');
  }, [location.pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (languageMenuRef.current && !languageMenuRef.current.contains(event.target)) {
        setLanguageMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const listModels = useMemo(() => {
    if (!filters.marka) return Object.values(filterOptions.modelMap).flat();
    return filterOptions.modelMap[filters.marka] || [];
  }, [filters.marka]);

  const activeFilters = useMemo(() => (hasSearched ? appliedFilters : defaultFilters), [appliedFilters, hasSearched]);
  const favoriteCars = useMemo(() => cars.filter((car) => favorites.includes(car.id)), [favorites]);

  const filteredCars = useMemo(() => {
    const results = cars.filter((car) => {
      if (activeFilters.marka && car.marka !== activeFilters.marka) return false;
      if (activeFilters.model && car.model !== activeFilters.model) return false;
      if (activeFilters.condition !== 'Hamısı' && car.condition !== activeFilters.condition) return false;
      if (activeFilters.şəhər && car.şəhər !== activeFilters.şəhər) return false;
      if (activeFilters.priceMin && car.qiymət < Number(activeFilters.priceMin)) return false;
      if (activeFilters.priceMax && car.qiymət > Number(activeFilters.priceMax)) return false;
      if (activeFilters.ilMin && car.il < Number(activeFilters.ilMin)) return false;
      if (activeFilters.ilMax && car.il > Number(activeFilters.ilMax)) return false;
      if (activeFilters.banNövü && car.banNövü !== activeFilters.banNövü) return false;
      if (activeFilters.yanacaq && car.yanacaq !== activeFilters.yanacaq) return false;
      if (activeFilters.ötürücü && car.ötürücü !== activeFilters.ötürücü) return false;
      if (activeFilters.sürətQutusu && car.sürətQutusu !== activeFilters.sürətQutusu) return false;
      if (activeFilters.rəng && car.rəng !== activeFilters.rəng) return false;
      if (activeFilters.həcmMin && Number(car.həcm) < Number(activeFilters.həcmMin)) return false;
      if (activeFilters.həcmMax && Number(car.həcm) > Number(activeFilters.həcmMax)) return false;
      if (activeFilters.gücMin && car.güc < Number(activeFilters.gücMin)) return false;
      if (activeFilters.gücMax && car.güc > Number(activeFilters.gücMax)) return false;
      if (activeFilters.yürüşMin && car.yürüş < Number(activeFilters.yürüşMin)) return false;
      if (activeFilters.yürüşMax && car.yürüş > Number(activeFilters.yürüşMax)) return false;
      if (activeFilters.kredit && !car.kredit) return false;
      if (activeFilters.barter && !car.barter) return false;
      if (activeFilters.noDamage && car.vuruq) return false;
      if (activeFilters.rənglənib && car.rənglənib) return false;
      if (activeFilters.alloyWheels && !car.alloyWheels) return false;
      if (activeFilters.abs && !car.abs) return false;
      if (activeFilters.sunroof && !car.sunroof) return false;
      if (activeFilters.rainSensor && !car.rainSensor) return false;
      if (activeFilters.centralLocking && !car.centralLocking) return false;
      if (activeFilters.parkingRadar && !car.parkingRadar) return false;
      if (activeFilters.conditioner && !car.conditioner) return false;
      if (activeFilters.heatedSeats && !car.heatedSeats) return false;
      if (activeFilters.leatherInterior && !car.leatherInterior) return false;
      if (activeFilters.xenonLamps && !car.xenonLamps) return false;
      if (activeFilters.camera360 && !car.camera360) return false;
      if (activeFilters.rearCamera && !car.rearCamera) return false;
      if (activeFilters.sideCurtains && !car.sideCurtains) return false;
      if (activeFilters.ventilatedSeats && !car.ventilatedSeats) return false;
      return true;
    });

    return results;
  }, [activeFilters, applyKey]);

  const handleReset = () => {
    setFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
    setHasSearched(false);
    setApplyKey((prev) => prev + 1);
  };

  const handleHomePageReset = () => {
    setFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
    setHasSearched(false);
    setShowMore(false);
    setShowFavorites(false);
    setIsLoginModalOpen(false);
    setLoginStep('choose');
    setPhoneNumber('');
    setSmsCode('');
    setApplyKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAllListingsClick = () => {
    setMobileMenuOpen(false);
    setPage('home');
    handleHomePageReset();
    navigate('/');
  };

  const handleSearch = () => {
    setAppliedFilters(filters);
    setHasSearched(true);
    setApplyKey((prev) => prev + 1);
  };

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const toggleFavorite = (carId) => {
    setFavorites((prev) =>
      prev.includes(carId) ? prev.filter((id) => id !== carId) : [...prev, carId]
    );
  };

  const openLoginModal = () => {
    setLoginStep('choose');
    setIsLoginModalOpen(true);
  };

  const closeLoginModal = () => {
    setIsLoginModalOpen(false);
    setLoginStep('choose');
    setPhoneNumber('');
    setSmsCode('');
  };

  return (
    <div className="min-h-screen bg-[#F3F3F3] text-[#212121]">
      <div className="w-full px-4 sm:px-6">
        {/* Top Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 overflow-hidden rounded-[8px] bg-white border border-[#EEEEEE] px-3 text-[13px] text-[#6B6B6B] sm:px-4">
          <div className="flex items-center gap-4">
            <a href="https://tap.az/?utm_source=turboaz&utm_medium=desktop-nav&utm_campaign=only-logo#_gl=1*9b2h6t*_ga*MTMxMTMyOTg0OS4xNzc3MDE3NjQw*_ga_68B6PJZXYD*czE3Nzk2MTA2NTYkbzkkZzEkdDE3Nzk2MTA3NDAkajQwJGwwJGgw" target="_blank" rel="noopener noreferrer">Tap.az</a>
            <a href="https://bina.az/?utm_source=turboaz&utm_medium=desktop-nav&utm_campaign=only-logo" target="_blank" rel="noopener noreferrer">Bina.az</a>
            <a href="https://boss.az/" target="_blank" rel="noopener noreferrer">Boss.az</a>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="whitespace-nowrap">{t('header.support')}: (012) 526-47-47</span>
            <Link to="/help" className="transition hover:text-[#212121] font-semibold underline-offset-2 hover:underline">{t('header.help')}</Link>
            <div className="relative" ref={languageMenuRef}>
              <button
                type="button"
                onClick={() => setLanguageMenuOpen((prev) => !prev)}
                className="cursor-pointer whitespace-nowrap border-none bg-transparent px-0 py-0 text-sm font-semibold text-[#212121] shadow-none outline-none focus:outline-none"
              >
                RU
              </button>
              {languageMenuOpen && (
                <div className="absolute right-0 z-20 mt-2 w-40 rounded-[10px] border border-[#EEEEEE] bg-white p-2 shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
                  <button
                    type="button"
                    onClick={() => {
                      setLocale('az');
                      setLanguageMenuOpen(false);
                    }}
                    className="block w-full rounded px-3 py-2 text-left text-sm"
                  >
                    Azərbaycan
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setLocale('ru');
                      setLanguageMenuOpen(false);
                    }}
                    className="mt-1 block w-full rounded px-3 py-2 text-left text-sm"
                  >
                    Русский
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button onClick={openLoginModal} className="cursor-pointer transition hover:text-[#212121]">{t('header.messages')}</button>
            <button onClick={() => { setShowFavorites(false); setMobileMenuOpen(false); navigate('/favorites'); }} className="font-semibold underline-offset-2 hover:underline">{t('header.favorites')} ({favorites.length})</button>
            <button onClick={openLoginModal} className="cursor-pointer font-semibold underline-offset-2 hover:underline">{t('header.login')}</button>
          </div>
        </div>


        {/* Navbar */}
        <div className="relative mt-4 flex h-[60px] items-center justify-between rounded-[0px] bg-[#E31937] px-4 text-sm shadow-sm sm:px-6">
          <div className="flex flex-wrap items-center gap-4 font-semibold text-white">
            <button
              type="button"
              onClick={handleAllListingsClick}
              className="border-0 bg-transparent p-0 text-2xl font-bold tracking-[0.08em] text-white"
            >
              TURBO.AZ
            </button>
            <nav className="hidden items-center gap-5 text-sm text-white lg:flex">
              <button
                type="button"
                className="transition hover:opacity-90"
                onClick={handleAllListingsClick}
              >
                {t('header.allListings')}
              </button>
              <button
                type="button"
                className="transition hover:opacity-90"
                onClick={() => { navigate('/dealers'); setPage('dealers'); }}
              >
                {t('header.dealers')}
              </button>
              <Link className="transition hover:opacity-90" to="/avtokataloq">{t('header.autoCatalog')}</Link>
              <Link className={`transition hover:opacity-90 ${location.pathname === '/moto' ? 'font-semibold' : ''}`} to="/moto">{t('header.moto')}</Link>
              <button className="transition hover:opacity-90" type="button" onClick={() => window.open('https://tap.az/elanlar/neqliyyat/ehtiyyat-hisseleri-ve-aksesuarlar?utm_source=turboaz&utm_medium=link&utm_content=accessories&utm_campaign=desktop#_gl=1*1jjynpi*_ga*MTMxMTMyOTg0OS4xNzc3MDE3NjQw*_ga_68B6PJZXYD*czE3Nzk2NDM1OTUkbzEwJGcxJHQxNzc5NjQ1MTQxJGo0JGwwJGgw', '_blank')}>{t('header.accessories')}</button>
              <button className="transition hover:opacity-90" type="button" onClick={() => window.open('https://tap.az/elanlar/xidmetler/neqliyyat-icaresi?utm_source=turboaz&utm_medium=desktop&utm_campaign=rentacar&utm_id=header#_gl=1*z6pcjv*_ga*MTMxMTMyOTg0OS4xNzc3MDE3NjQw*_ga_68B6PJZXYD*czE3Nzk2NDM1OTUkbzEwJGcxJHQxNzc5NjQ1MTQxJGo0JGwwJGgw', '_blank')}>{t('header.rent')}</button>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={t('header.menu')}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 p-0 bg-transparent border-0"
            >
              <span className="sr-only">{t('header.menu')}</span>
              <div className="flex flex-col justify-between h-[16px] w-[20px]">
                <span className="block h-[2px] w-[20px] bg-[#212121] rounded transition duration-200" />
                <span className="block h-[2px] w-[20px] bg-[#212121] rounded transition duration-200" />
                <span className="block h-[2px] w-[20px] bg-[#212121] rounded transition duration-200" />
              </div>
            </button>
            <button onClick={() => navigate('/create-listing')} className="rounded-[8px] bg-[#4CAF50] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3ca446]">{t('header.newListing')}</button>
          </div>
          {mobileMenuOpen && (
            <div className="absolute inset-x-0 top-full z-20 rounded-b-[8px] bg-[#E31937] px-4 py-4 shadow-[0_20px_60px_rgba(0,0,0,0.18)] lg:hidden">
              <div className="flex flex-col gap-3">
                <button type="button" className="text-left text-white transition hover:text-[#F3F3F3]" onClick={handleAllListingsClick}>{t('header.allListings')}</button>
                <button type="button" className="text-left text-white transition hover:text-[#F3F3F3]" onClick={() => { setMobileMenuOpen(false); navigate('/favorites'); }}>{t('header.favorites')}</button>
                <button type="button" className="text-left text-white transition hover:text-[#F3F3F3]" onClick={() => { setMobileMenuOpen(false); navigate('/dealers'); setPage('dealers'); }}>{t('header.dealers')}</button>
                <button type="button" className="text-left text-white transition hover:text-[#F3F3F3]" onClick={() => { setMobileMenuOpen(false); navigate('/avtokataloq'); }}>{t('header.autoCatalog')}</button>
                <button type="button" className="text-left text-white transition hover:text-[#F3F3F3]" onClick={() => { setMobileMenuOpen(false); navigate('/moto'); }}>{t('header.moto')}</button>
                <button type="button" className="text-left text-white transition hover:text-[#F3F3F3]" onClick={() => { setMobileMenuOpen(false); window.open('https://tap.az/elanlar/neqliyyat/ehtiyyat-hisseleri-ve-aksesuarlar?utm_source=turboaz&utm_medium=link&utm_content=accessories&utm_campaign=desktop#_gl=1*1jjynpi*_ga*MTMxMTMyOTg0OS4xNzc3MDE3NjQw*_ga_68B6PJZXYD*czE3Nzk2NDM1OTUkbzEwJGcxJHQxNzc5NjQ1MTQxJGo0JGwwJGgw', '_blank'); }}>{t('header.accessories')}</button>
                <button type="button" className="text-left text-white transition hover:text-[#F3F3F3]" onClick={() => { setMobileMenuOpen(false); window.open('https://tap.az/elanlar/xidmetler/neqliyyat-icaresi?utm_source=turboaz&utm_medium=desktop&utm_campaign=rentacar&utm_id=header#_gl=1*z6pcjv*_ga*MTMxMTMyOTg0OS4xNzc3MDE3NjQw*_ga_68B6PJZXYD*czE3Nzk2NDM1OTUkbzEwJGcxJHQxNzc5NjQ1MTQxJGo0JGwwJGgw', '_blank'); }}>{t('header.rent')}</button>
              </div>
            </div>
          )}
        </div>

        <Routes>
          <Route path="/help" element={<HelpPage />} />
          <Route path="/create-listing" element={<CreateListingPage />} />
          <Route
            path="/avtokataloq"
            element={
              <div className="mt-6">
                <main className="w-full max-w-[1450px] mx-auto px-4 sm:px-6">
                  <Avtokataloq />
                </main>
              </div>
            }
          />
          <Route
            path="/moto"
            element={
              <div className="mt-6">
                <main className="w-full max-w-[1450px] mx-auto px-4 sm:px-6">
                  <MotoPage favorites={favorites} toggleFavorite={toggleFavorite} />
                </main>
              </div>
            }
          />
          <Route
            path="/favorites"
            element={
              <div className="mt-6">
                <main className="w-full max-w-[1450px] mx-auto px-4 sm:px-6">
                  <section className="rounded-[12px] bg-white p-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)] sm:p-6">
                    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h1 className="text-2xl font-bold text-[#212121]">{t('common.favoritesTitle')}</h1>
                        <p className="mt-1 text-sm text-[#6B6B6B]">{favorites.length} {t('common.listingsCount')}</p>
                      </div>
                      <button type="button" onClick={handleAllListingsClick} className="rounded-[8px] bg-[#E31937] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c7172d]">
                        {t('common.all')}
                      </button>
                    </div>
                    {favoriteCars.length > 0 ? (
                      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                        {favoriteCars.map((car) => (
                          <ListingCard key={car.id} car={car} isFavorite={favorites.includes(car.id)} onToggleFavorite={toggleFavorite} />
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center rounded-[12px] border border-[#EEEEEE] bg-[#FBFBFB] px-6 py-16 text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFEAEA] text-3xl text-[#E31937]">♡</div>
                        <h2 className="text-xl font-semibold text-[#212121]">{t('common.favoritesEmptyTitle')}</h2>
                        <p className="mt-2 max-w-md text-sm text-[#6B6B6B]">{t('common.favoritesEmptySubtitle')}</p>
                        <button type="button" onClick={handleAllListingsClick} className="mt-6 rounded-[8px] bg-[#E31937] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c7172d]">
                          {t('common.favoritesBackToAll')}
                        </button>
                      </div>
                    )}
                  </section>
                </main>
              </div>
            }
          />
          <Route
            path="/*"
            element={
              <div className="mt-6">
                {page === 'home' ? (
                  <main className="w-full max-w-[1450px] mx-auto px-4 sm:px-6 transition-all duration-300 opacity-100 translate-y-0">
                    <section className="overflow-hidden rounded-t-[12px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
                      <div className="grid grid-cols-1 gap-4 px-5 pt-5 sm:grid-cols-2 xl:grid-cols-4">
                        <div>
                          <label className="block text-sm font-semibold text-[#212121]">{t('common.brand')}</label>
                          <select value={filters.marka} onChange={(e) => updateFilter('marka', e.target.value)} className={inputStyles}>
                            <option value="">{t('common.all')}</option>
                            {filterOptions.brands.map((marka) => (<option value={marka} key={marka}>{marka}</option>))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#212121]">{t('common.model')}</label>
                          <select value={filters.model} onChange={(e) => updateFilter('model', e.target.value)} className={inputStyles}>
                            <option value="">{t('common.all')}</option>
                            {listModels.map((model) => (<option value={model} key={model}>{model}</option>))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#212121]">{t('common.condition')}</label>
                          <div className="flex flex-wrap gap-2">
                            {['Hamısı', 'Yeni', 'Sürülmüş'].map((option) => (
                              <button key={option} type="button" onClick={() => updateFilter('condition', option)} className={`${pill} ${filters.condition === option ? 'bg-[#E31937] text-white' : 'bg-[#F3F3F3] text-[#4A4A4A]'}`}>{option === 'Hamısı' ? t('common.all') : option === 'Yeni' ? t('common.new') : t('common.used')}</button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#212121]">{t('common.city')}</label>
                          <select value={filters.şəhər} onChange={(e) => updateFilter('şəhər', e.target.value)} className={inputStyles}>
                            <option value="">{t('common.all')}</option>
                            {filterOptions.cities.map((city) => (<option value={city} key={city}>{city}</option>))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 px-5 pt-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                        <div>
                          <label className="block text-sm font-semibold text-[#212121]">{t('common.priceMin')}</label>
                          <input value={filters.priceMin} onChange={(e) => updateFilter('priceMin', e.target.value)} type="number" className={inputStyles} placeholder="15 000" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#212121]">maks.</label>
                          <input value={filters.priceMax} onChange={(e) => updateFilter('priceMax', e.target.value)} type="number" className={inputStyles} placeholder="250 000" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#212121]">AZN</label>
                          <select value={filters.currency} onChange={(e) => updateFilter('currency', e.target.value)} className={inputStyles}>
                            <option value="AZN">AZN</option>
                          </select>
                        </div>
                        <div className="flex gap-2">
                          <button type="button" onClick={() => updateFilter('kredit', !filters.kredit)} className={`w-full rounded-[8px] border py-2 text-sm font-semibold transition ${filters.kredit ? 'border-[#E31937] bg-[#FFEAEA] text-[#E31937]' : 'border-[#DDDDDD] bg-white text-[#4A4A4A]'}`}>{t('common.credit')}</button>
                          <button type="button" onClick={() => updateFilter('barter', !filters.barter)} className={`w-full rounded-[8px] border py-2 text-sm font-semibold transition ${filters.barter ? 'border-[#E31937] bg-[#FFEAEA] text-[#E31937]' : 'border-[#DDDDDD] bg-white text-[#4A4A4A]'}`}>{t('common.barter')}</button>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-[#212121]">{t('common.banType')}</label>
                          <select value={filters.banNövü} onChange={(e) => updateFilter('banNövü', e.target.value)} className={inputStyles}>
                            <option value="">{t('common.all')}</option>
                            {filterOptions.bodyTypes.map((item) => (<option value={item} key={item}>{item}</option>))}
                          </select>
                        </div>
                      </div>

                      <div className="border-t border-[#EEEEEE] px-5 py-4">
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                          <div className="sm:col-span-2 flex gap-3">
                            <button type="button" onClick={handleReset} className="w-full rounded-[8px] border border-[#DDDDDD] bg-white px-4 py-3 text-sm font-semibold text-[#4A4A4A] transition hover:border-[#E31937] hover:text-[#E31937]">{t('common.reset')}</button>
                            <button type="button" onClick={handleSearch} className="w-full rounded-[8px] bg-[#E31937] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#c7172d]">{t('common.search')}</button>
                          </div>
                          <div className="sm:col-span-3 flex items-center justify-end">
                            <button type="button" onClick={() => setShowMore((prev) => !prev)} className="text-sm font-semibold text-[#E31937] transition hover:text-[#c7172d]">{showMore ? t('common.hideFilters') : t('common.showMore')}</button>
                          </div>
                        </div>
                      </div>

                      {showMore && (
                        <div className="border-t border-[#EEEEEE] px-5 pb-5 pt-5">
                          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">{t('common.yearMin')}</label>
                              <input value={filters.ilMin} onChange={(e) => updateFilter('ilMin', e.target.value)} type="number" className={inputStyles} placeholder="2015" />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">maks.</label>
                              <input value={filters.ilMax} onChange={(e) => updateFilter('ilMax', e.target.value)} type="number" className={inputStyles} placeholder="2024" />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">{t('common.color')}</label>
                              <select value={filters.rəng} onChange={(e) => updateFilter('rəng', e.target.value)} className={inputStyles}>
                                <option value="">{t('common.all')}</option>
                                {filterOptions.colours.map((item) => (<option value={item} key={item}>{item}</option>))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">{t('common.fuel')}</label>
                              <select value={filters.yanacaq} onChange={(e) => updateFilter('yanacaq', e.target.value)} className={inputStyles}>
                                <option value="">{t('common.all')}</option>
                                {filterOptions.fuels.map((item) => (<option value={item} key={item}>{item}</option>))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">{t('common.drive')}</label>
                              <select value={filters.ötürücü} onChange={(e) => updateFilter('ötürücü', e.target.value)} className={inputStyles}>
                                <option value="">{t('common.all')}</option>
                                {filterOptions.drives.map((item) => (<option value={item} key={item}>{item}</option>))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">{t('common.transmission')}</label>
                              <select value={filters.sürətQutusu} onChange={(e) => updateFilter('sürətQutusu', e.target.value)} className={inputStyles}>
                                <option value="">{t('common.all')}</option>
                                {filterOptions.transmissions.map((item) => (<option value={item} key={item}>{item}</option>))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">{t('common.engineMin')}</label>
                              <input value={filters.həcmMin} onChange={(e) => updateFilter('həcmMin', e.target.value)} type="number" className={inputStyles} placeholder="1.0" />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">maks.</label>
                              <input value={filters.həcmMax} onChange={(e) => updateFilter('həcmMax', e.target.value)} type="number" className={inputStyles} placeholder="5.0" />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">{t('common.powerMin')}</label>
                              <input value={filters.gücMin} onChange={(e) => updateFilter('gücMin', e.target.value)} type="number" className={inputStyles} placeholder="100" />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">maks.</label>
                              <input value={filters.gücMax} onChange={(e) => updateFilter('gücMax', e.target.value)} type="number" className={inputStyles} placeholder="500" />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">{t('common.mileageMin')}</label>
                              <input value={filters.yürüşMin} onChange={(e) => updateFilter('yürüşMin', e.target.value)} type="number" className={inputStyles} placeholder="0" />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">maks.</label>
                              <input value={filters.yürüşMax} onChange={(e) => updateFilter('yürüşMax', e.target.value)} type="number" className={inputStyles} placeholder="100 000" />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">{t('common.sellerType')}</label>
                              <select value={filters.sellerType} onChange={(e) => updateFilter('sellerType', e.target.value)} className={inputStyles}>
                                <option value="Hamısı">{t('common.all')}</option>
                                <option value="Salon">{t('common.salon')}</option>
                                <option value="Şəxsi">{t('common.private')}</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">{t('common.owners')}</label>
                              <select value={filters.ownersCount} onChange={(e) => updateFilter('ownersCount', e.target.value)} className={inputStyles}>
                                <option value="">{t('common.all')}</option>
                                {filterOptions.owners.map((item) => (<option value={item} key={item}>{item}</option>))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">{t('common.seats')}</label>
                              <select value={filters.yerSayı} onChange={(e) => updateFilter('yerSayı', e.target.value)} className={inputStyles}>
                                <option value="">{t('common.all')}</option>
                                {filterOptions.seats.map((item) => (<option value={item} key={item}>{item}</option>))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">{t('common.market')}</label>
                              <select value={filters.market} onChange={(e) => updateFilter('market', e.target.value)} className={inputStyles}>
                                <option value="">{t('common.all')}</option>
                                {filterOptions.markets.map((item) => (<option value={item} key={item}>{item}</option>))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-[#212121]">{t('common.status')}</label>
                              <select value={filters.status} onChange={(e) => updateFilter('status', e.target.value)} className={inputStyles}>
                                <option value="">{t('common.all')}</option>
                                {filterOptions.statuses.map((item) => (<option value={item} key={item}>{item}</option>))}
                              </select>
                            </div>
                          </div>

                          <div className="mt-5">
                            <h3 className="text-sm font-semibold text-[#212121]">{t('common.equipmentTitle')}</h3>
                            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.noDamage} onChange={(e) => updateFilter('noDamage', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.noDamage')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.rənglənib} onChange={(e) => updateFilter('rənglənib', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.repaint')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.accidentOnly} onChange={(e) => updateFilter('accidentOnly', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.accident')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.alloyWheels} onChange={(e) => updateFilter('alloyWheels', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.alloyWheels')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.abs} onChange={(e) => updateFilter('abs', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.abs')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.sunroof} onChange={(e) => updateFilter('sunroof', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.sunroof')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.rainSensor} onChange={(e) => updateFilter('rainSensor', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.rainSensor')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.centralLocking} onChange={(e) => updateFilter('centralLocking', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.centralLocking')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.parkingRadar} onChange={(e) => updateFilter('parkingRadar', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.parkingRadar')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.conditioner} onChange={(e) => updateFilter('conditioner', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.conditioner')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.heatedSeats} onChange={(e) => updateFilter('heatedSeats', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.heatedSeats')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.leatherInterior} onChange={(e) => updateFilter('leatherInterior', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.leatherInterior')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.xenonLamps} onChange={(e) => updateFilter('xenonLamps', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.xenonLamps')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.camera360} onChange={(e) => updateFilter('camera360', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.camera360')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.rearCamera} onChange={(e) => updateFilter('rearCamera', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.rearCamera')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.sideCurtains} onChange={(e) => updateFilter('sideCurtains', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.sideCurtains')}
                              </label>
                              <label className="flex items-center gap-3 rounded-[8px] border border-[#EEEEEE] bg-[#FBFBFB] px-4 py-3 text-sm text-[#4A4A4A] transition hover:border-[#E31937]">
                                <input type="checkbox" checked={filters.ventilatedSeats} onChange={(e) => updateFilter('ventilatedSeats', e.target.checked)} className="h-4 w-4 rounded border-[#DDDDDD] text-[#E31937] accent-[#E31937]" />
                                {t('common.ventilatedSeats')}
                              </label>
                            </div>
                          </div>
                        </div>
                      )}
                    </section>
                    {/* All Cars Section */}
                    <section ref={listingsRef} className="mt-8">
                      <div className="mb-4 flex items-center justify-between">
                        <p className="text-sm font-semibold text-[#212121]">{t('common.results')}: {filteredCars.length} {t('common.found')}</p>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                        {filteredCars.map((car) => (
                          <ListingCard key={car.id} car={car} isFavorite={favorites.includes(car.id)} onToggleFavorite={toggleFavorite} />
                        ))}
                      </div>
                    </section>
                  </main>
                ) : (
                  <main className="w-full max-w-[1450px] mx-auto px-4 sm:px-6">
                    <DealersPage />
                  </main>
                )}
              </div>
            }
          />
        </Routes>
      </div>

      {/* Favorites Modal */}
      {showFavorites && (
        <div className="fixed inset-0 z-40 flex items-start justify-center p-6">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFavorites(false)} />
          <div className="relative z-50 w-full max-w-[1100px] max-h-[85vh] overflow-auto rounded-lg bg-white p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold">{t('common.favoritesTitle')} ({favorites.length})</h3>
              <button onClick={() => setShowFavorites(false)} className="rounded px-3 py-2 text-sm font-semibold text-[#4A4A4A] bg-[#F3F3F3]">{t('common.closeModal')}</button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {cars.filter((car) => favorites.includes(car.id)).map((car) => (
                <article key={`fav-${car.id}`} className="group overflow-hidden rounded-[12px] bg-white shadow-sm">
                  <div className="relative overflow-hidden bg-[#f0f0f0]">
                    <img loading="lazy" src={car.image} alt={`${car.marka} ${car.model}`} className="aspect-[4/3] w-full object-cover" onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/333/white?text=No+Image'; }} />
                    <button onClick={() => toggleFavorite(car.id)} className="absolute top-2 right-2 rounded-full bg-white/85 p-1.5 text-base">{favorites.includes(car.id) ? '❤️' : '♡'}</button>
                  </div>
                  <div className="p-3">
                    <p className="text-lg font-bold">{formatMoney(car.qiymət)}</p>
                    <p className="text-sm font-semibold">{car.marka} {car.model}</p>
                    <p className="text-xs text-[#6B7280]">{car.il}, {car.həcm} L, {car.yürüş.toLocaleString('az-AZ')} km</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/50" onClick={closeLoginModal} />
          <div className="relative z-50 w-full max-w-[400px] rounded-lg bg-white p-8 shadow-lg">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#212121]">{t('common.loginTitle')}</h3>
              <button onClick={closeLoginModal} className="rounded px-2 py-1 text-xl text-[#6B6B6B] hover:text-[#212121]">✕</button>
            </div>
            {loginStep === 'choose' && (
              <div className="flex flex-col gap-4">
                <button onClick={() => setLoginStep('phone')} className="rounded-[8px] border-2 border-[#E31937] bg-white px-4 py-3 text-sm font-semibold text-[#E31937] transition hover:bg-[#FFEAEA]">
                  {t('common.phoneLogin')}
                </button>
                <button onClick={() => { window.location.href = 'https://turbo.az/session/new?origin=%2F'; }} className="rounded-[8px] bg-[#E31937] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#c41730]">
                  {t('common.businessLogin')}
                </button>
              </div>
            )}
            {loginStep === 'phone' && (
              <div className="flex flex-col gap-4">
                <h3 className="text-lg font-semibold text-[#212121]">{t('common.cabinetLogin')}</h3>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder={t('common.phonePlaceholder')}
                  className="w-full rounded-[8px] border border-[#DDDDDD] bg-white px-4 py-3 text-sm text-[#212121] outline-none transition focus:border-[#E31937] focus:ring-2 focus:ring-[#E31937]/20"
                />
                <div className="flex items-center gap-3">
                  <button onClick={() => setLoginStep('choose')} className="rounded-[8px] border border-[#DDDDDD] bg-white px-4 py-3 text-sm font-semibold text-[#4A4A4A] transition hover:bg-[#F3F3F3]">
                    {t('common.back')}
                  </button>
                  <button onClick={() => setLoginStep('sms')} className="rounded-[8px] bg-[#E31937] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#c41730]">
                    {t('common.sendSms')}
                  </button>
                </div>
              </div>
            )}
            {loginStep === 'sms' && (
              <div className="flex flex-col gap-4">
                <h3 className="text-lg font-semibold text-[#212121]">{t('common.cabinetLogin')}</h3>
                <input
                  type="text"
                  value={smsCode}
                  onChange={(e) => setSmsCode(e.target.value)}
                  placeholder={t('common.smsPlaceholder')}
                  className="w-full rounded-[8px] border border-[#DDDDDD] bg-white px-4 py-3 text-sm text-[#212121] outline-none transition focus:border-[#E31937] focus:ring-2 focus:ring-[#E31937]/20"
                />
                <div className="flex items-center gap-3">
                  <button onClick={() => setLoginStep('phone')} className="rounded-[8px] border border-[#DDDDDD] bg-white px-4 py-3 text-sm font-semibold text-[#4A4A4A] transition hover:bg-[#F3F3F3]">
                    {t('common.back')}
                  </button>
                  <button className="rounded-[8px] bg-[#E31937] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#c41730]">
                    {t('common.confirm')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      {location.pathname !== '/help' && location.pathname !== '/create-listing' && <Footer />}
    </div>
  );
}

export default App;
