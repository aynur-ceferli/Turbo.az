import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

const brands = [
  'Abarth', 'Acura', 'Alfa Romeo', 'Aston Martin', 'Audi', 'Bentley', 'BMW', 'Bugatti', 'Buick', 'BYD',
  'Cadillac', 'Changan', 'Chery', 'Chevrolet', 'Chrysler', 'Citroen', 'Cupra', 'Dacia', 'Daewoo', 'Dodge',
  'Ferrari', 'Fiat', 'Ford', 'Geely', 'Genesis', 'GMC', 'Great Wall', 'Haval', 'Honda', 'Hongqi',
  'Hummer', 'Hyundai', 'Infiniti', 'Isuzu', 'Jaguar', 'Jeep', 'Kia', 'LADA', 'Lamborghini', 'Land Rover',
  'Lexus', 'Lincoln', 'Lotus', 'Maserati', 'Mazda', 'McLaren', 'Mercedes', 'MG', 'Mini', 'Mitsubishi',
  'Nissan', 'Opel', 'Peugeot', 'Polestar', 'Pontiac', 'Porsche', 'RAM', 'Renault', 'Rolls Royce', 'Rover',
  'Saab', 'Seat', 'Skoda', 'Smart', 'Subaru', 'Suzuki', 'Tesla', 'Toyota', 'Volkswagen', 'Volvo',
  'XPeng', 'Yamaha', 'Kawasaki', 'KTM', 'Ducati', 'Benelli', 'Aprilia', 'Royal Enfield', 'Bajaj', 'TVS',
  'SYM', 'CFMoto', 'GAZ', 'UAZ', 'Moskvich', 'ZAZ', 'Nio', 'Lucid', 'Rivian', 'VinFast',
  'Pagani', 'Koenigsegg', 'Maybach', 'Ariel', 'BAC', 'Brabus', 'Carlsson', 'Saleen', 'Scania', 'MAN',
  'DAF', 'Kamaz', 'MAZ', 'Iveco', 'Tatra', 'Foton', 'JAC', 'FAW', 'Dongfeng', 'Jetour',
  'Omoda', 'Jaecoo', 'Li Auto', 'Zeekr', 'Leapmotor', 'Avatr', 'Aito', 'IM Motors', 'Voyah', 'Seres',
  'Wuling', 'Baojun', 'Roewe', 'Proton', 'Perodua', 'Togg', 'Iran Khodro', 'Samand', 'Lifan', 'Great Wall Poer',
  'SsangYong', 'Rimac', 'Spyker', 'Morgan', 'Caterham', 'Alpine', 'DS', 'Lancia', 'Opirus', 'Saturn',
  'Oldsmobile', 'Plymouth', 'Scion', 'Geo', 'Mercury', 'Hino', 'Fisker', 'Faraday Future', 'Smart EQ', 'Tesla Cybertruck',
  'Ginetta', 'Radical', 'Ultima', 'Noble', 'Panoz', 'Rezvani', 'Vector', 'Zenvo', 'TVR', 'Trabant',
  'Wartburg', 'IFA', 'Aixam', 'Ligier', 'Microcar', 'Piaggio', 'Tata', 'Mahindra', 'Ashok Leyland', 'Maruti Suzuki',
  'Eicher', 'BharatBenz', 'Force Motors', 'Karsan', 'Temsa', 'Anadolu Isuzu', 'Otokar', 'BMC', 'Tofaş',
];

const Footer = () => {
  const { t } = useLanguage();
  const footerLinks = [
    t('common.rules'),
    t('common.law'),
    t('common.userAgreement'),
    t('common.privacyPolicy'),
    t('common.advertise'),
    t('common.siteAdvertisement'),
    t('common.contact'),
    t('common.mobileVersion'),
  ];

  return (
    <footer className="bg-white text-[#374151]">
      <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6">
        <div className="rounded-[24px] bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-[#111827]">{t('common.footerTitle')}</h2>
              <p className="max-w-2xl text-sm text-[#6B7280]">{t('common.footerSubtitle')}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-4">
              <a href="#" className="flex items-center gap-2 rounded-[14px] border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 text-sm font-medium text-[#374151] transition hover:text-red-600">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#E11D48]">f</span>
                Facebook
              </a>
              <a href="#" className="flex items-center gap-2 rounded-[14px] border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 text-sm font-medium text-[#374151] transition hover:text-red-600">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#E11D48]">📷</span>
                Instagram
              </a>
              <a href="mailto:turbo@turbo.az" className="flex items-center gap-2 rounded-[14px] border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 text-sm font-medium text-[#374151] transition hover:text-red-600">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#E11D48]">✉</span>
                turbo@turbo.az
              </a>
              <a href="tel:+9940125264747" className="flex items-center gap-2 rounded-[14px] border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 text-sm font-medium text-[#374151] transition hover:text-red-600">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#E11D48]">📞</span>
                (012) 526-47-47
              </a>
            </div>
          </div>

          <div className="border-t border-[#E5E5E5] pt-8">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#374151]">{t('common.hugeBrands')}</h3>
            <div className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm text-[#8D94AD] sm:grid-cols-4 lg:grid-cols-6">
              {brands.map((brand) => (
                <div key={brand} className="cursor-pointer transition hover:text-red-600">{brand}</div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#E5E5E5] pt-8">
            <nav className="flex flex-wrap justify-center gap-4 text-sm text-[#8D94AD]">
              {footerLinks.map((link) => (
                <a key={link} href="#" className="transition hover:text-red-600">{link}</a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div className="bg-[#CA1016] text-white">
        <div className="mx-auto flex flex-col gap-3 px-4 py-6 text-sm sm:px-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl">{t('common.footerDisclaimer')}</p>
          <p>{t('common.footerCompany')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
