import React, { useMemo, useState } from 'react';
import { useLanguage } from './i18n/LanguageContext';

const brands = [
  'Mercedes','BMW','Nissan','Hyundai','Chevrolet','Land Rover','LADA (VAZ)','Ford','Volkswagen','Toyota','Changan','Mitsubishi','Kia','Opel','GAZ'
];

const brandLogos = {
  Mercedes: 'https://i.pinimg.com/1200x/15/4e/c0/154ec0194501da6147407ebd3404bb7d.jpg',
  BMW: 'https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg',
  Nissan: 'https://i.pinimg.com/736x/46/30/c3/4630c3cc239eb97ec12c826a5dcb4fdc.jpg',
  Hyundai: 'https://i.pinimg.com/736x/18/af/72/18af72dd5c1c8720e33ad26104a9bbf4.jpg',
  Chevrolet: 'https://i.pinimg.com/736x/c7/79/af/c779afbc8eb5891cf421072373b6db36.jpg',
  'Land Rover': 'https://i.pinimg.com/736x/b6/f4/37/b6f43732a02c4ffde4f6849872ff1bd4.jpg',
  'LADA (VAZ)': 'https://i.pinimg.com/736x/98/ab/48/98ab48cdabff6aa1b8a1eee3c06b9f94.jpg',
  Ford: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Ford_logo_flat.svg',
  Volkswagen: 'https://i.pinimg.com/1200x/19/05/1b/19051becdabd4fb2c0905ddb3f39458b.jpg',
  Toyota: 'https://i.pinimg.com/736x/71/14/5e/71145e9502b93079b94708dae27653bb.jpg',
  Changan: 'https://i.pinimg.com/1200x/bd/4a/dd/bd4addb48da9df124b52da94c16c96d6.jpg',
  Mitsubishi: 'https://i.pinimg.com/736x/73/41/c8/7341c85da8f7684e67ff4bb542ebea4f.jpg',
  Kia: 'https://i.pinimg.com/736x/42/6e/5c/426e5ca8d4b35b84d59bd8e182a495aa.jpg',
  Opel: 'https://i.pinimg.com/1200x/bc/c9/db/bcc9dbd1cabe9eccb5f54678dcf31560.jpg',
  GAZ: 'https://i.pinimg.com/1200x/d8/70/2f/d8702fefa1ceda90bf2323bd96907e87.jpg'
};

const carCards = [
  { name: 'Hongqi Tiangong 08', img: 'https://i.pinimg.com/736x/18/3b/bf/183bbfe6c592e336c351a0d2093132ab.jpg' },
  { name: 'Mitsubishi Destinator', img: 'https://i.pinimg.com/1200x/1d/f2/08/1df2089d702d575f2f717418333ee36a.jpg' },
  { name: 'GAC Aion I60 PHEV', img: 'https://i.pinimg.com/736x/2c/6b/c5/2c6bc581d4038830a0741be5d3fa5a84.jpg' },
  { name: 'Honda Ye P7', img: 'https://i.pinimg.com/1200x/1d/f4/50/1df450cd7d10ce8b07c5372cadb76b2f.jpg' },
  { name: 'BYD YangWang U8L', img: 'https://i.pinimg.com/1200x/be/83/a6/be83a6789f54a8cfd2c8c6f25e4d3432.jpg' },
  { name: 'ZEEKR 8X', img: 'https://i.pinimg.com/1200x/53/6a/4f/536a4f6c5f7b842b0f69862047ee7e8c.jpg' },
  { name: 'Nissan N6', img: 'https://i.pinimg.com/1200x/9d/28/fb/9d28fb926b47ecefd5628eb804068e37.jpg' },
  { name: 'Changan Qiyuan', img: 'https://i.pinimg.com/736x/5c/39/ca/5c39ca1028cf6cd5b5da4fac32bc4200.jpg' },
  { name: 'Volkswagen ID.Era 9X', img: 'https://i.pinimg.com/1200x/ef/af/e2/efafe2c726c019b46c8c43497d4db168.jpg' },
  { name: 'Hongqi Tiangong 08 - II', img: 'https://i.pinimg.com/736x/94/a2/6d/94a26d0b060863f5bebc35bf442b92a4.jpg' },
  { name: 'Mitsubishi Destinator - II', img: 'https://i.pinimg.com/736x/d1/fa/67/d1fa67a02b4e5100c3102556318e3baf.jpg' },
  { name: 'GAC Aion X', img: 'https://i.pinimg.com/736x/3e/bc/bc/3ebcbc5967394c084b0f341b26b8c71f.jpg' },
  { name: 'Honda Ye P7 - Sport', img: 'https://i.pinimg.com/736x/dc/55/30/dc5530fd9d852002f0fb069246ec226c.jpg' },
  { name: 'BYD Seal', img: 'https://i.pinimg.com/736x/03/6a/b5/036ab5ebb5067d6aaacd433731f3cc7a.jpg' },
  { name: 'ZEEKR GT', img: 'https://i.pinimg.com/1200x/2f/5b/22/2f5b2296d5d91abe5408ff4c9782cfea.jpg' },
  { name: 'Nissan Ariya', img: 'https://i.pinimg.com/1200x/23/9c/f5/239cf5d8604b09e185015af535d5e1ba.jpg' },
  { name: 'Kia EV9', img: 'https://i.pinimg.com/1200x/94/34/3d/94343da663deca6f7bc818716577ac11.jpg' },
  { name: 'Opel Mokka-e', img: 'https://i.pinimg.com/1200x/11/81/de/1181def6f7d90bf49bb566ec8b674857.jpg' },
  { name: 'Toyota bZ4X', img: 'https://i.pinimg.com/736x/db/d6/0d/dbd60d3194d3850366a5d0f64cd9e668.jpg' },
  { name: 'Ford Mustang Mach-E', img: 'https://i.pinimg.com/1200x/5e/47/75/5e4775a0ef5e9cd0a100cbc2bdc9ba6b.jpg' }
];

export default function Avtokataloq() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('popular');
  const [filters, setFilters] = useState({ marka: '', model: '', nesil: '', ban: '', ilMin: '', ilMax: '', yerlər: '', yanacaq: '', ötürücü: '', rəng: '', həcmMin: '', həcmMax: '', gücMin: '', gücMax: '', yürüşMin: '', yürüşMax: '', sürətQutusu: '' });
  const [showMore, setShowMore] = useState(false);

  const inputStyles = 'w-full rounded-[8px] border border-[#DDDDDD] bg-white px-3 py-2 text-sm text-[#212121] outline-none transition focus:border-[#E31937] focus:ring-2 focus:ring-[#E31937]/20';

  const filteredBrands = useMemo(() => (activeTab === 'popular' ? brands.slice(0, 15) : brands), [activeTab]);

  const resetFilters = () => {
    setFilters({ marka: '', model: '', nesil: '', ban: '', ilMin: '', ilMax: '', yerlər: '', yanacaq: '', ötürücü: '', rəng: '', həcmMin: '', həcmMax: '', gücMin: '', gücMax: '', yürüşMin: '', yürüşMax: '', sürətQutusu: '' });
  };

  return (
    <div className="w-full max-w-[1450px] mx-auto">
      <div className="mt-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-[#212121]">{t('common.catalogTitle')}</h1>
          <div className="flex items-center gap-6">
            <button onClick={() => setActiveTab('popular')} className={`pb-2 text-sm font-semibold transition ${activeTab === 'popular' ? 'text-[#111827] border-b-2 border-[#111827]' : 'text-[#6B6B6B]'}`}>{t('common.popularBrands')}</button>
            <button onClick={() => setActiveTab('all')} className={`pb-2 text-sm font-semibold transition ${activeTab === 'all' ? 'text-[#111827] border-b-2 border-[#111827]' : 'text-[#6B6B6B]'}`}>{t('common.allBrands')}</button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredBrands.map((b) => (
            <div key={b} className="flex cursor-pointer items-center gap-3 rounded-[8px] bg-white px-4 py-3 transition hover:shadow-sm">
              <img src={brandLogos[b]} alt={b} className="h-8 w-8 object-contain" onError={(e)=>{e.currentTarget.src='https://placehold.co/80x80?text=Logo'}} />
              <div className="text-sm font-medium text-[#111827]">{b}</div>
            </div>
          ))}
        </div>

        <section className="mt-6 overflow-hidden rounded-t-[12px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
          <div className="px-5 pt-5">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.brand')}</label>
                <select value={filters.marka} onChange={(e)=>setFilters({...filters, marka:e.target.value})} className={inputStyles}>
                  <option value="">Hamısı</option>
                  {brands.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.model')}</label>
                <input value={filters.model} onChange={(e)=>setFilters({...filters, model:e.target.value})} className={inputStyles} placeholder="Hamısı" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.generation')}</label>
                <input value={filters.nesil} onChange={(e)=>setFilters({...filters, nesil:e.target.value})} className={inputStyles} placeholder="Hamısı" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.banType')}</label>
                <select value={filters.ban} onChange={(e)=>setFilters({...filters, ban:e.target.value})} className={inputStyles}>
                  <option value="">Hamısı</option>
                  <option>Hatchback</option>
                  <option>Sedan</option>
                  <option>Coupe</option>
                  <option>SUV</option>
                </select>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.yearMin')}</label>
                <input value={filters.ilMin} onChange={(e)=>setFilters({...filters, ilMin:e.target.value})} type="number" className={inputStyles} placeholder="2010" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.yearMax')}</label>
                <input value={filters.ilMax} onChange={(e)=>setFilters({...filters, ilMax:e.target.value})} type="number" className={inputStyles} placeholder="2024" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.seats')}</label>
                <select value={filters.yerlər} onChange={(e)=>setFilters({...filters, yerlər:e.target.value})} className={inputStyles}>
                  <option value="">Hamısı</option>
                  <option>2</option>
                  <option>4</option>
                  <option>5</option>
                  <option>7</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#212121]">{t('common.fuel')}</label>
                <select value={filters.yanacaq} onChange={(e)=>setFilters({...filters, yanacaq:e.target.value})} className={inputStyles}>
                  <option value="">Hamısı</option>
                  <option>Benzin</option>
                  <option>Dizel</option>
                  <option>Elektrik</option>
                  <option>Hibrid</option>
                </select>
              </div>
            </div>

            {showMore && (
              <div className="border-t border-[#EEEEEE] px-5 py-5">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#212121]">İl, min.</label>
                    <input value={filters.ilMin} onChange={(e)=>setFilters({...filters, ilMin:e.target.value})} type="number" className={inputStyles} placeholder="2015" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#212121]">maks.</label>
                    <input value={filters.ilMax} onChange={(e)=>setFilters({...filters, ilMax:e.target.value})} type="number" className={inputStyles} placeholder="2024" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#212121]">Rəng</label>
                    <select value={filters.rəng} onChange={(e)=>setFilters({...filters, rəng:e.target.value})} className={inputStyles}>
                      <option value="">Hamısı</option>
                      <option>Qara</option>
                      <option>Ağ</option>
                      <option>Gümüşü</option>
                      <option>Qırmızı</option>
                      <option>Mavi</option>
                      <option>Yaşıl</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#212121]">Yanacaq</label>
                    <select value={filters.yanacaq} onChange={(e)=>setFilters({...filters, yanacaq:e.target.value})} className={inputStyles}>
                      <option value="">Hamısı</option>
                      <option>Benzin</option>
                      <option>Dizel</option>
                      <option>Elektrik</option>
                      <option>Hibrid</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#212121]">Ötürücü</label>
                    <select value={filters.ötürücü} onChange={(e)=>setFilters({...filters, ötürücü:e.target.value})} className={inputStyles}>
                      <option value="">Hamısı</option>
                      <option>Ön</option>
                      <option>Arxa</option>
                      <option>Bütün</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#212121]">Sürət qutusu</label>
                    <select value={filters.sürətQutusu} onChange={(e)=>setFilters({...filters, sürətQutusu:e.target.value})} className={inputStyles}>
                      <option value="">Hamısı</option>
                      <option>Avtomatik</option>
                      <option>Mexanika</option>
                      <option>CVT</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#212121]">Həcm, min.</label>
                    <input value={filters.həcmMin} onChange={(e)=>setFilters({...filters, həcmMin:e.target.value})} type="number" className={inputStyles} placeholder="1000" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#212121]">maks.</label>
                    <input value={filters.həcmMax} onChange={(e)=>setFilters({...filters, həcmMax:e.target.value})} type="number" className={inputStyles} placeholder="5000" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#212121]">Güc, min.</label>
                    <input value={filters.gücMin} onChange={(e)=>setFilters({...filters, gücMin:e.target.value})} type="number" className={inputStyles} placeholder="100" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#212121]">maks.</label>
                    <input value={filters.gücMax} onChange={(e)=>setFilters({...filters, gücMax:e.target.value})} type="number" className={inputStyles} placeholder="500" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#212121]">Yürüş, min.</label>
                    <input value={filters.yürüşMin} onChange={(e)=>setFilters({...filters, yürüşMin:e.target.value})} type="number" className={inputStyles} placeholder="0" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#212121]">maks.</label>
                    <input value={filters.yürüşMax} onChange={(e)=>setFilters({...filters, yürüşMax:e.target.value})} type="number" className={inputStyles} placeholder="100 000" />
                  </div>
                </div>
              </div>
            )}

            <div className="border-t border-[#EEEEEE] px-5 py-4">
              <div className="grid gap-4 sm:grid-cols-5 items-center">
                <div className="sm:col-span-2 flex gap-3">
                  <button type="button" onClick={resetFilters} className="w-full rounded-[8px] border border-[#DDDDDD] bg-white px-4 py-3 text-sm font-semibold text-[#4A4A4A] transition hover:border-[#E31937] hover:text-[#E31937]">{t('common.reset')}</button>
                  <button type="button" onClick={() => {}} className="w-full rounded-[8px] bg-[#E31937] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#c7172d]">{t('common.showResults')}</button>
                </div>
                <div className="sm:col-span-3 flex items-center justify-end">
                  <button type="button" onClick={() => setShowMore(prev => !prev)} className="text-sm font-semibold text-[#E31937] transition hover:text-[#c7172d]">{showMore ? t('common.hide') : t('common.moreFilters')}</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold text-[#212121]">{t('common.catalogNews')}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {carCards.map((c, idx) => (
              <article key={`${c.name}-${idx}`} className="group overflow-hidden rounded-[12px] bg-white shadow-sm transition hover:shadow-md">
                <div className="relative overflow-hidden bg-[#f0f0f0]">
                  <img loading="lazy" src={c.img} alt={c.name} className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105" onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/333/white?text=No+Image' }} />
                  <div className="absolute left-2 bottom-2 rounded-[6px] bg-[#F59E0B] px-1.5 py-0.5 text-[10px] font-bold text-white">{t('common.newBadge')}</div>
                </div>
                <div className="p-3">
                  <p className="text-lg font-bold text-[#1F2937]">{c.name}</p>
                  <p className="text-xs text-[#6B7280]">2024 · SUV · Elektrik</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
