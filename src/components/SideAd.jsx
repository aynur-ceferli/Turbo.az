import React from 'react';

const sideAds = [
  {
    label: 'BMW M4',
    slogan: 'Performance redefined',
    image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Mercedes AMG',
    slogan: 'Quiet strength on the road',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Audi RS7',
    slogan: 'Sleek power in motion',
    image: 'https://images.unsplash.com/photo-1514517188806-5d4c15541823?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Porsche 911',
    slogan: 'Timeless precision',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
  },
];

const SideAd = ({ index = 0 }) => {
  const ad = sideAds[index % sideAds.length];

  return (
    <div className="group relative h-full min-h-[320px] md:min-h-[420px] lg:min-h-[460px] overflow-hidden rounded-[28px] border border-white/10 bg-[#08090b] shadow-[0_20px_60px_rgba(0,0,0,0.28)] transition duration-500 hover:-translate-y-0.5 hover:shadow-[0_28px_80px_rgba(0,0,0,0.3)]">
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
        style={{ backgroundImage: `url(${ad.image})` }}
      />
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      <div className="relative z-10 flex h-full flex-col justify-end p-4 text-white">
        <h3 className="text-lg font-semibold tracking-tight text-white">{ad.label}</h3>
        <p className="mt-1 max-w-[11rem] text-[11px] uppercase tracking-[0.32em] text-[#C1C5CC]">
          {ad.slogan}
        </p>
      </div>
    </div>
  );
};

export default SideAd;
