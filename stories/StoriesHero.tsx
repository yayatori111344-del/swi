
'use client';

import { useEffect, useState } from 'react';

interface StoriesHeroProps {
  isActive: boolean;
}

export default function StoriesHero({ isActive }: StoriesHeroProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => setIsVisible(true), 500);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  return (
    <section className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20successful%20business%20team%20celebrating%20app%20launch%20success%20in%20contemporary%20office%2C%20happy%20clients%20using%20innovative%20mobile%20applications%2C%20digital%20transformation%20success%20stories%2C%20professional%20achievement%20atmosphere%2C%20positive%20business%20outcomes%2C%20technology%20innovation%20celebration&width=1920&height=1080&seq=success-stories-hero&orientation=landscape')`
        }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight">
            Success Stories
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover how Swiam Ltd transformed businesses through innovative app design and development solutions
          </p>
        </div>
      </div>
    </section>
  );
}
