
'use client';

import Link from 'next/link';

export default function BookingSafari() {
  return (
    <section className="py-16 sm:py-20 bg-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="cursor-hover text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 sm:mb-8 font-serif leading-tight">
            YOUR PROJECT
            <br />
            <span className="text-blue-400">AWAITS</span>
          </h2>
          
          <p className="cursor-hover text-base sm:text-lg lg:text-xl text-white/90 font-light leading-relaxed max-w-3xl mx-auto mb-8 sm:mb-12">
            Choose your perfect mobile app development experience. Every project is tailored 
            to create digital solutions that will transform your business forever.
          </p>

          <Link href="/plan-safari">
            <button className="cursor-hover bg-blue-600 hover:bg-blue-700 text-white px-8 sm:px-12 py-4 sm:py-6 rounded-2xl text-lg sm:text-xl font-bold transition-all duration-300 hover:scale-105 whitespace-nowrap shadow-2xl">
              Start Your Project
            </button>
          </Link>
        </div>

        <div className="text-center bg-black/60 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-blue-400/20">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Ready to Transform Your Ideas?</h3>
          <p className="text-white/80 mb-4 sm:mb-6 text-sm sm:text-base">Our app development experts are here to help you create exceptional digital experiences</p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-8">
            <div className="flex items-center space-x-2 text-blue-400 text-sm sm:text-base">
              <i className="ri-phone-line text-lg sm:text-xl"></i>
              <span>+44 7707 952905</span>
            </div>
            <div className="flex items-center space-x-2 text-blue-400 text-sm sm:text-base">
              <i className="ri-mail-line text-lg sm:text-xl"></i>
              <span>contact@swiam.app</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
