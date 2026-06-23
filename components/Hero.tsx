
import React, { useEffect, useState } from 'react';
import { Page } from '../App';
import { SITE } from '../site';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [status, setStatus] = useState("Open now until 11PM");

  useEffect(() => {
    const updateStatus = () => {
      const now = new Date();
      const hour = now.getHours();
      if (hour >= 10 && hour < 23) {
        setStatus("Open now until 11PM");
      } else {
        setStatus("Closed — Opens at 10AM");
      }
    };
    updateStatus();
    const interval = setInterval(updateStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full min-h-[420px] h-[62vh] sm:h-[55vh] md:h-[75vh] overflow-hidden bg-navy">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=1600"
          alt={`${SITE.name} burger`}
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-start py-10 sm:py-0">
        <h1 className="text-white text-3xl sm:text-5xl md:text-8xl mb-2 max-w-2xl leading-[0.95]">
          Brunch. Burgers. Dinner.
        </h1>
        <p className="text-white text-base sm:text-lg md:text-xl max-w-lg mb-6 sm:mb-8 font-bold">
          {SITE.tagline}
        </p>
        
        <div className="flex flex-col gap-3 sm:gap-4 mb-6 sm:mb-8 w-full max-w-md sm:max-w-none sm:w-auto">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full">
            <button
              onClick={() => onNavigate('menu')}
              className="w-full sm:w-auto sm:flex-none px-6 sm:px-8 py-4 bg-white text-navy font-black text-center text-sm uppercase tracking-widest min-h-[48px]"
            >
              View Menu
            </button>
            <button
              onClick={() => onNavigate('order')}
              className="w-full sm:w-auto sm:flex-none px-6 sm:px-8 py-4 bg-sand text-navy font-black text-center text-sm uppercase tracking-widest min-h-[48px]"
            >
              Order Online
            </button>
          </div>
        </div>

        <div className="text-navy bg-sand px-4 py-2 font-black text-xs sm:text-sm uppercase tracking-widest">
          {status}
        </div>
      </div>
    </section>
  );
};

export default Hero;
