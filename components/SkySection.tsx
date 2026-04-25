
'use client';

import { useEffect, useRef, useState } from 'react';

interface SkySectionProps {
  isActive: boolean;
}

export default function SkySection({ isActive }: SkySectionProps) {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ 
        x: (e.clientX / window.innerWidth - 0.5) * 60,
        y: (e.clientY / window.innerHeight - 0.5) * 60
      });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (!mounted) {
    return null;
  }

  const titleTransform = `translate(${mousePosition.x}px, ${mousePosition.y}px) scale(${1 + Math.abs(mousePosition.y) / 1000})`;
  const starMovement = (scrollY - window.innerHeight * 3) * 0.2;

  return (
    <section 
      ref={sectionRef}
      className="relative h-screen overflow-hidden"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Futuristic%20digital%20innovation%20concept%20with%20glowing%20user%20interface%20elements%2C%20holographic%20app%20screens%20floating%20in%20space%2C%20vibrant%20purple%20and%20green%20technology%20lights%2C%20abstract%20digital%20networks%2C%20modern%20tech%20workspace%2C%20creative%20software%20development%20environment%2C%20innovative%20design%20atmosphere&width=1920&height=1080&seq=innovation-tech&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60" />

      <div className="relative z-10 h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-6 sm:mb-8 font-serif leading-tight">
            DIGITAL
            <br />
            <span className="text-green-300">INNOVATION</span>
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-200 leading-relaxed mb-8 sm:mb-12">
            Pushing the boundaries of what's possible in digital design. Our innovative approach combines cutting-edge technology with creative vision to deliver apps that not only look stunning but perform flawlessly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-12 sm:mt-16">
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-400/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-green-400 rounded-full"></div>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Latest Tech</h3>
              <p className="text-gray-300 text-sm sm:text-base">Cutting-edge frameworks</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-purple-400/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-purple-400 rounded-full"></div>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Fast Delivery</h3>
              <p className="text-gray-300 text-sm sm:text-base">Agile development</p>
            </div>
            <div className="text-center sm:col-span-2 md:col-span-1">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-400/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-400 rounded-full"></div>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Global Reach</h3>
              <p className="text-gray-300 text-sm sm:text-base">Worldwide clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
