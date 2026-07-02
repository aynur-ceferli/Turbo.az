import React, { useState } from 'react';
import { useLanguage } from './i18n/LanguageContext';

const brandModels = {
  'BMW': ['3 Seriyası', '5 Seriyası', 'X1', 'X3', 'X5'],
  'Mercedes': ['C Klassi', 'E Klassi', 'S Klassi', 'GLA', 'GLE'],
  'Hyundai': ['Elantra', 'Sonata', 'Santa Fe', 'Tucson', 'i20'],
  'Toyota': ['Corolla', 'Camry', 'RAV4', 'Land Cruiser', 'Yaris'],
  'Kia': ['Cerato', 'Sportage', 'Sorento', 'Rio', 'Niro'],
  'Honda': ['Civic', 'Accord', 'CR-V', 'Fit', 'Odyssey'],
  'Audi': ['A1', 'A3', 'A4', 'Q3', 'Q5'],
  'Volkswagen': ['Golf', 'Jetta', 'Passat', 'Tiguan', 'Touareg'],
  'Nissan': ['Qashqai', 'X-Trail', 'Almera', 'Teana', 'Micra'],
  'Ford': ['Focus', 'Fiesta', 'Mondeo', 'Kuga', 'Edge']
};

export default function CreateListingPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    price: '',
    city: 'Bakı',
    fuelType: 'benzin',
    transmission: 'mexaniki',
    engineVolume: '1.6',
    color: 'ağ',
    additionalInfo: '',
    images: []
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({ ...prev, images: files }));
  };

  const handleReset = () => {
    setFormData({
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      price: '',
      city: 'Bakı',
      fuelType: 'benzin',
      transmission: 'mexaniki',
      engineVolume: '1.6',
      color: 'ağ',
      additionalInfo: '',
      images: []
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Elan uğurla yaradıldı!\n\nMarka: ${formData.brand}\nModel: ${formData.model}\nİl: ${formData.year}\nQiymət: ${formData.price} AZN\nŞəhər: ${formData.city}`;
    alert(message);
    console.log('Elan məlumatları:', formData);
  };

  const availableModels = formData.brand ? (brandModels[formData.brand] || []) : [];

  const cities = ['Bakı', 'Sumqayıt', 'Gəncə', 'Mingəçevir', 'Lənkəran', 'Şəki', 'Qəbələ', 'Lahij', 'Şuşa', 'Xankəndi'];
  const colors = ['Ağ', 'Qara', 'Gümüşü', 'Qırmızı', 'Mavi', 'Yaşıl', 'Bəc', 'Narıncı', 'Sarı', 'Çoxrəng'];
  const engineVolumes = ['1.0', '1.2', '1.4', '1.6', '1.8', '2.0', '2.2', '2.4', '2.5', '3.0', '3.5', '4.0', '5.0'];
  const years = Array.from({ length: 40 }, (_, i) => new Date().getFullYear() - i);

  const inputClasses = 'w-full rounded-[8px] border border-[#DDDDDD] bg-white px-4 py-2.5 text-sm text-[#212121] placeholder-[#999] outline-none transition focus:border-[#E31937] focus:ring-2 focus:ring-[#E31937]/20';
  const labelClasses = 'block text-xs font-semibold text-[#6B6B6B] mb-2 uppercase tracking-wide';

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8F9FA] to-[#F3F3F3] flex items-center justify-center py-8 px-4">
      <div className="w-full max-w-[900px]">
        <div className="rounded-[16px] bg-white p-8 shadow-lg shadow-black/5">
          <h1 className="text-3xl font-bold text-[#212121] mb-1 text-center">{t('common.createListingTitle')}</h1>
          <p className="text-sm text-[#6B6B6B] text-center mb-8">{t('common.createListingSubtitle')}</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Grid 2 sütun */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Marka */}
              <div>
                <label htmlFor="brand" className={labelClasses}>{t('common.brand')}</label>
                <select
                  id="brand"
                  name="brand"
                  value={formData.brand}
                  onChange={handleInputChange}
                  className={inputClasses}
                >
                  <option value="">{t('common.selectBrandPlaceholder')}</option>
                  {Object.keys(brandModels).map((brand) => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>

              {/* Model */}
              <div>
                <label htmlFor="model" className={labelClasses}>{t('common.model')}</label>
                <select
                  id="model"
                  name="model"
                  value={formData.model}
                  onChange={handleInputChange}
                  className={inputClasses}
                  disabled={!formData.brand}
                >
                  <option value="">{t('common.selectModelPlaceholder')}</option>
                  {availableModels.map((model) => (
                    <option key={model} value={model}>{model}</option>
                  ))}
                </select>
              </div>

              {/* İl */}
              <div>
                <label htmlFor="year" className={labelClasses}>{t('common.yearLabel')}</label>
                <select
                  id="year"
                  name="year"
                  value={formData.year}
                  onChange={handleInputChange}
                  className={inputClasses}
                >
                  {years.map((year) => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>

              {/* Qiymət */}
              <div>
                <label htmlFor="price" className={labelClasses}>{t('common.priceLabel')}</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="0"
                  className={inputClasses}
                />
              </div>

              {/* Şəhər */}
              <div>
                <label htmlFor="city" className={labelClasses}>{t('common.cityLabel')}</label>
                <select
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className={inputClasses}
                >
                  {cities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              {/* Yanacaq */}
              <div>
                <label htmlFor="fuelType" className={labelClasses}>{t('common.fuelLabel')}</label>
                <select
                  id="fuelType"
                  name="fuelType"
                  value={formData.fuelType}
                  onChange={handleInputChange}
                  className={inputClasses}
                >
                  <option value="benzin">Benzin</option>
                  <option value="dizel">Dizel</option>
                  <option value="qaz">Qaz</option>
                  <option value="elektrik">Elektrik</option>
                  <option value="hibrid">Hibrid</option>
                </select>
              </div>

              {/* Ötürücü */}
              <div>
                <label htmlFor="transmission" className={labelClasses}>{t('common.transmissionLabel')}</label>
                <select
                  id="transmission"
                  name="transmission"
                  value={formData.transmission}
                  onChange={handleInputChange}
                  className={inputClasses}
                >
                  <option value="mexaniki">Mexaniki</option>
                  <option value="avtomatik">Avtomatik</option>
                  <option value="robot">Robot</option>
                  <option value="variator">Variator</option>
                </select>
              </div>

              {/* Mühərrik həcmi */}
              <div>
                <label htmlFor="engineVolume" className={labelClasses}>{t('common.engineVolume')}</label>
                <select
                  id="engineVolume"
                  name="engineVolume"
                  value={formData.engineVolume}
                  onChange={handleInputChange}
                  className={inputClasses}
                >
                  {engineVolumes.map((vol) => (
                    <option key={vol} value={vol}>{vol}</option>
                  ))}
                </select>
              </div>

              {/* Rəng */}
              <div>
                <label htmlFor="color" className={labelClasses}>{t('common.colorLabel')}</label>
                <select
                  id="color"
                  name="color"
                  value={formData.color}
                  onChange={handleInputChange}
                  className={inputClasses}
                >
                  {colors.map((color) => (
                    <option key={color} value={color}>{color}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Əlavə məlumat - tam genişlik */}
            <div>
              <label htmlFor="additionalInfo" className={labelClasses}>{t('common.additionalInfo')}</label>
              <textarea
                id="additionalInfo"
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleInputChange}
                placeholder={t('common.additionalInfoPlaceholder')}
                rows="4"
                className={`${inputClasses} resize-none`}
              />
            </div>

            {/* Şəkil yükləmə - tam genişlik */}
            <div>
              <label htmlFor="images" className={labelClasses}>{t('common.imagesLabel')}</label>
              <input
                type="file"
                id="images"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <label htmlFor="images" className="block w-full px-4 py-3 rounded-[8px] border-2 border-dashed border-[#DDDDDD] text-center cursor-pointer transition hover:border-[#E31937] hover:bg-[#FFEAEA]">
                <span className="text-sm font-medium text-[#6B6B6B]">
                  {formData.images.length > 0 
                    ? `${formData.images.length} ${t('common.imagesChosen')}` 
                    : t('common.uploadImages')}
                </span>
              </label>
            </div>

            {/* Düymələr */}
            <div className="flex gap-4 pt-6 border-t border-[#E5E7EB]">
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 rounded-[8px] border-2 border-[#DDDDDD] bg-white px-6 py-3 text-sm font-semibold text-[#4A4A4A] transition hover:border-[#999] hover:bg-[#F3F3F3] active:scale-95"
              >
                {t('common.reset')}
              </button>
              <button
                type="submit"
                className="flex-1 rounded-[8px] bg-[#4CAF50] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#45a049] active:scale-95 shadow-md hover:shadow-lg"
              >
                {t('common.submitListing')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
