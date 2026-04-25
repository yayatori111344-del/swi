
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="cursor-hover">
          <img 
            src="https://static.readdy.ai/image/5e895272af9edb42d1c5407b1dd45b74/a0e6e12472dc45f62d18e8af9365e924.png" 
            alt="Swiam Logo" 
            className="h-16 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/wildlife" className="text-white hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap font-medium">
            Mobile Apps
          </Link>
          <Link href="/culture" className="text-white hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap font-medium">
            Design Process
          </Link>
          <Link href="/stories" className="text-white hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap font-medium">
            Success Stories
          </Link>
          
          {/* CTA Button */}
          <Link href="/plan-safari" className="text-white hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap font-medium">
            Share Your Feedback
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white hover:text-blue-400 transition-colors cursor-pointer"
        >
          <div className="w-6 h-6 flex items-center justify-center">
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-2xl`}></i>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${
        isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-black/95 backdrop-blur-md px-6 py-6 space-y-4">
          <Link href="/wildlife" className="block text-white hover:text-blue-400 transition-colors cursor-pointer font-medium">
            Mobile Apps
          </Link>
          <Link href="/culture" className="block text-white hover:text-blue-400 transition-colors cursor-pointer font-medium">
            Design Process
          </Link>
          <Link href="/stories" className="block text-white hover:text-blue-400 transition-colors cursor-pointer font-medium">
            Success Stories
          </Link>
          <Link href="/plan-safari" className="block text-white hover:text-blue-400 transition-colors cursor-pointer font-medium">
            Share Your Feedback
          </Link>
        </div>
      </div>
    </nav>
  );
}
