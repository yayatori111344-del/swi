
'use client';

import { useEffect, useState } from 'react';

export default function CultureHero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ 
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      className="relative h-screen overflow-hidden"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20creative%20design%20process%20workspace%20with%20designers%20collaborating%20on%20app%20development%2C%20brainstorming%20sessions%2C%20design%20thinking%20methodology%2C%20wireframes%20and%20prototypes%20on%20whiteboards%2C%20innovative%20digital%20design%20environment%2C%20professional%20creative%20atmosphere%2C%20team%20collaboration%20in%20tech%20company&width=1920&height=1080&seq=design-process-hero&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

      <div className="relative z-10 h-full flex items-center justify-center px-4 sm:px-8 md:px-16">
        <div className="text-center">
          <h1 
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-4 sm:mb-6 md:mb-8 font-serif tracking-wider"
            style={{
              transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
              textShadow: '0 0 30px rgba(0,0,0,0.8)'
            }}
          >
            DESIGN
          </h1>
          <h2 
            className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-blue-400 font-serif tracking-widest mb-8 sm:mb-10 md:mb-12"
            style={{
              transform: `translate(${mousePosition.x * 1.2}px, ${mousePosition.y * 1.2}px)`,
              textShadow: '0 0 20px rgba(96,165,250,0.5)'
            }}
          >
            PROCESS
          </h2>

          <div className="flex flex-col sm:flex-row justify-center space-y-8 sm:space-y-0 sm:space-x-8 md:space-x-16 text-white">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-400">5+</div>
              <div className="text-sm sm:text-base md:text-lg font-light tracking-wide">Years of Innovation</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-400">500+</div>
              <div className="text-sm sm:text-base md:text-lg font-light tracking-wide">Apps Designed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
