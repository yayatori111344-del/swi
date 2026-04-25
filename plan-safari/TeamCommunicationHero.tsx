
'use client';

import { useEffect, useRef, useState } from 'react';

export default function TeamCommunicationHero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePosition({ x, y });
      }
    };

    const heroElement = heroRef.current;
    if (heroElement) {
      heroElement.addEventListener('mousemove', handleMouseMove);
      return () => heroElement.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  return (
    <div 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20professional%20team%20meeting%20room%20with%20large%20windows%20overlooking%20city%20skyline%2C%20collaborative%20workspace%20with%20glass%20walls%2C%20contemporary%20office%20design%2C%20business%20communication%20environment%2C%20natural%20lighting%2C%20clean%20minimalist%20aesthetic%2C%20professional%20teamwork%20atmosphere%2C%20corporate%20meeting%20space&width=1920&height=1080&seq=team-communication-hero&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`,
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
      
      <div className="relative z-10 text-center max-w-7xl mx-auto px-6 w-full flex items-center justify-center min-h-screen">
        <div className="max-w-3xl">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-tight font-serif">
            Team
            <span className="block text-blue-400">Communication</span>
            <span className="block">Hub</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed max-w-2xl mx-auto">
            Your voice matters. Share feedback, submit complaints, and communicate with our team. We're here to listen and improve together.
          </p>
          
          <div className="flex justify-center">
            <button 
              onClick={() => {
                const element = document.getElementById('communication-form-section');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap shadow-lg"
            >
              Share Your Feedback
            </button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-6 flex items-center justify-center">
          <i className="ri-arrow-down-line text-2xl"></i>
        </div>
      </div>
    </div>
  );
}
