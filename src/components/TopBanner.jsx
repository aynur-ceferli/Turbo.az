import React, { useEffect, useState } from 'react';

const slides = [
  {
    brand: 'BMW M4',
    slogan: 'Pure driving pleasure',
    cta: 'Explore',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1400&q=80',
  },
  {
    brand: 'Mercedes AMG',
    slogan: 'Refined performance in every detail',
    cta: 'Explore',
    image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=1400&q=80',
  },
  {
    brand: 'Audi RS',
    slogan: 'Powerful, poised, and precise',
    cta: 'Explore',
    image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=1400&q=80',
  },
];

const TopBanner = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const active = slides[activeIndex];

  return (
    <section className="relative overflow-hidden bg-[#070809] text-white">
      <div className="absolute inset-0 bg-black/80" />
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[12000ms] ease-linear"
        style={{ backgroundImage: `url(${active.image})`, transform: 'scale(1.08)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/95" />
      <div className="relative mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:py-0 sm:px-6 max-w-[1400px]">
        <div className="relative z-10 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.35em] text-[#9CA3AF]/90">{active.brand}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {active.slogan}
          </h2>
        </div>
        <button className="relative z-10 rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-white/15">
          {active.cta}
        </button>
      </div>
    </section>
  );
};

export default TopBanner;
